const DEMO_DATA = {
  channel: {
    id: "UC_demo_bloxfruits_lab",
    title: "KitsuneCombo Lab",
    handle: "@KitsuneComboLab",
    avatarUrl:
      "https://api.dicebear.com/9.x/bottts-neutral/svg?seed=KitsuneCombo&backgroundColor=0ea5e9"
  },
  metrics: {
    subscriberCount: 248900,
    viewCount: 34820450,
    likeCount: 1642300,
    estimatedMinutesWatched: 1984500,
    videoCount: 142,
    lastUpdated: new Date().toISOString()
  },
  quota: {
    date: new Date().toISOString().slice(0, 10),
    usedToday: 1420,
    dailyQuotaLimit: 10000,
    quotaReserveBuffer: 500,
    remainingBudget: 8160,
    inBackoff: false
  },
  videos: [
    {
      id: "vid-1",
      title: "Dragon + Sanguine Art ONE-SHOT Combo in Blox Fruits PvP?! (30M Bounty)",
      publishedAt: "2026-11-22T18:30:00Z",
      duration: "PT42S",
      isShort: true,
      views: 1284000,
      likes: 94200,
      comments: 3180,
      estimatedMinutesWatched: 842000,
      avgViewDurationSec: 39
    },
    {
      id: "vid-2",
      title: "Trading Perm Kitsune for ONLY Mythical Fruits — W or L?!",
      publishedAt: "2026-11-19T17:00:00Z",
      duration: "PT36S",
      isShort: true,
      views: 792500,
      likes: 51800,
      comments: 2410,
      estimatedMinutesWatched: 441000,
      avgViewDurationSec: 33
    },
    {
      id: "vid-3",
      title: "Full Third Sea Dough Awakening & Raid Solo Guide (No Hacks)",
      publishedAt: "2026-11-15T15:30:00Z",
      duration: "PT11M20S",
      isShort: false,
      views: 318400,
      likes: 19400,
      comments: 890,
      estimatedMinutesWatched: 1489000,
      avgViewDurationSec: 280
    },
    {
      id: "vid-4",
      title: "Best 2x EXP & Leveling Route From Sea 1 to Max Level Fast",
      publishedAt: "2026-11-10T16:00:00Z",
      duration: "PT8M45S",
      isShort: false,
      views: 194200,
      likes: 11200,
      comments: 540,
      estimatedMinutesWatched: 685000,
      avgViewDurationSec: 211
    },
    {
      id: "vid-5",
      title: "Testing Random Sword Build vs Leviathan Shield in Roblox",
      publishedAt: "2026-11-06T12:15:00Z",
      duration: "PT29S",
      isShort: true,
      views: 28400,
      likes: 1090,
      comments: 84,
      estimatedMinutesWatched: 9400,
      avgViewDurationSec: 11
    }
  ],
  comments: [
    {
      id: "c-101",
      videoId: "vid-1",
      videoTitle: "Dragon + Sanguine Art ONE-SHOT Combo in Blox Fruits PvP?! (30M Bounty)",
      authorName: "Rip_indraFan99",
      authorChannelId: "UC_fan_1",
      text: "What stat build and sword did you use for that Sanguine combo?",
      publishedAt: new Date(Date.now() - 8 * 60000).toISOString()
    },
    {
      id: "c-102",
      videoId: "vid-2",
      videoTitle: "Trading Perm Kitsune for ONLY Mythical Fruits — W or L?!",
      authorName: "LeopardTrader_X",
      authorChannelId: "UC_fan_2",
      text: "Big W trade! What is Kitsune fruit trade value looking like right now?",
      publishedAt: new Date(Date.now() - 19 * 60000).toISOString()
    },
    {
      id: "c-103",
      videoId: "vid-4",
      videoTitle: "Best 2x EXP & Leveling Route From Sea 1 to Max Level Fast",
      authorName: "Sea2Grinder",
      authorChannelId: "UC_fan_3",
      text: "Stuck at level 1150 in Sea 2, any codes or grind tips?",
      publishedAt: new Date(Date.now() - 34 * 60000).toISOString()
    }
  ],
  workerLogs: [
    {
      id: "l-1",
      timestamp: new Date(Date.now() - 3 * 60000).toISOString(),
      type: "success",
      message: "[DEMO 24/7 WORKER] Checked 5 uploads & 3 new comments. 0 quota spent in Demo Mode.",
      quotaCost: 0
    },
    {
      id: "l-2",
      timestamp: new Date(Date.now() - 13 * 60000).toISOString(),
      type: "info",
      message: "[QUOTA GUARD] Daily budget at 1,420 / 10,000 units (500 reserve buffer protected).",
      quotaCost: 0
    },
    {
      id: "l-3",
      timestamp: new Date(Date.now() - 23 * 60000).toISOString(),
      type: "warn",
      message: "[RESILIENCE] Simulated 403 quotaExceeded backoff check passed — exponential backoff ready.",
      quotaCost: 0
    }
  ]
};

