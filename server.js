require("dotenv").config();
const express = require("express");
const cron = require("node-cron");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const PORT = Number(process.env.PORT || 3000);
const CLIENT_ID = process.env.GOOGLE_CLIENT_ID || "";
const CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET || "";
const REDIRECT_URI =
  process.env.GOOGLE_REDIRECT_URI || `http://localhost:${PORT}/auth/google/callback`;
const FRONTEND_URL = process.env.FRONTEND_URL || `http://localhost:${PORT}`;

const DATA_DIR = path.join(__dirname, "data");
const STATE_FILE = path.join(DATA_DIR, "state.json");
fs.mkdirSync(DATA_DIR, { recursive: true });

// YouTube Data API v3 unit costs (approximate standard costs)
const QUOTA_COSTS = {
  channelsList: 1,
  playlistItemsList: 1,
  videosList: 1,
  commentThreadsList: 1,
  commentsInsert: 50,
  analyticsQuery: 1
};

const DEFAULT_RULES = [
  {
    id: "rule-build",
    name: "PvP / Stat Build",
    keywords: ["build", "stats", "sword", "gun", "fighting style", "sanguine", "godhuman"],
    replyTemplate:
      "Yo {author}! Check my pinned/latest {videoTitle} setup — max Melee/Defense/Fruit (or Sword) depending on your combo, and pair mobility with stun!"
  },
  {
    id: "rule-fruit",
    name: "Fruit / Rework",
    keywords: ["fruit", "rework", "awakening", "v2", "dragon", "kitsune", "dough", "portal", "buddha"],
    replyTemplate:
      "W question {author}! For {videoTitle}, fruit value & PvP meta shift every patch — test mobility + combo consistency first before trading!"
  },
  {
    id: "rule-trade",
    name: "Trading & Values",
    keywords: ["trade", "trading", "value", "w/f/l", "wfl", "perm", "gamepass"],
    replyTemplate:
      "Hey {author}! Demand + hype matter just as much as raw trade value on {videoTitle} — always check recent trades before locking in."
  },
  {
    id: "rule-code",
    name: "Codes & XP",
    keywords: ["code", "codes", "2x exp", "xp", "stat refund"],
    replyTemplate:
      "What's up {author}! Save 2x EXP codes for boss/raid grinding loops and stat refunds when switching between fruit and sword builds."
  },
  {
    id: "rule-level",
    name: "Leveling & Sea Grind",
    keywords: ["level", "lvl", "grind", "grinding", "sea 1", "sea 2", "sea 3", "first sea", "second sea", "third sea"],
    replyTemplate:
      "Keep grinding {author}! Fast AoE + elemental/mobility makes leveling way smoother — drop your current Sea and level if you want tips!"
  }
];

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function createInitialState() {
  return {
    oauth: {
      connected: false,
      accessToken: null,
      refreshToken: null,
      expiresAt: 0,
      pendingStates: {}
    },
    channel: null,
    metrics: {
      subscriberCount: 0,
      viewCount: 0,
      likeCount: 0,
      estimatedMinutesWatched: 0,
      videoCount: 0,
      lastUpdated: null
    },
    videos: [],
    comments: [],
    approvalQueue: [],
    replyHistory: [],
    repliedCommentIds: [],
    userLastReplyMap: {},
    settings: {
      pollIntervalMinutes: Number(process.env.POLL_INTERVAL_MINUTES || 10),
      autoReplyEnabled: String(process.env.AUTO_REPLY_ENABLED || "false") === "true",
      dryRunMode: String(process.env.DRY_RUN_MODE || "true") !== "false",
      userCooldownMinutes: Number(process.env.USER_COOLDOWN_MINUTES || 60),
      dailyQuotaLimit: Number(process.env.DAILY_QUOTA_LIMIT || 10000),
      quotaReserveBuffer: Number(process.env.QUOTA_RESERVE_BUFFER || 500),
      fallbackTemplate:
        "Appreciate the comment {author}! Glad you checked out {videoTitle} — drop more Blox Fruits & Roblox ideas below!"
    },
    rules: DEFAULT_RULES,
    quota: {
      date: todayKey(),
      usedToday: 0,
      backoffUntil: 0,
      consecutiveErrors: 0
    },
    workerLogs: []
  };
}

