/* ============================================
   MoodMap – Pages JS
   Dashboard, Vent Wall, Journal, Profile,
   Community, Mood Check, Assessment, Reports
   ============================================ */

'use strict';

// ============================================
// MAIN APP SHELL
// ============================================
function renderShell() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <button class="sidebar-toggle btn-icon" id="sidebarToggle">
      <i class="bi bi-list"></i>
    </button>

    <div class="app-wrapper">
      <nav class="sidebar" id="sidebar">
        <div class="sidebar-logo">
          <div class="logo-mark">🌿</div>
          <span class="logo-text">MoodMap</span>
        </div>

        <span class="nav-section-label">Main</span>
        <button class="nav-item" data-route="dashboard">
          <span class="nav-icon"><i class="bi bi-house"></i></span>
          <span>Dashboard</span>
        </button>
        <button class="nav-item" data-route="daily-mood">
          <span class="nav-icon"><i class="bi bi-emoji-smile"></i></span>
          <span>Daily Check-In</span>
        </button>
        <button class="nav-item" data-route="vent-wall">
          <span class="nav-icon"><i class="bi bi-chat-heart"></i></span>
          <span>Vent It Out</span>
        </button>
        <button class="nav-item" data-route="journal">
          <span class="nav-icon"><i class="bi bi-journal-text"></i></span>
          <span>My Journal</span>
        </button>

        <span class="nav-section-label">Explore</span>
        <button class="nav-item" data-route="community">
          <span class="nav-icon"><i class="bi bi-people"></i></span>
          <span>Community</span>
        </button>
        <button class="nav-item" data-route="quick-assessment">
          <span class="nav-icon"><i class="bi bi-heart-pulse"></i></span>
          <span>Quick Check</span>
        </button>
        <button class="nav-item" data-route="self-assessment">
          <span class="nav-icon"><i class="bi bi-clipboard2-pulse"></i></span>
          <span>Self Assessment</span>
        </button>
        <button class="nav-item" data-route="reports">
          <span class="nav-icon"><i class="bi bi-bar-chart"></i></span>
          <span>My Reports</span>
        </button>
        <button class="nav-item" data-route="connections">
          <span class="nav-icon"><i class="bi bi-person-lines-fill"></i></span>
          <span>Connections</span>
        </button>

        <div class="sidebar-bottom">
          <button class="nav-item" data-route="profile">
            <span class="nav-icon"><i class="bi bi-person-circle"></i></span>
            <span>My Profile</span>
          </button>
          <button class="nav-item" id="logoutBtn" onclick="Auth.logout()">
            <span class="nav-icon"><i class="bi bi-box-arrow-left"></i></span>
            <span>Log Out</span>
          </button>
        </div>
      </nav>

      <main class="main-content" id="mainContent">
        <!-- Page content injected here -->
      </main>
    </div>

    <div id="toast-container"></div>
  `;

  // Nav routing
  document.querySelectorAll('.nav-item[data-route]').forEach(btn => {
    btn.addEventListener('click', () => Router.navigate(btn.dataset.route));
  });

  // Sidebar toggle (mobile)
  document.getElementById('sidebarToggle')?.addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
  });
}

function setPageContent(html) {
  const mc = document.getElementById('mainContent');
  if (mc) {
    mc.innerHTML = html;
    mc.scrollTop = 0;
  }
}

// ============================================
// AUTH PAGE
// ============================================
Router.register('auth', () => {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div id="toast-container"></div>
    <div class="auth-page">
      <div class="auth-left">
        <div class="auth-brand">
          <div class="auth-logo-mark">🌿</div>
          <h1 class="auth-brand-name">MoodMap</h1>
          <p class="auth-tagline">Track your feelings. Find your calm.<br>You're not alone.</p>
        </div>
        <div class="auth-deco">
          <div class="deco-circle deco-1"></div>
          <div class="deco-circle deco-2"></div>
          <div class="deco-circle deco-3"></div>
        </div>
      </div>
      <div class="auth-right">
        <div class="auth-card">
          <div class="tabs auth-tabs">
            <button class="tab-btn active" data-tab="login">Sign In</button>
            <button class="tab-btn" data-tab="register">Create Account</button>
          </div>

          <!-- LOGIN -->
          <div class="tab-content active" id="tab-login">
            <h2 class="auth-form-title">Welcome back 👋</h2>
            <p class="auth-form-sub">How are you feeling today?</p>
            <div class="form-group">
              <label class="form-label">Email</label>
              <div class="input-icon-wrap">
                <i class="bi bi-envelope input-icon"></i>
                <input type="email" class="form-control" id="loginEmail" placeholder="you@email.com">
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Password</label>
              <div class="input-icon-wrap">
                <i class="bi bi-lock input-icon"></i>
                <input type="password" class="form-control" id="loginPassword" placeholder="••••••••">
              </div>
            </div>
            <div id="loginError" class="form-error"></div>
            <button class="btn btn-primary" style="width:100%;margin-top:8px" id="loginBtn">
              <i class="bi bi-arrow-right-circle"></i> Sign In
            </button>
            <p style="text-align:center;margin-top:16px;font-size:0.85rem;color:var(--color-text-muted)">
              New here? <a href="#" onclick="switchAuthTab('register')">Create an account</a>
            </p>
          </div>

          <!-- REGISTER -->
          <div class="tab-content" id="tab-register">
            <h2 class="auth-form-title">Start your journey 🌱</h2>
            <p class="auth-form-sub">Create your safe space today.</p>
            <div class="form-group">
              <label class="form-label">Display Name</label>
              <div class="input-icon-wrap">
                <i class="bi bi-person input-icon"></i>
                <input type="text" class="form-control" id="regName" placeholder="How should we call you?">
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Username</label>
              <div class="input-icon-wrap">
                <i class="bi bi-at input-icon"></i>
                <input type="text" class="form-control" id="regUsername" placeholder="your_username">
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Email</label>
              <div class="input-icon-wrap">
                <i class="bi bi-envelope input-icon"></i>
                <input type="email" class="form-control" id="regEmail" placeholder="you@email.com">
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Password</label>
              <div class="input-icon-wrap">
                <i class="bi bi-lock input-icon"></i>
                <input type="password" class="form-control" id="regPassword" placeholder="min. 6 characters">
              </div>
            </div>
            <div id="regError" class="form-error"></div>
            <button class="btn btn-primary" style="width:100%;margin-top:8px" id="registerBtn">
              <i class="bi bi-stars"></i> Create Account
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  // Tabs
  document.querySelectorAll('.auth-tabs .tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchAuthTab(btn.dataset.tab));
  });

  document.getElementById('loginBtn').addEventListener('click', handleLogin);
  document.getElementById('registerBtn').addEventListener('click', handleRegister);

  // Enter key
  ['loginEmail','loginPassword'].forEach(id => {
    document.getElementById(id)?.addEventListener('keydown', e => {
      if (e.key === 'Enter') handleLogin();
    });
  });
});

window.switchAuthTab = function(tab) {
  document.querySelectorAll('.auth-tabs .tab-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === tab);
  });
  document.querySelectorAll('.tab-content').forEach(c => {
    c.classList.toggle('active', c.id === 'tab-' + tab);
  });
};

function handleLogin() {
  const email    = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  const errEl    = document.getElementById('loginError');
  const res = Auth.login(email, password);
  if (!res.ok) {
    errEl.textContent = res.msg;
    errEl.classList.add('show');
    return;
  }
  errEl.classList.remove('show');
  renderShell();
  Router.navigate('dashboard');
}

function handleRegister() {
  const displayName = document.getElementById('regName').value.trim();
  const username    = document.getElementById('regUsername').value.trim().toLowerCase().replace(/\s+/g,'_');
  const email       = document.getElementById('regEmail').value.trim();
  const password    = document.getElementById('regPassword').value;
  const errEl       = document.getElementById('regError');
  const res = Auth.register({ displayName, username, email, password });
  if (!res.ok) {
    errEl.textContent = res.msg;
    errEl.classList.add('show');
    return;
  }
  Auth.login(email, password);
  renderShell();
  Router.navigate('dashboard');
  showToast('Welcome to MoodMap! 🌿');
}

// ============================================
// DASHBOARD
// ============================================
Router.register('dashboard', () => {
  const u = AppState.currentUser;
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const today = new Date().toDateString();

  // Recent journal entries
  const myJournals = AppState.journals
    .filter(j => j.userId === u.id)
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 3);

  // Today's mood
  const todayMood = AppState.moodLogs.find(
    l => l.userId === u.id && new Date(l.date).toDateString() === today
  );

  // Streak
  const streak = calcStreak(u.id);

  // Active vents
  const activeVents = AppState.vents.filter(v => !v.archived).length;

  setPageContent(`
    <div class="page-header">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div>
          <h1>${greeting}, ${u.isAnonymous ? 'Friend' : u.displayName} 🌿</h1>
          <p class="text-muted" style="font-size:0.875rem;margin-top:4px">${new Date().toLocaleDateString('en-PH', {weekday:'long',month:'long',day:'numeric'})}</p>
        </div>
        ${renderAvatar(u)}
      </div>
    </div>
    <div class="page-body">

      <!-- Quick Stats -->
      <div class="dashboard-stats">
        <div class="stat-card card-sage">
          <div class="stat-icon">🔥</div>
          <div class="stat-value">${streak}</div>
          <div class="stat-label">Day Streak</div>
        </div>
        <div class="stat-card card-sage">
          <div class="stat-icon">📔</div>
          <div class="stat-value">${AppState.journals.filter(j=>j.userId===u.id).length}</div>
          <div class="stat-label">Journal Entries</div>
        </div>
        <div class="stat-card card-sage">
          <div class="stat-icon">💬</div>
          <div class="stat-value">${activeVents}</div>
          <div class="stat-label">Active Vents</div>
        </div>
        <div class="stat-card card-sage">
          <div class="stat-icon">✅</div>
          <div class="stat-value">${AppState.activities.filter(a=>a.userId===u.id&&a.completed).length}</div>
          <div class="stat-label">Activities Done</div>
        </div>
      </div>

      <div class="dashboard-grid">
        <!-- Today's Mood -->
        <div class="card">
          <h3 class="section-title" style="font-size:1.1rem">How are you feeling today?</h3>
          ${todayMood
            ? `<div class="mood-logged">
                <div class="mood-result-icon">${getMoodIcon(todayMood.mood)}</div>
                <p style="font-weight:600;color:var(--forest-700)">${todayMood.mood}</p>
                <p class="text-muted" style="font-size:0.8rem">Logged today</p>
                <button class="btn btn-secondary btn-sm" style="margin-top:12px" onclick="Router.navigate('daily-mood')">Update</button>
              </div>`
            : `<p class="text-muted" style="font-size:0.875rem;margin-bottom:16px">You haven't checked in yet today.</p>
               <button class="btn btn-primary btn-sm" onclick="Router.navigate('daily-mood')">
                 <i class="bi bi-emoji-smile"></i> Check In Now
               </button>`
          }
        </div>

        <!-- Quick Actions -->
        <div class="card">
          <h3 class="section-title" style="font-size:1.1rem">Quick Actions</h3>
          <div class="quick-actions">
            <button class="quick-action-btn" onclick="Router.navigate('vent-wall')">
              <span class="qa-icon">💬</span>
              <span>Vent It Out</span>
            </button>
            <button class="quick-action-btn" onclick="Router.navigate('journal')">
              <span class="qa-icon">📝</span>
              <span>Write in Journal</span>
            </button>
            <button class="quick-action-btn" onclick="Router.navigate('quick-assessment')">
              <span class="qa-icon">💆</span>
              <span>Quick Check</span>
            </button>
            <button class="quick-action-btn" onclick="Router.navigate('self-assessment')">
              <span class="qa-icon">📋</span>
              <span>Self Assessment</span>
            </button>
          </div>
        </div>

        <!-- Recent Journal Entries -->
        <div class="card" style="grid-column: span 2">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
            <h3 class="section-title" style="font-size:1.1rem;margin:0">Recent Journal Entries</h3>
            <button class="btn btn-ghost btn-sm" onclick="Router.navigate('journal')">View All →</button>
          </div>
          ${myJournals.length === 0
            ? `<div class="empty-state" style="padding:24px">
                <div class="empty-icon">📔</div>
                <p>No journal entries yet. Start writing!</p>
                <button class="btn btn-primary btn-sm" style="margin-top:12px" onclick="Router.navigate('journal')">Write Now</button>
              </div>`
            : myJournals.map(j => `
                <div class="journal-preview-item">
                  <div class="journal-preview-date">${formatDate(j.createdAt)}</div>
                  <div class="journal-preview-title">${j.title || 'Untitled'}</div>
                  <div class="journal-preview-body">${j.body.substring(0, 120)}${j.body.length > 120 ? '…' : ''}</div>
                </div>
              `).join('')
          }
        </div>
      </div>
    </div>
  `);
});

function calcStreak(userId) {
  const logs = AppState.moodLogs
    .filter(l => l.userId === userId)
    .sort((a, b) => b.date - a.date);
  if (logs.length === 0) return 0;
  let streak = 0;
  let d = new Date(); d.setHours(0,0,0,0);
  for (let i = 0; i <= 365; i++) {
    const ds = d.toDateString();
    if (logs.find(l => new Date(l.date).toDateString() === ds)) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else break;
  }
  return streak;
}

function getMoodIcon(mood) {
  const icons = {
    'Happy / Relieved': '😊',
    'Calm / Chill': '😌',
    'Anxious / Nervous': '😰',
    'Burnout / Tired': '😔'
  };
  return icons[mood] || '🙂';
}

// ============================================
// DAILY MOOD CHECK-IN
// ============================================
Router.register('daily-mood', () => {
  const today = new Date().toDateString();
  const todayLog = AppState.moodLogs.find(
    l => l.userId === AppState.currentUser.id && new Date(l.date).toDateString() === today
  );

  const moods = [
    { key: 'Happy / Relieved', icon: '😊', color: 'var(--mood-happy)', msg: "That's wonderful! 🌟 Happiness is a gift — share it, spread it. You're glowing today!", sub: 'Try: Write what made you happy today in your journal.' },
    { key: 'Calm / Chill', icon: '😌', color: 'var(--mood-calm)', msg: "Peace is powerful 🍃 That calm energy you have? Protect it. It's a sign you're in balance.", sub: 'Try: A 5-minute mindful breathing session to deepen your calm.' },
    { key: 'Anxious / Nervous', icon: '😰', color: 'var(--mood-anxious)', msg: "It's okay to feel anxious 💛 Your feelings are valid. Take a slow breath — you've handled hard things before.", sub: 'Try: Box breathing — inhale 4s, hold 4s, exhale 4s, hold 4s.' },
    { key: 'Burnout / Tired', icon: '😔', color: 'var(--mood-burnout)', msg: "Rest is not giving up 🤍 You've been carrying a lot. Be gentle with yourself today. You deserve care.", sub: 'Try: Step away for 10 minutes. Stretch, hydrate, breathe.' },
  ];

  let selected = todayLog?.mood || null;

  setPageContent(`
    <div class="page-header">
      <h1>Daily Check-In</h1>
      <p class="text-muted" style="font-size:0.875rem;margin-top:4px">How are you feeling right now?</p>
    </div>
    <div class="page-body">
      <div class="mood-checkin-wrap">
        <p class="mood-checkin-prompt">Tap on what best describes your feeling today.</p>

        <div class="mood-grid" id="moodGrid">
          ${moods.map(m => `
            <div class="mood-option ${selected === m.key ? 'selected' : ''}"
                 data-mood="${m.key}"
                 style="--mood-color:${m.color}"
                 onclick="selectMood('${m.key}')">
              <div class="mood-emoji">${m.icon}</div>
              <div class="mood-label">${m.key}</div>
            </div>
          `).join('')}
        </div>

        <div id="moodMessage" class="mood-message ${selected ? 'show' : ''}">
          ${selected ? renderMoodMessage(moods.find(m => m.key === selected)) : ''}
        </div>

        <button class="btn btn-primary btn-lg" id="saveMoodBtn" style="margin-top:24px;${!selected?'opacity:0.5;pointer-events:none':''}" onclick="saveDailyMood()">
          <i class="bi bi-check-circle"></i>
          ${todayLog ? 'Update Today\'s Mood' : 'Save Today\'s Mood'}
        </button>
      </div>
    </div>
  `);

  window._selectedMood = selected;
});

function renderMoodMessage(m) {
  if (!m) return '';
  return `
    <div class="mood-msg-content" style="border-left:4px solid ${m.color}">
      <p class="mood-msg-text">${m.msg}</p>
      <p class="mood-msg-sub"><i class="bi bi-lightbulb"></i> ${m.sub}</p>
    </div>
  `;
}

window.selectMood = function(key) {
  window._selectedMood = key;
  document.querySelectorAll('.mood-option').forEach(el => {
    el.classList.toggle('selected', el.dataset.mood === key);
  });
  const moods = [
    { key: 'Happy / Relieved', icon: '😊', color: 'var(--mood-happy)', msg: "That's wonderful! 🌟 Happiness is a gift — share it, spread it. You're glowing today!", sub: 'Try: Write what made you happy today in your journal.' },
    { key: 'Calm / Chill', icon: '😌', color: 'var(--mood-calm)', msg: "Peace is powerful 🍃 That calm energy you have? Protect it. It's a sign you're in balance.", sub: 'Try: A 5-minute mindful breathing session to deepen your calm.' },
    { key: 'Anxious / Nervous', icon: '😰', color: 'var(--mood-anxious)', msg: "It's okay to feel anxious 💛 Your feelings are valid. Take a slow breath — you've handled hard things before.", sub: 'Try: Box breathing — inhale 4s, hold 4s, exhale 4s, hold 4s.' },
    { key: 'Burnout / Tired', icon: '😔', color: 'var(--mood-burnout)', msg: "Rest is not giving up 🤍 You've been carrying a lot. Be gentle with yourself today. You deserve care.", sub: 'Try: Step away for 10 minutes. Stretch, hydrate, breathe.' },
  ];
  const found = moods.find(m => m.key === key);
  const msgEl = document.getElementById('moodMessage');
  msgEl.innerHTML = renderMoodMessage(found);
  msgEl.classList.add('show');
  const saveBtn = document.getElementById('saveMoodBtn');
  saveBtn.style.opacity = '1';
  saveBtn.style.pointerEvents = 'auto';
};

window.saveDailyMood = function() {
  const mood = window._selectedMood;
  if (!mood) return;
  const uid = AppState.currentUser.id;
  const today = new Date().toDateString();
  const existing = AppState.moodLogs.findIndex(
    l => l.userId === uid && new Date(l.date).toDateString() === today
  );
  const entry = { userId: uid, mood, date: Date.now() };
  if (existing >= 0) {
    AppState.moodLogs[existing] = entry;
  } else {
    AppState.moodLogs.push(entry);
  }
  AppState.save();
  showToast('Mood logged! 🌿');
};

// ============================================
// VENT WALL
// ============================================
Router.register('vent-wall', () => {
  setPageContent(`
    <div class="page-header">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div>
          <h1>Vent It Out 💬</h1>
          <p class="text-muted" style="font-size:0.875rem;margin-top:4px">Say what you feel. No judgment here. Posts vanish after 24 hours.</p>
        </div>
        <button class="btn btn-primary" onclick="openModal('ventModal')">
          <i class="bi bi-plus-circle"></i> Vent Now
        </button>
      </div>
    </div>
    <div class="page-body" id="ventBody">
      ${renderVentPosts()}
    </div>

    <!-- Vent Modal -->
    <div class="modal-overlay" id="ventModal">
      <div class="modal-box">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">
          <h3 style="font-family:var(--font-display)">Let it out 💭</h3>
          <button class="btn btn-ghost btn-sm" onclick="closeModal('ventModal')">✕</button>
        </div>
        <div class="form-group">
          <label class="form-label">What's on your mind?</label>
          <textarea class="form-control" id="ventText" rows="5" placeholder="This is your safe space. Write freely..."></textarea>
        </div>
        <div style="display:flex;gap:12px;align-items:center;margin-bottom:16px">
          <label class="toggle-wrap">
            <input type="checkbox" class="toggle-input" id="ventAnon" ${AppState.currentUser.isAnonymous ? 'checked' : ''}>
            <div class="toggle-slider"></div>
            <span style="font-size:0.875rem;color:var(--color-text-muted)">Post anonymously</span>
          </label>
        </div>
        <div style="display:flex;gap:12px">
          <button class="btn btn-ghost" onclick="closeModal('ventModal')">Cancel</button>
          <button class="btn btn-primary" onclick="postVent()">
            <i class="bi bi-send"></i> Post Vent
          </button>
        </div>
      </div>
    </div>

    <!-- Comment Modal -->
    <div class="modal-overlay" id="commentModal">
      <div class="modal-box">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">
          <h3 style="font-family:var(--font-display)">Reply with kindness 💬</h3>
          <button class="btn btn-ghost btn-sm" onclick="closeModal('commentModal')">✕</button>
        </div>
        <div id="commentVentPreview" style="background:var(--color-bg-alt);border-radius:var(--radius-md);padding:16px;margin-bottom:16px;font-size:0.875rem"></div>
        <div class="form-group">
          <textarea class="form-control" id="commentText" rows="3" placeholder="Leave a kind word..."></textarea>
        </div>
        <button class="btn btn-primary" onclick="submitComment()">Send</button>
      </div>
    </div>
  `);
});

function renderVentPosts() {
  const now = Date.now();
  const active = AppState.vents.filter(v => !v.archived && now - v.createdAt < 86400000)
    .sort((a, b) => b.createdAt - a.createdAt);
  if (active.length === 0) {
    return `<div class="empty-state"><div class="empty-icon">💬</div><h3>No vents yet</h3><p>Be the first to share what's on your mind.</p></div>`;
  }
  return `<div class="vent-grid">${active.map(renderVentCard).join('')}</div>`;
}