const IDEA_TEMPLATES = {
  pvp: [
    {
      title: "{focus} 100-to-0 Combo That Breaks Ken Haki?!",
      hook: "If you miss this exact stun cancel with {focus}, your enemy escapes every time.",
      script: [
        "0–3s: Show instant health bar wipe on a dummy/PvP opponent with bold '100 -> 0' text.",
        "3–14s: Step-by-step skill order + movement cancel with fast zoom cuts.",
        "14–26s: Real bounty hunt clip showing the combo landing mid-fight.",
        "26–35s: Quick stat split summary + loop cut back into the opening stun."
      ],
      cues: "SFX: Bass drop + hitmarker tick | Text: 'DON'T DROP THIS MOVE'",
      tags: "#BloxFruits #BloxFruitsPvP #Roblox #PvPCombo #Shorts"
    }
  ],
  fruit: [
    {
      title: "Is {focus} Actually Worth It After the Latest Balance Patch?",
      hook: "Everyone overhyped {focus} on day one — here is what actually changed.",
      script: [
        "0–3s: Side-by-side clip of big AoE visuals + 'REAL OR HYPE?' caption.",
        "3–15s: Test damage, mobility, and hitbox consistency against real targets.",
        "15–28s: Compare against top meta picks for grinding vs. PvP.",
        "28–38s: Final verdict score out of 10 + ask viewers their pick."
      ],
      cues: "SFX: Whoosh + ding on verdict | Text: 'HONEST TEST'",
      tags: "#BloxFruits #FruitTierList #RobloxBloxFruits #Shorts"
    }
  ],
  trading: [
    {
      title: "Flipping {focus} in Public Servers Until I Hit a Massive W!",
      hook: "Started with a risky offer — watch how fast this trade snowballed.",
      script: [
        "0–3s: Show final trade screen 'W?' before revealing how it started.",
        "3–16s: Show negotiation 1 & 2 with clear '+W / -L' callouts.",
        "16–28s: Explain why demand spiked in that exact lobby.",
        "28–36s: Net value gain summary + prompt W/F/L in comments."
      ],
      cues: "SFX: Cash register + suspense riser | Text: 'INSANE FLIP'",
      tags: "#BloxFruitsTrading #BloxFruits #RobloxTrading #Shorts"
    }
  ],
  challenge: [
    {
      title: "Can I Beat This Challenge Using ONLY {focus}?",
      hook: "One mistake and the run is over — {focus} only.",
      script: [
        "0–3s: State the strict rule and timer on screen immediately.",
        "3–18s: Fast montage of close calls, low HP clutches, and cooldown traps.",
        "18–30s: Final boss/encounter push with heartbeat SFX.",
        "30–40s: Victory or fail reaction + challenge viewers to beat the time."
      ],
      cues: "SFX: Countdown beeps + dramatic boom | Text: 'NO BACKUPS'",
      tags: "#RobloxChallenge #BloxFruitsChallenge #Roblox #Shorts"
    }
  ],
  boss: [
    {
      title: "Stop Dying to This Boss! Fast {focus} Strategy",
      hook: "90% of players wipe right here because they ignore this one tell.",
      script: [
        "0–3s: Show the boss attack pattern that wipes players instantly.",
        "3–16s: Show positioning, dodge timing, and how {focus} punishes the window.",
        "16–27s: Full clear speed clip with clear step labels.",
        "27–35s: 1-sentence takeaway + loop back to the warning."
      ],
      cues: "SFX: Alert chime + clean pop | Text: 'WATCH THE TELL'",
      tags: "#BloxFruitsBoss #BloxFruitsGuide #Roblox #Shorts"
    }
  ],
  update: [
    {
      title: "Blox Fruits Update Alert: What {focus} Means for Your Account",
      hook: "Before you spend a single Beli or fragment, check this update breakdown.",
      script: [
        "0–3s: Highlight the biggest patch/update headline in plain English.",
        "3–17s: Break down what changed, what stayed the same, and what to prep first.",
        "17–28s: Common mistakes to avoid in the first 24 hours.",
        "28–36s: Subscribe for live patch tests + comment what you want tested next."
      ],
      cues: "SFX: News chime + transition swipe | Text: 'PATCH BREAKDOWN'",
      tags: "#BloxFruitsUpdate #BloxFruitsNews #Roblox #Shorts"
    }
  ]
};