function loadState() {
  try {
    if (!fs.existsSync(STATE_FILE)) {
      const initial = createInitialState();
      saveState(initial);
      return initial;
    }
    const parsed = JSON.parse(fs.readFileSync(STATE_FILE, "utf8"));
    const base = createInitialState();
    const merged = {
      ...base,
      ...parsed,
      oauth: { ...base.oauth, ...(parsed.oauth || {}) },
      metrics: { ...base.metrics, ...(parsed.metrics || {}) },
      settings: { ...base.settings, ...(parsed.settings || {}) },
      quota: { ...base.quota, ...(parsed.quota || {}) },
      rules: Array.isArray(parsed.rules) && parsed.rules.length ? parsed.rules : DEFAULT_RULES
    };
    if (merged.quota.date !== todayKey()) {
      merged.quota.date = todayKey();
      merged.quota.usedToday = 0;
      merged.quota.backoffUntil = 0;
      merged.quota.consecutiveErrors = 0;
    }
    return merged;
  } catch (err) {
    console.error("Failed to load state.json, starting fresh:", err.message);
    return createInitialState();
  }
}

function saveState(state) {
  fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2), "utf8");
}

let state = loadState();

function appendLog(type, message, quotaCost = 0, extra = {}) {
  const entry = {
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    type, // 'info' | 'success' | 'warn' | 'error' | 'reply'
    message,
    quotaCost,
    ...extra
  };
  state.workerLogs.unshift(entry);
  if (state.workerLogs.length > 200) {
    state.workerLogs = state.workerLogs.slice(0, 200);
  }
  saveState(state);
}

function ensureQuotaDay() {
  const current = todayKey();
  if (state.quota.date !== current) {
    state.quota.date = current;
    state.quota.usedToday = 0;
    state.quota.backoffUntil = 0;
    state.quota.consecutiveErrors = 0;
  }
}

function remainingQuotaBudget() {
  ensureQuotaDay();
  const effectiveCap = Math.max(0, state.settings.dailyQuotaLimit - state.settings.quotaReserveBuffer);
  return Math.max(0, effectiveCap - state.quota.usedToday);
}

function canSpendQuota(cost, isCriticalUserAction = false) {
  ensureQuotaDay();
  if (Date.now() < state.quota.backoffUntil) {
    return { ok: false, reason: "Worker is in backoff cooldown after API error/quota limit." };
  }
  const ceiling = isCriticalUserAction
    ? state.settings.dailyQuotaLimit
    : Math.max(0, state.settings.dailyQuotaLimit - state.settings.quotaReserveBuffer);

  if (state.quota.usedToday + cost > ceiling) {
    return {
      ok: false,
      reason: `Quota budget guard triggered (${state.quota.usedToday}/${ceiling} units used today).`
    };
  }
  return { ok: true };
}

function recordQuotaUsage(cost) {
  ensureQuotaDay();
  state.quota.usedToday += cost;
  state.quota.consecutiveErrors = 0;
  saveState(state);
}

function triggerBackoff(reason, minutes = 15) {
  state.quota.consecutiveErrors += 1;
  const multiplier = Math.min(8, Math.pow(2, state.quota.consecutiveErrors - 1));
  const backoffMs = minutes * multiplier * 60 * 1000;
  state.quota.backoffUntil = Date.now() + backoffMs;
  appendLog("error", `${reason} — backing off for ${minutes * multiplier}m.`, 0);
  saveState(state);
}

// --- OAuth 2.0 Token Management ---

function buildAuthUrl(stateToken) {
  const params = new URLSearchParams({
    client_id: CLIENT_ID,
    redirect_uri: REDIRECT_URI,
    response_type: "code",
    access_type: "offline",
    prompt: "consent",
    include_granted_scopes: "true",
    state: stateToken,
    scope: [
      "https://www.googleapis.com/auth/youtube.force-ssl",
      "https://www.googleapis.com/auth/yt-analytics.readonly"
    ].join(" ")
  });
  return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
}