function renderVentCard(v) {
  const user = getUserById(v.userId);
  const isAnon = v.isAnonymous;
  const displayName = isAnon ? 'Anonymous' : (user?.displayName || 'Unknown');
  const ttl = Math.max(0, Math.ceil((v.createdAt + 86400000 - Date.now()) / 3600000));
  const hearts = v.hearts || [];
  const hasHearted = hearts.includes(AppState.currentUser.id);
  const comments = v.comments || [];

  return `
    <div class="vent-card card fade-in" data-vent-id="${v.id}">
      <div class="vent-card-header">
        <div style="display:flex;align-items:center;gap:10px">
          ${isAnon
            ? `<div class="avatar" style="background:var(--sage-200);color:var(--forest-800)">?</div>`
            : renderAvatar(user)
          }
          <div>
            <div style="font-weight:600;font-size:0.9rem">${displayName}</div>
            <div style="font-size:0.75rem;color:var(--color-text-muted)">${timeAgo(v.createdAt)} · expires in ${ttl}h</div>
          </div>
        </div>
        <div class="vent-ttl-badge"><i class="bi bi-clock"></i> ${ttl}h</div>
      </div>
      <p class="vent-body">${escapeHtml(v.text)}</p>
      <div class="vent-actions">
        <button class="vent-action-btn ${hasHearted ? 'active' : ''}" onclick="heartVent('${v.id}')">
          <i class="bi bi-heart${hasHearted ? '-fill' : ''}"></i>
          <span>${hearts.length}</span>
        </button>
        <button class="vent-action-btn" onclick="openCommentModal('${v.id}')">
          <i class="bi bi-chat"></i>
          <span>${comments.length}</span>
        </button>
      </div>
      ${comments.length > 0 ? `
        <div class="vent-comments">
          ${comments.slice(-2).map(c => `
            <div class="vent-comment">
              <span class="vent-comment-author">${c.isAnon ? 'Anonymous' : (getUserById(c.userId)?.displayName || 'Someone')}</span>
              <span class="vent-comment-text">${escapeHtml(c.text)}</span>
            </div>
          `).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

window.postVent = function() {
  const text = document.getElementById('ventText').value.trim();
  if (!text) { showToast('Write something first 💭', 'error'); return; }
  const isAnon = document.getElementById('ventAnon').checked;
  const vent = {
    id: generateId('v'),
    userId: AppState.currentUser.id,
    text,
    isAnonymous: isAnon,
    createdAt: Date.now(),
    hearts: [],
    comments: [],
    archived: false
  };
  AppState.vents.unshift(vent);
  AppState.save();
  closeModal('ventModal');
  document.getElementById('ventText').value = '';
  showToast('Vent posted! You\'re heard. 💚');
  document.getElementById('ventBody').innerHTML = renderVentPosts();
};

window.heartVent = function(ventId) {
  const vent = AppState.vents.find(v => v.id === ventId);
  if (!vent) return;
  const uid = AppState.currentUser.id;
  const idx = vent.hearts.indexOf(uid);
  if (idx === -1) vent.hearts.push(uid);
  else vent.hearts.splice(idx, 1);
  AppState.save();
  document.getElementById('ventBody').innerHTML = renderVentPosts();
};

window._commentVentId = null;
window.openCommentModal = function(ventId) {
  window._commentVentId = ventId;
  const vent = AppState.vents.find(v => v.id === ventId);
  document.getElementById('commentVentPreview').textContent = vent?.text || '';
  document.getElementById('commentText').value = '';
  openModal('commentModal');
};

window.submitComment = function() {
  const text = document.getElementById('commentText').value.trim();
  if (!text) return;
  const vent = AppState.vents.find(v => v.id === window._commentVentId);
  if (!vent) return;
  vent.comments.push({
    userId: AppState.currentUser.id,
    text,
    isAnon: AppState.currentUser.isAnonymous,
    createdAt: Date.now()
  });
  AppState.save();
  closeModal('commentModal');
  showToast('Comment posted 💚');
  document.getElementById('ventBody').innerHTML = renderVentPosts();
};

function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// ============================================
// JOURNAL
// ============================================
Router.register('journal', () => {
  const myJournals = AppState.journals
    .filter(j => j.userId === AppState.currentUser.id)
    .sort((a, b) => b.createdAt - a.createdAt);

  setPageContent(`
    <div class="page-header">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div>
          <h1>My Journal 📔</h1>
          <p class="text-muted" style="font-size:0.875rem;margin-top:4px">Your private thoughts, safely kept.</p>
        </div>
        <button class="btn btn-primary" onclick="openNewJournal()">
          <i class="bi bi-plus-circle"></i> New Entry
        </button>
      </div>
    </div>
    <div class="page-body">
      <div class="journal-layout">
        <div class="journal-list" id="journalList">
          ${myJournals.length === 0
            ? `<div class="empty-state"><div class="empty-icon">📔</div><h3>No entries yet</h3><p>Start your journaling journey.</p></div>`
            : myJournals.map(j => `
              <div class="journal-item ${window._openJournalId === j.id ? 'active' : ''}" onclick="openJournalEntry('${j.id}')">
                <div class="journal-item-date">${formatDate(j.createdAt)}</div>
                <div class="journal-item-title">${j.title || 'Untitled'}</div>
                <div class="journal-item-preview">${j.body.substring(0, 80)}${j.body.length > 80 ? '…' : ''}</div>
                ${j.mood ? `<span class="badge badge-sage" style="margin-top:8px">${getMoodIcon(j.mood)} ${j.mood}</span>` : ''}
              </div>
            `).join('')
          }
        </div>
        <div class="journal-editor-area" id="journalEditor">
          <div class="empty-state" style="height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center">
            <div class="empty-icon">✍️</div>
            <h3>Select or create an entry</h3>
            <p>Your words are safe here.</p>
            <button class="btn btn-primary" style="margin-top:16px" onclick="openNewJournal()">Write Now</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Journal Write Modal -->
    <div class="modal-overlay" id="journalModal">
      <div class="modal-box" style="max-width:680px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">
          <h3 style="font-family:var(--font-display)" id="journalModalTitle">New Journal Entry</h3>
          <button class="btn btn-ghost btn-sm" onclick="closeModal('journalModal')">✕</button>
        </div>
        <div class="form-group">
          <input type="text" class="form-control" id="journalTitle" placeholder="Give this entry a title...">
        </div>
        <div class="form-group">
          <label class="form-label">How are you feeling?</label>
          <div class="mood-select-row" id="journalMoodSelect">
            ${['Happy / Relieved','Calm / Chill','Anxious / Nervous','Burnout / Tired'].map(m => `
              <button class="mood-pill" data-mood="${m}" onclick="selectJournalMood('${m}')">${getMoodIcon(m)} ${m.split('/')[0]}</button>
            `).join('')}
          </div>
        </div>
        <div class="form-group">
          <textarea class="form-control" id="journalBody" rows="8" placeholder="What's on your mind and heart today?..." style="min-height:200px"></textarea>
        </div>
        <input type="hidden" id="journalEditId">
        <div style="display:flex;gap:12px">
          <button class="btn btn-ghost" onclick="closeModal('journalModal')">Cancel</button>
          <button class="btn btn-primary" onclick="saveJournalEntry()">
            <i class="bi bi-bookmark-check"></i> Save Entry
          </button>
        </div>
      </div>
    </div>
  `);
  window._openJournalId = null;
  window._selectedJournalMood = null;
});

window.openNewJournal = function() {
  document.getElementById('journalModalTitle').textContent = 'New Journal Entry';
  document.getElementById('journalTitle').value = '';
  document.getElementById('journalBody').value = '';
  document.getElementById('journalEditId').value = '';
  document.querySelectorAll('.mood-pill').forEach(b => b.classList.remove('active'));
  window._selectedJournalMood = null;
  openModal('journalModal');
};

window.selectJournalMood = function(mood) {
  window._selectedJournalMood = mood;
  document.querySelectorAll('.mood-pill').forEach(b => {
    b.classList.toggle('active', b.dataset.mood === mood);
  });
};

window.saveJournalEntry = function() {
  const title    = document.getElementById('journalTitle').value.trim();
  const body     = document.getElementById('journalBody').value.trim();
  const editId   = document.getElementById('journalEditId').value;
  if (!body) { showToast('Write something first 📝', 'error'); return; }

  if (editId) {
    const idx = AppState.journals.findIndex(j => j.id === editId);
    if (idx >= 0) {
      AppState.journals[idx] = { ...AppState.journals[idx], title, body, mood: window._selectedJournalMood, updatedAt: Date.now() };
    }
    showToast('Entry updated ✏️');
  } else {
    AppState.journals.push({
      id: generateId('j'),
      userId: AppState.currentUser.id,
      title, body,
      mood: window._selectedJournalMood,
      createdAt: Date.now()
    });
    showToast('Journal entry saved 📔');
  }
  AppState.save();
  closeModal('journalModal');
  Router.navigate('journal');
};

window.openJournalEntry = function(id) {
  const j = AppState.journals.find(e => e.id === id);
  if (!j) return;
  window._openJournalId = id;
  document.querySelectorAll('.journal-item').forEach(el => {
    el.classList.toggle('active', el.onclick.toString().includes(id));
  });
  document.getElementById('journalEditor').innerHTML = `
    <div class="journal-view">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:16px">
        <div>
          <div style="font-size:0.8rem;color:var(--color-text-muted)">${formatDate(j.createdAt)}</div>
          <h2 style="font-family:var(--font-display);margin-top:4px">${j.title || 'Untitled'}</h2>
          ${j.mood ? `<span class="badge badge-sage" style="margin-top:8px">${getMoodIcon(j.mood)} ${j.mood}</span>` : ''}
        </div>
        <div style="display:flex;gap:8px">
          <button class="btn btn-secondary btn-sm" onclick="editJournalEntry('${id}')"><i class="bi bi-pencil"></i></button>
          <button class="btn btn-danger btn-sm" onclick="deleteJournalEntry('${id}')"><i class="bi bi-trash"></i></button>
        </div>
      </div>
      <hr class="divider">
      <div class="journal-body-text">${j.body.replace(/\n/g,'<br>')}</div>
    </div>
  `;
};

window.editJournalEntry = function(id) {
  const j = AppState.journals.find(e => e.id === id);
  if (!j) return;
  document.getElementById('journalModalTitle').textContent = 'Edit Entry';
  document.getElementById('journalTitle').value = j.title || '';
  document.getElementById('journalBody').value = j.body;
  document.getElementById('journalEditId').value = id;
  window._selectedJournalMood = j.mood;
  document.querySelectorAll('.mood-pill').forEach(b => b.classList.toggle('active', b.dataset.mood === j.mood));
  openModal('journalModal');
};

window.deleteJournalEntry = function(id) {
  if (!confirm('Delete this journal entry?')) return;
  AppState.journals = AppState.journals.filter(j => j.id !== id);
  AppState.save();
  showToast('Entry deleted');
  Router.navigate('journal');
};

// ============================================
// PROFILE
// ============================================
Router.register('profile', () => {
  const u = AppState.currentUser;
  const myJournals = AppState.journals.filter(j => j.userId === u.id);
  const myVents = AppState.vents.filter(v => v.userId === u.id && v.archived);

  setPageContent(`
    <div class="page-header">
      <h1>My Profile</h1>
    </div>
    <div class="page-body">
      <div class="profile-layout">
        <!-- Profile Card -->
        <div class="profile-sidebar-panel">
          <div class="profile-card card">
            <div class="profile-avatar-wrap">
              ${renderAvatar(u, 'avatar-xl')}
              <button class="profile-avatar-edit" onclick="document.getElementById('avatarInput').click()">
                <i class="bi bi-camera"></i>
              </button>
              <input type="file" id="avatarInput" accept="image/*" style="display:none" onchange="handleAvatarUpload(event)">
            </div>
            <div class="profile-name">${u.isAnonymous ? 'Anonymous' : u.displayName}</div>
            <div class="profile-handle">@${u.username}</div>
            ${u.bio ? `<p class="profile-bio">${u.bio}</p>` : ''}
            <div class="profile-stats">
              <div class="pstat"><div class="pstat-val">${myJournals.length}</div><div class="pstat-label">Journals</div></div>
              <div class="pstat"><div class="pstat-val">${myVents.length}</div><div class="pstat-label">Archived Vents</div></div>
              <div class="pstat"><div class="pstat-val">${calcStreak(u.id)}</div><div class="pstat-label">Streak</div></div>
            </div>
            <button class="btn btn-secondary btn-sm" style="margin-top:16px;width:100%" onclick="openModal('editProfileModal')">
              <i class="bi bi-pencil"></i> Edit Profile
            </button>
          </div>

          <div class="card" style="margin-top:16px">
            <h4 style="margin-bottom:12px">Privacy Settings</h4>
            <label class="toggle-wrap">
              <input type="checkbox" class="toggle-input" id="anonToggle" ${u.isAnonymous ? 'checked' : ''} onchange="toggleAnonymous(this.checked)">
              <div class="toggle-slider"></div>
              <span style="font-size:0.875rem">Anonymous Profile</span>
            </label>
            <p class="form-hint" style="margin-top:8px">When enabled, your name won't appear on vents and posts.</p>
          </div>
        </div>

        <!-- Profile Content -->
        <div class="profile-main">
          <div class="tabs" style="margin-bottom:24px">
            <button class="tab-btn active" data-tab="pjournals">Journal Entries</button>
            <button class="tab-btn" data-tab="parchive">Vent Archive</button>
          </div>

          <div class="tab-content active" id="tab-pjournals">
            ${myJournals.length === 0
              ? `<div class="empty-state"><div class="empty-icon">📔</div><h3>No journals yet</h3></div>`
              : myJournals.sort((a,b)=>b.createdAt-a.createdAt).map(j => `
                <div class="card" style="margin-bottom:16px;cursor:pointer" onclick="Router.navigate('journal')">
                  <div style="display:flex;justify-content:space-between">
                    <div>
                      <div style="font-weight:600">${j.title || 'Untitled'}</div>
                      <div style="font-size:0.8rem;color:var(--color-text-muted);margin-top:2px">${formatDate(j.createdAt)}</div>
                    </div>
                    ${j.mood ? `<span class="badge badge-sage">${getMoodIcon(j.mood)}</span>` : ''}
                  </div>
                  <p style="margin-top:12px;font-size:0.875rem;color:var(--color-text-muted)">${j.body.substring(0,120)}…</p>
                </div>
              `).join('')
            }
          </div>

          <div class="tab-content" id="tab-parchive">
            ${myVents.length === 0
              ? `<div class="empty-state"><div class="empty-icon">💬</div><h3>No archived vents</h3><p>Vents move here after 24 hours.</p></div>`
              : myVents.sort((a,b)=>b.createdAt-a.createdAt).map(v => `
                <div class="card" style="margin-bottom:16px">
                  <div style="font-size:0.8rem;color:var(--color-text-muted);margin-bottom:8px">${formatDate(v.createdAt)} · <i class="bi bi-archive"></i> Archived</div>
                  <p style="font-size:0.9rem">${escapeHtml(v.text)}</p>
                  <div style="margin-top:12px;display:flex;gap:12px;font-size:0.8rem;color:var(--color-text-muted)">
                    <span><i class="bi bi-heart-fill" style="color:#C9A89A"></i> ${v.hearts?.length || 0}</span>
                    <span><i class="bi bi-chat"></i> ${v.comments?.length || 0}</span>
                  </div>
                </div>
              `).join('')
            }
          </div>
        </div>
      </div>
    </div>

    <!-- Edit Profile Modal -->
    <div class="modal-overlay" id="editProfileModal">
      <div class="modal-box">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">
          <h3 style="font-family:var(--font-display)">Edit Profile</h3>
          <button class="btn btn-ghost btn-sm" onclick="closeModal('editProfileModal')">✕</button>
        </div>
        <div class="form-group">
          <label class="form-label">Display Name</label>
          <input type="text" class="form-control" id="editDisplayName" value="${u.displayName}">
        </div>
        <div class="form-group">
          <label class="form-label">Bio</label>
          <textarea class="form-control" id="editBio" rows="3" placeholder="Tell others a bit about yourself...">${u.bio || ''}</textarea>
        </div>
        <div style="display:flex;gap:12px">
          <button class="btn btn-ghost" onclick="closeModal('editProfileModal')">Cancel</button>
          <button class="btn btn-primary" onclick="saveProfile()">Save Changes</button>
        </div>
      </div>
    </div>
  `);

  // Profile tabs
  document.querySelectorAll('.profile-main .tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.profile-main .tab-btn').forEach(b => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.profile-main .tab-content').forEach(c => c.classList.toggle('active', c.id === 'tab-' + btn.dataset.tab));
    });
  });
});