let appState = {
  demoMode: true,
  backend: null,
  localQueue: [],
  localHistory: [],
  localRules: [
    {
      id: "rule-build",
      name: "PvP / Stat Build",
      keywords: ["build", "stats", "sword", "gun", "fighting style", "sanguine"],
      replyTemplate:
        "Yo {author}! Check my {videoTitle} setup — max Melee/Defense/Fruit (or Sword) depending on your combo!"
    },
    {
      id: "rule-fruit",
      name: "Fruit / Rework",
      keywords: ["fruit", "rework", "dragon", "kitsune", "dough", "portal", "buddha"],
      replyTemplate:
        "W question {author}! On {videoTitle}, test mobility + combo consistency before locking in a build!"
    },
    {
      id: "rule-trade",
      name: "Trading & Values",
      keywords: ["trade", "trading", "value", "w/f/l", "wfl", "perm"],
      replyTemplate:
        "Hey {author}! Demand + hype matter just as much as raw trade value on {videoTitle} — check recent trades first!"
    },
    {
      id: "rule-code",
      name: "Codes & XP",
      keywords: ["code", "codes", "2x exp", "xp", "stat refund"],
      replyTemplate:
        "What's up {author}! Save 2x EXP codes for boss/raid loops and stat refunds when switching builds."
    },
    {
      id: "rule-level",
      name: "Leveling & Sea Grind",
      keywords: ["level", "lvl", "grind", "sea 1", "sea 2", "sea 3"],
      replyTemplate:
        "Keep grinding {author}! Fast AoE + mobility makes leveling way smoother — drop your Sea and level!"
    }
  ],
  fallbackTemplate:
    "Appreciate the comment {author}! Glad you checked out {videoTitle} — drop more Blox Fruits & Roblox ideas below!",
  settings: {
    pollIntervalMinutes: 10,
    autoReplyEnabled: false,
    dryRunMode: true,
    userCooldownMinutes: 60,
    dailyQuotaLimit: 10000,
    quotaReserveBuffer: 500
  },
  logs: [...DEMO_DATA.workerLogs],
  sortBy: "views"
};

let perfChartInstance = null;

function fmtNum(n) {
  return Number(n || 0).toLocaleString("en-US");
}

function fmtWatchTime(mins) {
  const m = Number(mins || 0);
  const hours = (m / 60).toFixed(1);
  return { label: `${fmtNum(m)}m`, sub: `~${fmtNum(Math.round(Number(hours)))} hours` };
}

function engagementRate(v) {
  if (!v.views) return 0;
  return (((v.likes + v.comments) / v.views) * 100);
}

function buildDemoQueueFromComments() {
  return DEMO_DATA.comments.map((c, i) => {
    const lower = c.text.toLowerCase();
    const matched = appState.localRules.find((r) =>
      r.keywords.some((kw) => lower.includes(kw.toLowerCase()))
    );
    const tpl = matched ? matched.replyTemplate : appState.fallbackTemplate;
    return {
      id: `demo-q-${i + 1}`,
      commentId: c.id,
      videoId: c.videoId,
      videoTitle: c.videoTitle,
      authorName: c.authorName,
      commentText: c.text,
      ruleName: matched ? matched.name : "Fallback Reply",
      proposedReply: tpl
        .replace(/\{author\}/g, c.authorName)
        .replace(/\{videoTitle\}/g, c.videoTitle),
      mode: appState.settings.dryRunMode ? "Dry Run" : "Queued"
    };
  });
}

function addLocalLog(type, message, quotaCost = 0) {
  appState.logs.unshift({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toISOString(),
    type,
    message,
    quotaCost
  });
  if (appState.logs.length > 80) appState.logs.pop();
}