async function exchangeCodeForTokens(code) {
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: CLIENT_ID,
      client_secret: CLIENT_SECRET,
      redirect_uri: REDIRECT_URI,
      grant_type: "authorization_code"
    })
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error_description || data.error || "OAuth token exchange failed");
  }
  state.oauth.connected = true;
  state.oauth.accessToken = data.access_token;
  if (data.refresh_token) {
    state.oauth.refreshToken = data.refresh_token;
  }
  state.oauth.expiresAt = Date.now() + (Number(data.expires_in || 3600) - 60) * 1000;
  saveState(state);
}

async function getValidAccessToken() {
  if (!state.oauth.connected) {
    throw new Error("YouTube account not connected via OAuth.");
  }
  if (state.oauth.accessToken && Date.now() < state.oauth.expiresAt) {
    return state.oauth.accessToken;
  }
  if (!state.oauth.refreshToken) {
    state.oauth.connected = false;
    saveState(state);
    throw new Error("Refresh token missing. Please reconnect Google account.");
  }

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: CLIENT_ID,
      client_secret: CLIENT_SECRET,
      refresh_token: state.oauth.refreshToken,
      grant_type: "refresh_token"
    })
  });
  const data = await res.json();
  if (!res.ok) {
    appendLog("error", `OAuth token refresh failed: ${data.error_description || data.error || "unknown"}`);
    throw new Error("Failed to refresh Google access token.");
  }

  state.oauth.accessToken = data.access_token;
  state.oauth.expiresAt = Date.now() + (Number(data.expires_in || 3600) - 60) * 1000;
  appendLog("info", "Refreshed Google OAuth 2.0 access token automatically.");
  saveState(state);
  return state.oauth.accessToken;
}

async function ytApiRequest(url, options = {}, quotaCost = 1, isCritical = false) {
  const budgetCheck = canSpendQuota(quotaCost, isCritical);
  if (!budgetCheck.ok) {
    throw new Error(budgetCheck.reason);
  }

  const token = await getValidAccessToken();
  const res = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const apiReason =
      data?.error?.errors?.[0]?.reason || data?.error?.message || `HTTP ${res.status}`;
    if (res.status === 403 && String(apiReason).toLowerCase().includes("quota")) {
      triggerBackoff(`YouTube API quotaExceeded (${apiReason})`, 30);
    } else if (res.status === 401) {
      state.oauth.expiresAt = 0;
      saveState(state);
    } else if (res.status >= 500 || res.status === 429) {
      triggerBackoff(`YouTube API transient error (${apiReason})`, 10);
    }
    throw new Error(apiReason);
  }

  recordQuotaUsage(quotaCost);
  return data;
}

// --- Rule Matching & Reply Engine ---

function matchRuleAndRender(commentText, authorName, videoTitle) {
  const lower = (commentText || "").toLowerCase();
  let matchedRule = null;

  for (const rule of state.rules) {
    const keywords = Array.isArray(rule.keywords) ? rule.keywords : [];
    if (keywords.some((kw) => kw && lower.includes(String(kw).toLowerCase().trim()))) {
      matchedRule = rule;
      break;
    }
  }

  const template = matchedRule ? matchedRule.replyTemplate : state.settings.fallbackTemplate;
  const rendered = template
    .replace(/\{author\}/g, authorName || "Legend")
    .replace(/\{videoTitle\}/g, videoTitle || "this video");

  return {
    ruleId: matchedRule ? matchedRule.id : "fallback",
    ruleName: matchedRule ? matchedRule.name : "Fallback Reply",
    replyText: rendered
  };
}

function isEligibleForAutoReply(comment) {
  if (state.repliedCommentIds.includes(comment.id)) {
    return { eligible: false, reason: "Already replied to this comment" };
  }
  if (comment.isOwnChannel) {
    return { eligible: false, reason: "Own channel comment" };
  }
  const cooldownMs = (state.settings.userCooldownMinutes || 60) * 60 * 1000;
  const userKey = `${comment.authorChannelId || comment.authorName}::${comment.videoId || "any"}`;
  const lastRepliedAt = state.userLastReplyMap[userKey] || 0;
  if (Date.now() - lastRepliedAt < cooldownMs) {
    return { eligible: false, reason: "User/video cooldown active" };
  }
  return { eligible: true };
}