window.saveProfile = function() {
  const displayName = document.getElementById('editDisplayName').value.trim();
  const bio = document.getElementById('editBio').value.trim();
  Auth.updateUser({ displayName, bio });
  closeModal('editProfileModal');
  showToast('Profile updated ✅');
  Router.navigate('profile');
};

window.toggleAnonymous = function(val) {
  Auth.updateUser({ isAnonymous: val });
  showToast(val ? 'Profile set to Anonymous' : 'Profile set to Public');
};

window.handleAvatarUpload = function(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    Auth.updateUser({ avatar: reader.result });
    showToast('Avatar updated ✅');
    Router.navigate('profile');
  };
  reader.readAsDataURL(file);
};

// ============================================
// CONNECTIONS (Follow/Follower)
// ============================================
Router.register('connections', () => {
  const uid = AppState.currentUser.id;
  const followingIds = getFollowingOf(uid);
  const followerIds = getFollowersOf(uid);

  const otherUsers = AppState.users.filter(u => u.id !== uid);

  setPageContent(`
    <div class="page-header">
      <h1>Connections 🤝</h1>
    </div>
    <div class="page-body">
      <div class="tabs" style="margin-bottom:24px;max-width:400px">
        <button class="tab-btn active" data-tab="discover">Discover</button>
        <button class="tab-btn" data-tab="following">Following (${followingIds.length})</button>
        <button class="tab-btn" data-tab="followers">Followers (${followerIds.length})</button>
      </div>

      <div class="tab-content active" id="tab-discover">
        <div class="connections-grid">
          ${otherUsers.length === 0
            ? `<div class="empty-state"><div class="empty-icon">👥</div><h3>No other users yet</h3></div>`
            : otherUsers.map(u => renderUserCard(u)).join('')
          }
        </div>
      </div>

      <div class="tab-content" id="tab-following">
        <div class="connections-grid">
          ${followingIds.length === 0
            ? `<div class="empty-state"><div class="empty-icon">💫</div><h3>Not following anyone yet</h3></div>`
            : followingIds.map(id => renderUserCard(getUserById(id))).join('')
          }
        </div>
      </div>

      <div class="tab-content" id="tab-followers">
        <div class="connections-grid">
          ${followerIds.length === 0
            ? `<div class="empty-state"><div class="empty-icon">🌱</div><h3>No followers yet</h3></div>`
            : followerIds.map(id => renderUserCard(getUserById(id))).join('')
          }
        </div>
      </div>
    </div>
  `);

  document.querySelectorAll('.connections-page .tab-btn, .page-body .tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const parent = btn.closest('.page-body');
      parent.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b === btn));
      parent.querySelectorAll('.tab-content').forEach(c => c.classList.toggle('active', c.id === 'tab-' + btn.dataset.tab));
    });
  });
});