async function fetchBackendState() {
  try {
    const res = await fetch("/api/state");
    if (!res.ok) return;
    const data = await res.json();
    appState.backend = data;

    if (data.oauth?.connected && data.channel) {
      appState.demoMode = false;
      document.getElementById("demoModeToggle").checked = false;
      appState.localRules = data.rules || appState.localRules;
      appState.fallbackTemplate = data.settings?.fallbackTemplate || appState.fallbackTemplate;
      appState.settings = { ...appState.settings, ...(data.settings || {}) };
    }
  } catch (err) {
    console.warn("Backend state fetch failed:", err.message);
  }
}

function getActiveDataset() {
  if (!appState.demoMode && appState.backend?.oauth?.connected && appState.backend?.channel) {
    const b = appState.backend;
    return {
      isLive: true,
      channel: b.channel,
      metrics: b.metrics,
      videos: b.videos || [],
      quota: b.quota,
      queue: b.approvalQueue || [],
      history: b.replyHistory || [],
      logs: b.workerLogs || []
    };
  }

  return {
    isLive: false,
    channel: DEMO_DATA.channel,
    metrics: DEMO_DATA.metrics,
    videos: DEMO_DATA.videos,
    quota: DEMO_DATA.quota,
    queue: appState.localQueue,
    history: appState.localHistory,
    logs: appState.logs
  };
}

function renderTopbarAndQuota(ds) {
  const demoToggle = document.getElementById("demoModeToggle");
  demoToggle.checked = appState.demoMode;

  document.getElementById("channelAvatar").src =
    ds.channel.avatarUrl || "https://api.dicebear.com/9.x/bottts-neutral/svg?seed=yt";
  document.getElementById("channelName").textContent = ds.channel.title;
  document.getElementById("channelHandle").textContent = `${ds.channel.handle} • ${
    ds.isLive ? "Live OAuth" : "Demo"
  }`;

  const connectBtn = document.getElementById("googleConnectBtn");
  const disconnectBtn = document.getElementById("googleDisconnectBtn");
  const modeBadge = document.getElementById("modeBadge");
  const authText = document.getElementById("authStatusText");

  if (ds.isLive) {
    modeBadge.textContent = "LIVE YOUTUBE OAUTH";
    modeBadge.className = "badge badge-live";
    authText.textContent = `Connected to ${ds.channel.title} (${ds.channel.handle}) via YouTube Data v3 & Analytics v2.`;
    connectBtn.classList.add("hidden");
    disconnectBtn.classList.remove("hidden");
  } else {
    modeBadge.textContent = "DEMO MODE ACTIVE";
    modeBadge.className = "badge badge-demo";
    const oauthConfigured = appState.backend?.oauth?.configured;
    authText.textContent = oauthConfigured
      ? "Showing realistic sample Blox Fruits channel. Click 'Sign in with Google' to sync live channel data."
      : "Showing realistic sample Blox Fruits channel. Add Google Cloud OAuth keys in .env to enable live sync.";
    connectBtn.classList.remove("hidden");
    disconnectBtn.classList.add("hidden");
  }

  const used = ds.quota?.usedToday ?? 0;
  const limit = appState.settings.dailyQuotaLimit || ds.quota?.dailyQuotaLimit || 10000;
  const pct = Math.min(100, (used / Math.max(1, limit)) * 100);
  document.getElementById("quotaText").textContent = `${fmtNum(used)} / ${fmtNum(limit)} units`;
  document.getElementById("quotaProgressBar").style.width = `${pct}%`;

  const workerPill = document.getElementById("workerStatusPill");
  if (ds.quota?.inBackoff) {
    workerPill.textContent = "Backoff Active";
    workerPill.className = "badge badge-warn";
  } else {
    workerPill.textContent = ds.isLive ? "24/7 Worker Active" : "Demo Worker Ready";
    workerPill.className = "badge badge-ok";
  }
}

function renderKPIs(ds) {
  const m = ds.metrics || {};
  const wt = fmtWatchTime(m.estimatedMinutesWatched);
  const updatedStr = m.lastUpdated
    ? new Date(m.lastUpdated).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })
    : "Just now";

  document.getElementById("kpiSubs").textContent = fmtNum(m.subscriberCount);
  document.getElementById("kpiSubsSub").textContent = `Last updated: ${updatedStr}`;

  document.getElementById("kpiViews").textContent = fmtNum(m.viewCount);
  document.getElementById("kpiLikes").textContent = fmtNum(m.likeCount);

  document.getElementById("kpiWatchTime").textContent = wt.label;
  document.getElementById("kpiWatchTimeSub").textContent = wt.sub;
}