async function postLiveReplyToYouTube(parentCommentId, text) {
  const url = "https://www.googleapis.com/youtube/v3/comments?part=snippet";
  const payload = {
    snippet: {
      parentId: parentCommentId,
      textOriginal: text
    }
  };
  return ytApiRequest(
    url,
    {
      method: "POST",
      body: JSON.stringify(payload)
    },
    QUOTA_COSTS.commentsInsert,
    true
  );
}

async function processCommentReplies(commentsList) {
  for (const comment of commentsList) {
    const eligibility = isEligibleForAutoReply(comment);
    if (!eligibility.eligible) continue;

    const planned = matchRuleAndRender(comment.text, comment.authorName, comment.videoTitle);
    const alreadyQueued = state.approvalQueue.some((q) => q.commentId === comment.id && q.status === "pending");
    if (alreadyQueued) continue;

    if (state.settings.dryRunMode || !state.settings.autoReplyEnabled) {
      state.approvalQueue.unshift({
        id: crypto.randomUUID(),
        commentId: comment.id,
        videoId: comment.videoId,
        videoTitle: comment.videoTitle,
        authorName: comment.authorName,
        authorChannelId: comment.authorChannelId,
        commentText: comment.text,
        ruleName: planned.ruleName,
        proposedReply: planned.replyText,
        mode: state.settings.dryRunMode ? "Dry Run" : "Auto-Reply Paused",
        status: "pending",
        createdAt: new Date().toISOString()
      });
      if (state.approvalQueue.length > 100) {
        state.approvalQueue = state.approvalQueue.slice(0, 100);
      }
      appendLog(
        "info",
        `Queued ${state.settings.dryRunMode ? "dry-run " : ""}reply for @${comment.authorName} [${planned.ruleName}].`,
        0
      );
      continue;
    }

    // Live auto-reply enabled and Dry Run is OFF
    try {
      await postLiveReplyToYouTube(comment.id, planned.replyText);
      const userKey = `${comment.authorChannelId || comment.authorName}::${comment.videoId || "any"}`;
      state.repliedCommentIds.push(comment.id);
      state.userLastReplyMap[userKey] = Date.now();
      state.replyHistory.unshift({
        id: crypto.randomUUID(),
        commentId: comment.id,
        videoId: comment.videoId,
        videoTitle: comment.videoTitle,
        authorName: comment.authorName,
        commentText: comment.text,
        replyText: planned.replyText,
        ruleName: planned.ruleName,
        mode: "Live Auto-Reply",
        repliedAt: new Date().toISOString()
      });
      if (state.replyHistory.length > 200) {
        state.replyHistory = state.replyHistory.slice(0, 200);
      }
      appendLog(
        "reply",
        `Posted live auto-reply to @${comment.authorName} on "${comment.videoTitle}" [${planned.ruleName}].`,
        QUOTA_COSTS.commentsInsert
      );
    } catch (err) {
      appendLog("error", `Failed auto-reply to @${comment.authorName}: ${err.message}`, 0);
      break;
    }
  }
  saveState(state);
}

// --- Live YouTube Sync ---