function renderUserCard(u) {
  if (!u) return '';
  const following = isFollowing(u.id);
  const displayName = u.isAnonymous ? 'Anonymous' : u.displayName;
  return `
    <div class="user-card card">
      <div style="display:flex;align-items:center;gap:14px">
        ${renderAvatar(u)}
        <div style="flex:1;min-width:0">
          <div style="font-weight:600">${displayName}</div>
          <div style="font-size:0.8rem;color:var(--color-text-muted)">@${u.username}</div>
          ${u.bio ? `<p style="font-size:0.8rem;margin-top:4px;color:var(--color-text-muted)">${u.bio.substring(0,60)}</p>` : ''}
        </div>
      </div>
      <button class="btn ${following ? 'btn-secondary' : 'btn-primary'} btn-sm" style="margin-top:14px;width:100%"
        onclick="handleToggleFollow('${u.id}', this)">
        ${following ? '<i class="bi bi-person-check"></i> Following' : '<i class="bi bi-person-plus"></i> Follow'}
      </button>
    </div>
  `;
}

window.handleToggleFollow = function(targetId, btn) {
  const nowFollowing = toggleFollow(targetId);
  if (nowFollowing) {
    btn.innerHTML = '<i class="bi bi-person-check"></i> Following';
    btn.className = 'btn btn-secondary btn-sm';
    showToast('Following! 💚');
  } else {
    btn.innerHTML = '<i class="bi bi-person-plus"></i> Follow';
    btn.className = 'btn btn-primary btn-sm';
    showToast('Unfollowed');
  }
};