function renderWorkerAndLogs(ds) {
  document.getElementById("pollIntervalInput").value = appState.settings.pollIntervalMinutes;
  document.getElementById("cooldownInput").value = appState.settings.userCooldownMinutes;
  document.getElementById("dailyQuotaInput").value = appState.settings.dailyQuotaLimit;
  document.getElementById("reserveBufferInput").value = appState.settings.quotaReserveBuffer;
  document.getElementById("autoReplyToggle").checked = Boolean(appState.settings.autoReplyEnabled);
  document.getElementById("dryRunToggle").checked = Boolean(appState.settings.dryRunMode);

  const logList = document.getElementById("monitorLogList");
  const logs = ds.logs || [];
  if (!logs.length) {
    logList.innerHTML = `<div class="muted">No worker events logged yet.</div>`;
    return;
  }

  logList.innerHTML = logs
    .map((entry) => {
      const t = new Date(entry.timestamp).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });
      return `
        <div class="log-item log-type-${entry.type || "info"}">
          <div class="log-meta">
            <span>${t} • ${(entry.type || "info").toUpperCase()}</span>
            <span class="mono">Quota: -${entry.quotaCost || 0}u</span>
          </div>
          <div>${escapeHtml(entry.message)}</div>
        </div>
      `;
    })
    .join("");
}

function renderReplyer(ds) {
  document.getElementById("fallbackTemplateInput").value = appState.fallbackTemplate;

  const rulesEl = document.getElementById("rulesList");
  rulesEl.innerHTML = appState.localRules
    .map(
      (r, idx) => `
      <div class="rule-card" data-rule-idx="${idx}">
        <div class="rule-top">
          <strong>${escapeHtml(r.name)}</strong>
          <button type="button" class="btn btn-ghost btn-sm remove-rule-btn" data-idx="${idx}">Remove</button>
        </div>
        <div class="form-group">
          <label>Keywords (comma-separated)</label>
          <input type="text" class="rule-kw-input" value="${escapeHtml((r.keywords || []).join(", "))}" />
        </div>
        <div class="form-group mt-12">
          <label>Reply Template (use {author}, {videoTitle})</label>
          <textarea rows="2" class="rule-tpl-input">${escapeHtml(r.replyTemplate)}</textarea>
        </div>
      </div>
    `
    )
    .join("");

  const queue = ds.queue || [];
  document.getElementById("queueCount").textContent = queue.length;
  const queueEl = document.getElementById("approvalQueueList");
  if (!queue.length) {
    queueEl.innerHTML = `<div class="muted">Approval queue is empty. Click "Simulate Poll Tick" or wait for new comments.</div>`;
  } else {
    queueEl.innerHTML = queue
      .map(
        (q) => `
        <div class="queue-card">
          <div class="log-meta">
            <span><strong>@${escapeHtml(q.authorName)}</strong> on <em>${escapeHtml(q.videoTitle)}</em></span>
            <span class="badge badge-ok">${escapeHtml(q.ruleName)}</span>
          </div>
          <div class="muted">"${escapeHtml(q.commentText)}"</div>
          <div class="mt-12"><strong>Proposed Reply:</strong> ${escapeHtml(q.proposedReply)}</div>
          <div class="queue-actions">
            <button type="button" class="btn btn-primary btn-sm approve-q-btn" data-qid="${q.id}">Approve &amp; Send</button>
            <button type="button" class="btn btn-ghost btn-sm dismiss-q-btn" data-qid="${q.id}">Dismiss</button>
          </div>
        </div>
      `
      )
      .join("");
  }

  const history = ds.history || [];
  document.getElementById("historyCount").textContent = history.length;
  const histEl = document.getElementById("replyHistoryList");
  if (!history.length) {
    histEl.innerHTML = `<div class="muted">No replies sent or logged yet.</div>`;
  } else {
    histEl.innerHTML = history
      .map(
        (h) => `
        <div class="history-item">
          <div class="log-meta">
            <span>To <strong>@${escapeHtml(h.authorName)}</strong> • ${escapeHtml(h.mode || "Sent")}</span>
            <span>${new Date(h.repliedAt || Date.now()).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
          </div>
          <div>${escapeHtml(h.replyText)}</div>
        </div>
      `
      )
      