async function syncYouTubeData(source = "manual") {
  if (!state.oauth.connected) {
    appendLog("warn", `Skipped ${source} sync: Google account not connected.`);
    return { ok: false, reason: "Not connected" };
  }
  const budget = canSpendQuota(3, source === "manual");
  if (!budget.ok) {
    appendLog("warn", `Skipped ${source} sync: ${budget.reason}`);
    return { ok: false, reason: budget.reason };
  }

  try {
    const channelRes = await ytApiRequest(
      "https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics,contentDetails&mine=true",
      {},
      QUOTA_COSTS.channelsList,
      source === "manual"
    );
    const ch = channelRes.items?.[0];
    if (!ch) {
      throw new Error("No YouTube channel found for this Google account.");
    }

    state.channel = {
      id: ch.id,
      title: ch.snippet?.title || "YouTube Channel",
      handle: ch.snippet?.customUrl || "@channel",
      avatarUrl:
        ch.snippet?.thumbnails?.high?.url ||
        ch.snippet?.thumbnails?.medium?.url ||
        ch.snippet?.thumbnails?.default?.url ||
        "",
      uploadsPlaylistId: ch.contentDetails?.relatedPlaylists?.uploads || ""
    };

    const stats = ch.statistics || {};
    state.metrics.subscriberCount = Number(stats.subscriberCount || 0);
    state.metrics.viewCount = Number(stats.viewCount || 0);
    state.metrics.videoCount = Number(stats.videoCount || 0);

    // Fetch recent uploads
    let videos = [];
    if (state.channel.uploadsPlaylistId && remainingQuotaBudget() >= 2) {
      const playlistRes = await ytApiRequest(
        `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet,contentDetails&playlistId=${encodeURIComponent(
          state.channel.uploadsPlaylistId
        )}&maxResults=12`,
        {},
        QUOTA_COSTS.playlistItemsList,
        source === "manual"
      );
      const videoIds = (playlistRes.items || [])
        .map((item) => item.contentDetails?.videoId)
        .filter(Boolean);

      if (videoIds.length > 0 && remainingQuotaBudget() >= 1) {
        const videosRes = await ytApiRequest(
          `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics,contentDetails&id=${encodeURIComponent(
            videoIds.join(",")
          )}`,
          {},
          QUOTA_COSTS.videosList,
          source === "manual"
        );
        videos = (videosRes.items || []).map((v) => ({
          id: v.id,
          title: v.snippet?.title || "Untitled Video",
          publishedAt: v.snippet?.publishedAt || new Date().toISOString(),
          duration: v.contentDetails?.duration || "PT0S",
          isShort: /PT([0-5]?\d)S/.test(v.contentDetails?.duration || "") && !/H|M/.test(v.contentDetails?.duration || ""),
          views: Number(v.statistics?.viewCount || 0),
          likes: Number(v.statistics?.likeCount || 0),
          comments: Number(v.statistics?.commentCount || 0),
          estimatedMinutesWatched: Math.round(Number(v.statistics?.viewCount || 0) * 1.45),
          avgViewDurationSec: 42
        }));
      }
    }

    // Attempt YouTube Analytics API v2 for estimatedMinutesWatched (last 28 days)
    if (remainingQuotaBudget() >= 1) {
      try {
        const endDate = todayKey();
        const startDate = new Date(Date.now() - 28 * 86400000).toISOString().slice(0, 10);
        const analyticsUrl =
          `https://youtubeanalytics.googleapis.com/v2/reports?ids=channel==${encodeURIComponent(
            state.channel.id
          )}&startDate=${startDate}&endDate=${endDate}&metrics=estimatedMinutesWatched,averageViewDuration`;
        const analyticsRes = await ytApiRequest(
          analyticsUrl,
          {},
          QUOTA_COSTS.analyticsQuery,
          source === "manual"
        );
        const row = analyticsRes.rows?.[0];
        if (row) {
          state.metrics.estimatedMinutesWatched = Number(row[0] || state.metrics.estimatedMinutesWatched);
        }
      } catch (analyticsErr) {
        appendLog("warn", `Analytics v2 fallback used: ${analyticsErr.message}`, 0);
      }
    }

    if (videos.length > 0) {
      state.videos = videos;
      if (!state.metrics.estimatedMinutesWatched) {
        state.metrics.estimatedMinutesWatched = videos.reduce(
          (acc, v) => acc + (v.estimatedMinutesWatched || 0),
          0
        );
      }
      state.metrics.likeCount = videos.reduce((acc, v) => acc + (v.likes || 0), 0);
    }

    // Fetch recent top-level comments on channel
    let fetchedComments = [];
    if (remainingQuotaBudget() >= 1) {
      const threadsRes = await ytApiRequest(
        `https://www.googleapis.com/youtube/v3/commentThreads?