// ============================================
// COMMUNITY
// ============================================
Router.register('community', () => {
  const uid = AppState.currentUser.id;
  const myCommunities = AppState.communities.filter(c => c.members.includes(uid) || c.ownerId === uid);
  const allCommunities = AppState.communities;

  setPageContent(`
    <div class="page-header">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div>
          <h1>Community 🌍</h1>
          <p class="text-muted" style="font-size:0.875rem;margin-top:4px">Find your tribe. Share your story.</p>
        </div>
        <button class="btn btn-primary" onclick="openModal('createCommunityModal')">
          <i class="bi bi-plus-circle"></i> Create Club
        </button>
      </div>
    </div>
    <div class="page-body">
      <div class="tabs" style="margin-bottom:24px;max-width:400px">
        <button class="tab-btn active" data-tab="explore">Explore</button>
        <button class="tab-btn" data-tab="my-clubs">My Clubs (${myCommunities.length})</button>
      </div>

      <div class="tab-content active" id="tab-explore">
        <div class="community-grid">
          ${allCommunities.map(c => renderCommunityCard(c)).join('')}
        </div>
      </div>

      <div class="tab-content" id="tab-my-clubs">
        ${myCommunities.length === 0
          ? `<div class="empty-state"><div class="empty-icon">🌍</div><h3>No clubs joined yet</h3><p>Explore and join a community!</p></div>`
          : `<div class="community-grid">${myCommunities.map(c => renderCommunityCard(c)).join('')}</div>`
        }
      </div>
    </div>

    <!-- Community View Modal -->
    <div class="modal-overlay" id="communityViewModal">
      <div class="modal-box" style="max-width:700px">
        <div id="communityViewContent"></div>
      </div>
    </div>

    <!-- Create Community Modal -->
    <div class="modal-overlay" id="createCommunityModal">
      <div class="modal-box">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">
          <h3 style="font-family:var(--font-display)">Create a Club 🌱</h3>
          <button class="btn btn-ghost btn-sm" onclick="closeModal('createCommunityModal')">✕</button>
        </div>
        <div class="form-group">
          <label class="form-label">Club Name</label>
          <input type="text" class="form-control" id="commName" placeholder="e.g. Anxiety Warriors">
        </div>
        <div class="form-group">
          <label class="form-label">Description</label>
          <textarea class="form-control" id="commDesc" rows="3" placeholder="What's this club about?"></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Icon (emoji)</label>
          <input type="text" class="form-control" id="commIcon" placeholder="🌿" maxlength="4">
        </div>
        <div style="display:flex;gap:12px">
          <button class="btn btn-ghost" onclick="closeModal('createCommunityModal')">Cancel</button>
          <button class="btn btn-primary" onclick="createCommunity()">Create Club</button>
        </div>
      </div>
    </div>
  `);

  document.querySelectorAll('.page-body .tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.page-body .tab-btn').forEach(b => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.page-body .tab-content').forEach(c => c.classList.toggle('active', c.id === 'tab-' + btn.dataset.tab));
    });
  });
});

function renderCommunityCard(c) {
  const uid = AppState.currentUser.id;
  const isMember = c.members.includes(uid) || c.ownerId === uid;
  const postCount = (AppState.posts[c.id] || []).length;
  return `
    <div class="community-card card" onclick="openCommunity('${c.id}')">
      <div class="community-icon">${c.icon}</div>
      <div class="community-info">
        <div class="community-name">${c.name}</div>
        <div class="community-desc">${c.desc}</div>
        <div class="community-meta">
          <span><i class="bi bi-people"></i> ${c.members.length} members</span>
          <span><i class="bi bi-chat-square-text"></i> ${postCount} posts</span>
        </div>
      </div>
      <button class="btn ${isMember ? 'btn-secondary' : 'btn-primary'} btn-sm" style="margin-top:14px"
        onclick="event.stopPropagation();joinLeaveCommunity('${c.id}', this)">
        ${isMember ? 'Leave' : 'Join'}
      </button>
    </div>
  `;
}

window.joinLeaveCommunity = function(cid, btn) {
  const uid = AppState.currentUser.id;
  const comm = AppState.communities.find(c => c.id === cid);
  if (!comm) return;
  const idx = comm.members.indexOf(uid);
  if (idx === -1) {
    comm.members.push(uid);
    btn.textContent = 'Leave';
    btn.className = 'btn btn-secondary btn-sm';
    showToast(`Joined ${comm.name}! 🌿`);
  } else {
    comm.members.splice(idx, 1);
    btn.textContent = 'Join';
    btn.className = 'btn btn-primary btn-sm';
    showToast('Left community');
  }
  AppState.save();
};

window.openCommunity = function(cid) {
  const comm = AppState.communities.find(c => c.id === cid);
  if (!comm) return;
  const posts = (AppState.posts[cid] || []).sort((a,b) => b.createdAt - a.createdAt);
  const isMember = comm.members.includes(AppState.currentUser.id) || comm.ownerId === AppState.currentUser.id;

  document.getElementById('communityViewContent').innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:20px">
      <div>
        <div style="font-size:2rem;margin-bottom:8px">${comm.icon}</div>
        <h2 style="font-family:var(--font-display)">${comm.name}</h2>
        <p style="color:var(--color-text-muted);font-size:0.875rem;margin-top:4px">${comm.desc}</p>
        <div style="margin-top:8px;font-size:0.8rem;color:var(--color-text-muted)">
          <i class="bi bi-people"></i> ${comm.members.length} members &nbsp;·&nbsp; <i class="bi bi-chat-square"></i> ${posts.length} posts
        </div>
      </div>
      <button class="btn btn-ghost btn-sm" onclick="closeModal('communityViewModal')">✕</button>
    </div>

    ${isMember ? `
      <div style="margin-bottom:20px">
        <textarea class="form-control" id="commPostText" rows="3" placeholder="Share something with the community..."></textarea>
        <button class="btn btn-primary btn-sm" style="margin-top:10px" onclick="postToCommunity('${cid}')">
          <i class="bi bi-send"></i> Post
        </button>
      </div>
    ` : ''}

    <div class="community-posts">
      ${posts.length === 0
        ? `<div class="empty-state" style="padding:24px"><div class="empty-icon">📭</div><p>No posts yet. Be the first!</p></div>`
        : posts.map(p => {
            const author = getUserById(p.userId);
            return `
              <div class="community-post-item">
                <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">
                  ${renderAvatar(author)}
                  <div>
                    <div style="font-weight:600;font-size:0.875rem">${author?.displayName || 'Unknown'}</div>
                    <div style="font-size:0.75rem;color:var(--color-text-muted)">${timeAgo(p.createdAt)}</div>
                  </div>
                </div>
                <p style="font-size:0.9rem">${escapeHtml(p.text)}</p>
              </div>
            `;
          }).join('')
      }
    </div>
  `;
  openModal('communityViewModal');
};

window.postToCommunity = function(cid) {
  const text = document.getElementById('commPostText').value.trim();
  if (!text) return;
  if (!AppState.posts[cid]) AppState.posts[cid] = [];
  AppState.posts[cid].unshift({
    id: generateId('p'),
    userId: AppState.currentUser.id,
    text,
    createdAt: Date.now()
  });
  AppState.save();
  document.getElementById('commPostText').value = '';
  showToast('Posted! 🌿');
  openCommunity(cid);
};

window.createCommunity = function() {
  const name = document.getElementById('commName').value.trim();
  const desc = document.getElementById('commDesc').value.trim();
  const icon = document.getElementById('commIcon').value.trim() || '🌿';
  if (!name) { showToast('Give your club a name!', 'error'); return; }
  const comm = {
    id: generateId('c'),
    name, desc, icon,
    ownerId: AppState.currentUser.id,
    members: [AppState.currentUser.id],
    isPublic: true,
    createdAt: Date.now()
  };
  AppState.communities.push(comm);
  AppState.save();
  closeModal('createCommunityModal');
  showToast(`"${name}" club created! 🌿`);
  Router.navigate('community');
};

// ============================================
// QUICK ASSESSMENT (Stress Check + Activity)
// ============================================
const QUICK_QUESTIONS = [
  { q: 'How would you rate your stress level right now?', opts: ['Very Low', 'Low', 'Moderate', 'High', 'Very High'], scores: [0,1,2,3,4] },
  { q: 'Have you had trouble sleeping recently?', opts: ['Not at all', 'A little', 'Somewhat', 'Quite a bit', 'Very much'], scores: [0,1,2,3,4] },
  { q: 'Are you feeling overwhelmed with your responsibilities?', opts: ['Not at all', 'A little', 'Somewhat', 'Quite a bit', 'Extremely'], scores: [0,1,2,3,4] },
  { q: 'How is your ability to concentrate today?', opts: ['Excellent', 'Good', 'Fair', 'Poor', 'Very Poor'], scores: [0,1,2,3,4] },
  { q: 'How physically tense does your body feel?', opts: ['Relaxed', 'Slightly tense', 'Moderately tense', 'Very tense', 'Extremely tense'], scores: [0,1,2,3,4] },
  { q: 'Do you feel emotionally drained?', opts: ['Not at all', 'Slightly', 'Moderately', 'Quite a bit', 'Extremely'], scores: [0,1,2,3,4] },
  { q: 'How well are you managing your time today?', opts: ['Very well', 'Well', 'Okay', 'Poorly', 'Very poorly'], scores: [0,1,2,3,4] },
];

const ACTIVITIES = [
  { id: 'stretch', name: '3-Minute Quick Stretch', icon: '🤸', duration: 180, desc: 'Roll your shoulders, stretch your neck, and loosen up those tight muscles.' },
  { id: 'walk', name: '5-Minute Walk', icon: '🚶', duration: 300, desc: 'Step outside or walk around. Fresh movement clears the mind.' },
  { id: 'breathe', name: 'Box Breathing', icon: '💨', duration: 240, desc: 'Inhale 4 seconds → Hold 4 → Exhale 4 → Hold 4. Repeat.' },
  { id: 'relax', name: 'Muscle Relaxation', icon: '💆', duration: 300, desc: 'Tense and release each muscle group from feet to head.' },
];

Router.register('quick-assessment', () => {
  window._qaAnswers = [];
  window._qaStep = 0;
  renderQAStep();
});

function renderQAStep() {
  const step = window._qaStep;
  const questions = QUICK_QUESTIONS;
  const total = questions.length;

  if (step >= total) {
    renderQAResult();
    return;
  }

  const q = questions[step];
  const pct = Math.round((step / total) * 100);

  setPageContent(`
    <div class="page-header">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <h1>Quick Stress Check 💆</h1>
        <span class="text-muted">${step + 1} / ${total}</span>
      </div>
      <div class="progress-bar" style="margin-top:12px">
        <div class="progress-fill" style="width:${pct}%"></div>
      </div>
    </div>
    <div class="page-body">
      <div class="assessment-wrap">
        <h2 class="assessment-question">${q.q}</h2>
        <div class="assessment-options">
          ${q.opts.map((opt, i) => `
            <button class="assessment-option" onclick="answerQA(${i})" data-score="${q.scores[i]}">
              ${opt}
            </button>
          `).join('')}
        </div>
      </div>
    </div>
  `);
}

window.answerQA = function(i) {
  window._qaAnswers.push(QUICK_QUESTIONS[window._qaStep].scores[i]);
  window._qaStep++;
  renderQAStep();
};

function renderQAResult() {
  const total = window._qaAnswers.reduce((a,b) => a + b, 0);
  const max = QUICK_QUESTIONS.length * 4;
  const pct = total / max;
  let level, levelColor, levelMsg;

  if (pct < 0.33) {
    level = 'LOW'; levelColor = 'var(--stress-low)';
    levelMsg = "You're in a good place today 🌿 Keep nurturing this calm energy.";
  } else if (pct < 0.66) {
    level = 'MODERATE'; levelColor = 'var(--stress-mid)';
    levelMsg = "You're feeling a bit stretched. An activity can help reset your nervous system. 💛";
  } else {
    level = 'HIGH'; levelColor = 'var(--stress-high)';
    levelMsg = "You're carrying a lot right now. Please take a moment for yourself. You matter. 🤍";
  }

  // Log assessment
  AppState.assessments.push({
    id: generateId('qa'),
    userId: AppState.currentUser.id,
    type: 'quick',
    score: total, max, level,
    createdAt: Date.now()
  });
  AppState.save();

  // Pick activity
  const actIdx = Math.floor(pct * (ACTIVITIES.length - 1));
  const activity = ACTIVITIES[actIdx] || ACTIVITIES[0];

  setPageContent(`
    <div class="page-header"><h1>Your Stress Check Results</h1></div>
    <div class="page-body">
      <div class="result-wrap">
        <div class="stress-result-card card">
          <h3 style="font-family:var(--font-display);margin-bottom:16px">Stress Level</h3>
          <div class="stress-gauge">
            <div class="stress-gauge-label" style="color:${levelColor}">${level}</div>
            <div class="stress-bar-full">
              <div class="stress-fill-bar" style="width:${Math.round(pct*100)}%;background:${levelColor}"></div>
            </div>
            <div class="stress-pct">${Math.round(pct*100)}%</div>
          </div>
          <p class="stress-msg">${levelMsg}</p>
        </div>

        <div class="activity-suggest card-forest" style="border-radius:var(--radius-lg);padding:var(--space-xl);margin-top:20px">
          <h3 style="color:var(--forest-50);font-family:var(--font-display);margin-bottom:8px">Suggested Activity</h3>
          <div style="display:flex;align-items:center;gap:16px;margin:16px 0">
            <div style="font-size:2.5rem">${activity.icon}</div>
            <div>
              <div style="font-size:1.1rem;font-weight:600;color:var(--forest-50)">${activity.name}</div>
              <div style="font-size:0.875rem;color:var(--forest-200);margin-top:4px">${activity.desc}</div>
            </div>
          </div>
          <button class="btn btn-sage" onclick="startActivity('${activity.id}')">
            <i class="bi bi-play-circle"></i> Start Activity
          </button>
        </div>

        <div style="display:flex;gap:12px;margin-top:20px">
          <button class="btn btn-secondary" onclick="Router.navigate('quick-assessment')">
            <i class="bi bi-arrow-repeat"></i> Retake
          </button>
          <button class="btn btn-primary" onclick="Router.navigate('reports')">
            <i class="bi bi-bar-chart"></i> View Reports
          </button>
        </div>
      </div>
    </div>

    <!-- Activity Timer Modal -->
    <div class="modal-overlay" id="activityModal">
      <div class="modal-box" style="text-align:center">
        <div id="activityContent"></div>
      </div>
    </div>
  `);
}

window.startActivity = function(actId) {
  const act = ACTIVITIES.find(a => a.id === actId);
  if (!act) return;
  let timeLeft = act.duration;
  let interval;

  const render = () => {
    const m = String(Math.floor(timeLeft / 60)).padStart(2, '0');
    const s = String(timeLeft % 60).padStart(2, '0');
    document.getElementById('activityContent').innerHTML = `
      <div style="font-size:3rem;margin-bottom:12px">${act.icon}</div>
      <h3 style="font-family:var(--font-display);margin-bottom:8px">${act.name}</h3>
      <p style="color:var(--color-text-muted);margin-bottom:24px">${act.desc}</p>
      <div class="activity-timer">${m}:${s}</div>
      <div style="display:flex;gap:12px;justify-content:center;margin-top:24px">
        <button class="btn btn-ghost" onclick="closeModal('activityModal');clearInterval(window._actInterval)">Cancel</button>
        <button class="btn btn-primary" id="completeBtn" ${timeLeft > 0 ? 'disabled style="opacity:0.5"' : ''} onclick="completeActivity('${actId}')">
          <i class="bi bi-check-circle"></i> Mark Complete
        </button>
      </div>
    `;
  };

  render();
  openModal('activityModal');

  window._actInterval = setInterval(() => {
    timeLeft--;
    if (timeLeft <= 0) {
      clearInterval(window._actInterval);
      timeLeft = 0;
      render();
      document.getElementById('completeBtn').disabled = false;
      document.getElementById('completeBtn').style.opacity = '1';
    } else render();
  }, 1000);
};

window.completeActivity = function(actId) {
  clearInterval(window._actInterval);
  AppState.activities.push({
    id: generateId('act'),
    userId: AppState.currentUser.id,
    actId,
    completed: true,
    createdAt: Date.now()
  });
  AppState.save();
  closeModal('activityModal');
  showToast('Activity completed! Great job! 🌟');
};

// ============================================
// SELF ASSESSMENT (GAD-7 + PHQ-9)
// ============================================
const SA_QUESTIONS = [
  // GAD-7
  { q: 'Feeling nervous, anxious, or on edge', section: 'GAD-7' },
  { q: 'Not being able to stop or control worrying', section: 'GAD-7' },
  { q: 'Worrying too much about different things', section: 'GAD-7' },
  { q: 'Trouble relaxing', section: 'GAD-7' },
  { q: 'Being so restless that it is hard to sit still', section: 'GAD-7' },
  { q: 'Becoming easily annoyed or irritable', section: 'GAD-7' },
  { q: 'Feeling afraid, as if something awful might happen', section: 'GAD-7' },
  // PHQ-9
  { q: 'Little interest or pleasure in doing things', section: 'PHQ-9' },
  { q: 'Feeling down, depressed, or hopeless', section: 'PHQ-9' },
  { q: 'Trouble falling or staying asleep, or sleeping too much', section: 'PHQ-9' },
  { q: 'Feeling tired or having little energy', section: 'PHQ-9' },
  { q: 'Poor appetite or overeating', section: 'PHQ-9' },
  { q: 'Feeling bad about yourself — or feeling a failure', section: 'PHQ-9' },
  { q: 'Trouble concentrating on things (reading, watching TV)', section: 'PHQ-9' },
  { q: 'Moving or speaking noticeably slow or being fidgety/restless', section: 'PHQ-9' },
  { q: 'Thoughts that you would be better off dead or hurting yourself', section: 'PHQ-9' },
];

const SA_OPTS = ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'];

Router.register('self-assessment', () => {
  window._saAnswers = [];
  window._saStep = 0;
  renderSAStep();
});

function renderSAStep() {
  const step = window._saStep;
  const total = SA_QUESTIONS.length;

  if (step >= total) {
    renderSAResult();
    return;
  }

  const q = SA_QUESTIONS[step];
  const pct = Math.round((step / total) * 100);

  setPageContent(`
    <div class="page-header">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div>
          <h1>Self Assessment 📋</h1>
          <span class="badge badge-sage">${q.section}</span>
        </div>
        <span class="text-muted">${step + 1} / ${total}</span>
      </div>
      <div class="progress-bar" style="margin-top:12px">
        <div class="progress-fill" style="width:${pct}%"></div>
      </div>
    </div>
    <div class="page-body">
      <div class="assessment-wrap">
        <p class="assessment-sub">Over the last 2 weeks, how often have you been bothered by the following?</p>
        <h2 class="assessment-question">"${q.q}"</h2>
        <div class="assessment-options sa-opts">
          ${SA_OPTS.map((opt, i) => `
            <button class="assessment-option sa-option" onclick="answerSA(${i})">
              <span class="sa-score">${i}</span>
              <span>${opt}</span>
            </button>
          `).join('')}
        </div>
        ${step > 0 ? `<button class="btn btn-ghost btn-sm" style="margin-top:16px" onclick="window._saStep--;window._saAnswers.pop();renderSAStep()">← Back</button>` : ''}
      </div>
    </div>
  `);
}

window.answerSA = function(score) {
  window._saAnswers.push(score);
  window._saStep++;
  renderSAStep();
};

function renderSAResult() {
  const total = window._saAnswers.reduce((a, b) => a + b, 0);
  const gadScore = window._saAnswers.slice(0, 7).reduce((a,b) => a+b, 0);
  const phqScore = window._saAnswers.slice(7).reduce((a,b) => a+b, 0);

  let level, levelClass, gadLevel, phqLevel;

  if (total <= 14) { level = 'MILD'; levelClass = 'badge-sage'; }
  else if (total <= 28) { level = 'MODERATE'; levelClass = 'badge-warning'; }
  else { level = 'SEVERE'; levelClass = 'badge-danger'; }

  gadLevel = gadScore <= 4 ? 'Minimal' : gadScore <= 9 ? 'Mild' : gadScore <= 14 ? 'Moderate' : 'Severe';
  phqLevel = phqScore <= 4 ? 'Minimal' : phqScore <= 9 ? 'Mild' : phqScore <= 14 ? 'Moderate' : phqScore <= 19 ? 'Moderately Severe' : 'Severe';

  AppState.assessments.push({
    id: generateId('sa'),
    userId: AppState.currentUser.id,
    type: 'self',
    score: total, gadScore, phqScore, level,
    createdAt: Date.now()
  });
  AppState.save();

  const isSevere = level === 'SEVERE';

  setPageContent(`
    <div class="page-header"><h1>Assessment Results 📋</h1></div>
    <div class="page-body">
      <div class="sa-result-wrap">
        <div class="card sa-score-card">
          <h3 style="font-family:var(--font-display);margin-bottom:20px">Your Results</h3>
          <div class="sa-scores-grid">
            <div class="sa-score-item">
              <div class="sa-score-label">Overall</div>
              <div class="sa-score-val">${total}<span>/48</span></div>
              <span class="badge ${levelClass}">${level}</span>
            </div>
            <div class="sa-score-item">
              <div class="sa-score-label">Anxiety (GAD-7)</div>
              <div class="sa-score-val">${gadScore}<span>/21</span></div>
              <span class="badge badge-sage">${gadLevel}</span>
            </div>
            <div class="sa-score-item">
              <div class="sa-score-label">Depression (PHQ-9)</div>
              <div class="sa-score-val">${phqScore}<span>/27</span></div>
              <span class="badge badge-sage">${phqLevel}</span>
            </div>
          </div>
        </div>

        ${isSevere ? renderSevereWarning() : renderMildModerateAdvice(level)}

        <div style="margin-top:20px;display:flex;gap:12px">
          <button class="btn btn-secondary" onclick="Router.navigate('self-assessment')">Retake</button>
          <button class="btn btn-primary" onclick="Router.navigate('reports')">View History</button>
        </div>
      </div>
    </div>
  `);
}

function renderSevereWarning() {
  return `
    <div class="severe-alert">
      <div class="severe-alert-header">
        <span class="severe-icon">🤍</span>
        <h3>You're not alone — help is here</h3>
      </div>
      <p class="severe-msg">Your answers suggest you may be experiencing significant distress. This takes courage to acknowledge. Please reach out — you deserve support, and there are people who want to help you through this.</p>

      <div class="hotline-list">
        <div class="hotline-card">
          <div class="hotline-name">🏥 SPMC IPBM – Davao Mental Health Hospital</div>
          <a href="tel:09629543135" class="hotline-num">0962-954-3135</a>
        </div>
        <div class="hotline-card">
          <div class="hotline-name">💙 In Touch: Crisis Line</div>
          <a href="tel:09190560709" class="hotline-num">0919-056-0709</a>
        </div>
        <div class="hotline-card">
          <div class="hotline-name">💚 Hopeline Philippines</div>
          <a href="tel:09175584673" class="hotline-num">0917-558-4673</a>
        </div>
      </div>

      <p class="severe-footer">Reaching out is a sign of strength, not weakness. You matter deeply. 🌿</p>
    </div>
  `;
}

function renderMildModerateAdvice(level) {
  const tips = level === 'MILD' ? [
    '🧘 Practice 5 minutes of deep breathing daily',
    '🌿 Spend time in nature — even a short walk helps',
    '📔 Write in your journal about what is weighing on you',
    '💧 Stay hydrated and get enough sleep',
    '🎵 Listen to calming music or sounds',
    '🤝 Connect with someone you trust today',
  ] : [
    '🧘 Try guided meditation apps like Insight Timer',
    '🏃 Light exercise (even 10 mins) can significantly reduce anxiety',
    '📅 Break tasks into smaller steps to reduce overwhelm',
    '🌙 Prioritize sleep — try a consistent bedtime routine',
    '💬 Consider talking to a trusted friend, teacher, or counselor',
    '🔌 Limit social media and news if it adds to stress',
    '🌱 Practice gratitude — write 3 things you appreciate today',
  ];

  return `
    <div class="advice-card card-sage" style="border-radius:var(--radius-lg);padding:var(--space-xl);margin-top:20px">
      <h3 style="font-family:var(--font-display);color:var(--forest-800);margin-bottom:4px">
        ${level === 'MILD' ? '💚 You\'re doing okay — keep caring for yourself' : '💛 It\'s okay to feel this way — here\'s what can help'}
      </h3>
      <p style="color:var(--forest-600);font-size:0.875rem;margin-bottom:16px">
        ${level === 'MILD' ? 'Some self-care practices to keep your wellbeing strong:' : 'Helpful things you can do to ease what you\'re feeling:'}
      </p>
      <div class="advice-tips">
        ${tips.map(t => `<div class="advice-tip">${t}</div>`).join('')}
      </div>
    </div>
  `;
}

// ============================================
// REPORTS
// ============================================
Router.register('reports', () => {
  setPageContent(`
    <div class="page-header">
      <h1>My Reports 📊</h1>
      <p class="text-muted" style="font-size:0.875rem;margin-top:4px">Track your mood patterns over time.</p>
    </div>
    <div class="page-body">
      <div class="tabs" style="margin-bottom:24px;max-width:300px">
        <button class="tab-btn active" data-tab="weekly">Weekly</button>
        <button class="tab-btn" data-tab="monthly">Monthly</button>
      </div>

      <div class="tab-content active" id="tab-weekly">
        <div class="reports-grid">
          <div class="card" style="grid-column:span 2">
            <h4 style="margin-bottom:16px">Mood This Week</h4>
            <canvas id="weeklyChart" height="200"></canvas>
          </div>
          <div class="card">
            <h4 style="margin-bottom:16px">Stress Assessments</h4>
            <canvas id="weeklyStress" height="200"></canvas>
          </div>
          <div class="card">
            <h4 style="margin-bottom:16px">Activities Completed</h4>
            ${renderActivitySummary('week')}
          </div>
        </div>
      </div>

      <div class="tab-content" id="tab-monthly">
        <div class="reports-grid">
          <div class="card" style="grid-column:span 2">
            <h4 style="margin-bottom:16px">Mood This Month</h4>
            <canvas id="monthlyChart" height="200"></canvas>
          </div>
          <div class="card" style="grid-column:span 2">
            <h4 style="margin-bottom:16px">Assessment History</h4>
            ${renderAssessmentHistory()}
          </div>
        </div>
      </div>
    </div>
  `);

  document.querySelectorAll('.page-body .tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.page-body .tab-btn').forEach(b => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.page-body .tab-content').forEach(c => c.classList.toggle('active', c.id === 'tab-' + btn.dataset.tab));
      if (btn.dataset.tab === 'monthly') renderMonthlyChart();
    });
  });

  renderWeeklyChart();
  renderWeeklyStressChart();
});

function getMoodScore(mood) {
  const scores = { 'Happy / Relieved': 4, 'Calm / Chill': 3, 'Anxious / Nervous': 2, 'Burnout / Tired': 1 };
  return scores[mood] || 0;
}

function renderWeeklyChart() {
  const ctx = document.getElementById('weeklyChart')?.getContext('2d');
  if (!ctx) return;
  const uid = AppState.currentUser.id;
  const days = [];
  const scores = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const ds = d.toDateString();
    const log = AppState.moodLogs.find(l => l.userId === uid && new Date(l.date).toDateString() === ds);
    days.push(d.toLocaleDateString('en-PH', { weekday: 'short' }));
    scores.push(log ? getMoodScore(log.mood) : null);
  }
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: days,
      datasets: [{
        label: 'Mood Score',
        data: scores,
        backgroundColor: scores.map(s => s === null ? 'rgba(200,200,200,0.3)' : s >= 3 ? 'rgba(107,175,146,0.8)' : s === 2 ? 'rgba(232,184,75,0.8)' : 'rgba(212,115,90,0.8)'),
        borderRadius: 8,
        borderSkipped: false,
      }]
    },
    options: {
      responsive: true, plugins: { legend: { display: false } },
      scales: {
        y: { min: 0, max: 4, ticks: { stepSize: 1, callback: v => ['','Burnout','Anxious','Calm','Happy'][v] || '' }, grid: { color: 'rgba(0,0,0,0.05)' } },
        x: { grid: { display: false } }
      }
    }
  });
}

function renderWeeklyStressChart() {
  const ctx = document.getElementById('weeklyStress')?.getContext('2d');
  if (!ctx) return;
  const uid = AppState.currentUser.id;
  const recent = AppState.assessments.filter(a => a.userId === uid && a.type === 'quick' && Date.now() - a.createdAt < 7 * 86400000);
  const labels = recent.map((_, i) => `Check ${i+1}`);
  const data = recent.map(a => Math.round((a.score / a.max) * 100));
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels.length ? labels : ['No data'],
      datasets: [{
        label: 'Stress %',
        data: data.length ? data : [0],
        borderColor: '#235347',
        backgroundColor: 'rgba(35,83,71,0.1)',
        tension: 0.4, fill: true, pointRadius: 5
      }]
    },
    options: {
      responsive: true, plugins: { legend: { display: false } },
      scales: { y: { min: 0, max: 100, ticks: { callback: v => v + '%' } }, x: { grid: { display: false } } }
    }
  });
}

function renderMonthlyChart() {
  const ctx = document.getElementById('monthlyChart')?.getContext('2d');
  if (!ctx) return;
  const uid = AppState.currentUser.id;
  const weeks = ['Week 1','Week 2','Week 3','Week 4'];
  const now = new Date();
  const weekScores = weeks.map((_, wi) => {
    const logs = AppState.moodLogs.filter(l => {
      if (l.userId !== uid) return false;
      const d = new Date(l.date);
      const dayOfMonth = d.getDate() - 1;
      return Math.floor(dayOfMonth / 7) === wi && d.getMonth() === now.getMonth();
    });
    if (!logs.length) return null;
    return Math.round(logs.reduce((a,l) => a + getMoodScore(l.mood), 0) / logs.length * 10) / 10;
  });

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: weeks,
      datasets: [{
        label: 'Avg Mood',
        data: weekScores,
        backgroundColor: 'rgba(35,83,71,0.7)',
        borderRadius: 10, borderSkipped: false
      }]
    },
    options: {
      responsive: true, plugins: { legend: { display: false } },
      scales: {
        y: { min: 0, max: 4, ticks: { stepSize: 1, callback: v => ['','Burnout','Anxious','Calm','Happy'][v] || '' } },
        x: { grid: { display: false } }
      }
    }
  });
}

function renderActivitySummary(period) {
  const uid = AppState.currentUser.id;
  const cutoff = period === 'week' ? Date.now() - 7 * 86400000 : Date.now() - 30 * 86400000;
  const done = AppState.activities.filter(a => a.userId === uid && a.completed && a.createdAt >= cutoff);
  if (!done.length) return `<p class="text-muted">No activities completed yet.</p>`;
  const counts = {};
  done.forEach(a => { counts[a.actId] = (counts[a.actId] || 0) + 1; });
  return Object.entries(counts).map(([id, cnt]) => {
    const act = ACTIVITIES.find(a => a.id === id);
    return `<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--color-border)">
      <span>${act?.icon} ${act?.name || id}</span>
      <span class="badge badge-sage">${cnt}x</span>
    </div>`;
  }).join('');
}

function renderAssessmentHistory() {
  const uid = AppState.currentUser.id;
  const history = AppState.assessments.filter(a => a.userId === uid && a.type === 'self').sort((a,b) => b.createdAt - a.createdAt).slice(0, 5);
  if (!history.length) return `<p class="text-muted">No assessments taken yet.</p>`;
  return `<div class="assessment-history">
    ${history.map(a => `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid var(--color-border)">
        <div>
          <div style="font-size:0.875rem;font-weight:600">${formatDate(a.createdAt)}</div>
          <div style="font-size:0.8rem;color:var(--color-text-muted)">GAD-7: ${a.gadScore} · PHQ-9: ${a.phqScore}</div>
        </div>
        <span class="badge ${a.level === 'MILD' ? 'badge-sage' : a.level === 'MODERATE' ? 'badge-warning' : 'badge-danger'}">${a.level}</span>
      </div>
    `).join('')}
  </div>`;
}
