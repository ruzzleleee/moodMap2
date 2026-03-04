/* ============================================
   MoodMap – Core JS: Auth, Storage, State
   ============================================ */

'use strict';

// ============================================
// STORAGE HELPERS (localStorage abstraction)
// ============================================
const Store = {
  get(key) {
    try {
      const val = localStorage.getItem('moodmap_' + key);
      return val ? JSON.parse(val) : null;
    } catch { return null; }
  },
  set(key, val) {
    try {
      localStorage.setItem('moodmap_' + key, JSON.stringify(val));
    } catch(e) { console.warn('Store error:', e); }
  },
  remove(key) {
    localStorage.removeItem('moodmap_' + key);
  }
};

// ============================================
// APP STATE
// ============================================
const AppState = {
  currentUser: null,
  users: [],
  vents: [],
  journals: [],
  communities: [],
  posts: {},         // communityId -> posts[]
  follows: {},       // userId -> [followingId, ...]
  moodLogs: [],
  assessments: [],
  dailyMoodToday: null,
  activities: [],

  init() {
    this.users        = Store.get('users')        || [];
    this.vents        = Store.get('vents')        || [];
    this.journals     = Store.get('journals')     || [];
    this.communities  = Store.get('communities')  || this._defaultCommunities();
    this.posts        = Store.get('posts')        || {};
    this.follows      = Store.get('follows')      || {};
    this.moodLogs     = Store.get('moodLogs')     || [];
    this.assessments  = Store.get('assessments')  || [];
    this.activities   = Store.get('activities')   || [];

    const uid = Store.get('currentUserId');
    if (uid) {
      this.currentUser = this.users.find(u => u.id === uid) || null;
    }

    // Check daily mood
    const today = new Date().toDateString();
    const todayLog = this.moodLogs.find(
      l => l.userId === this.currentUser?.id && new Date(l.date).toDateString() === today
    );
    this.dailyMoodToday = todayLog || null;

    // Purge expired vents (>24h)
    this._purgeExpiredVents();
  },

  save() {
    Store.set('users',       this.users);
    Store.set('vents',       this.vents);
    Store.set('journals',    this.journals);
    Store.set('communities', this.communities);
    Store.set('posts',       this.posts);
    Store.set('follows',     this.follows);
    Store.set('moodLogs',    this.moodLogs);
    Store.set('assessments', this.assessments);
    Store.set('activities',  this.activities);
  },

  _defaultCommunities() {
    return [
      { id: 'c1', name: 'Anxiety Support', icon: '💙', desc: 'A safe place for those dealing with anxiety.', ownerId: 'system', members: [], isPublic: true, createdAt: Date.now() },
      { id: 'c2', name: 'Mindfulness & Meditation', icon: '🧘', desc: 'Share your mindfulness journey and tips.', ownerId: 'system', members: [], isPublic: true, createdAt: Date.now() },
      { id: 'c3', name: 'Daily Wins', icon: '🌱', desc: 'Celebrate small victories every day.', ownerId: 'system', members: [], isPublic: true, createdAt: Date.now() },
      { id: 'c4', name: 'Burnout Recovery', icon: '🔥', desc: 'For those healing from burnout.', ownerId: 'system', members: [], isPublic: true, createdAt: Date.now() },
    ];
  },

  _purgeExpiredVents() {
    const cutoff = Date.now() - 24 * 60 * 60 * 1000;
    const expired = this.vents.filter(v => v.createdAt < cutoff && !v.archived);
    expired.forEach(v => { v.archived = true; });
    this.vents = this.vents.filter(v => v.createdAt >= cutoff || v.archived);
    this.save();
  }
};

// ============================================
// AUTH
// ============================================
const Auth = {
  register({ username, email, password, displayName }) {
    if (AppState.users.find(u => u.email === email)) {
      return { ok: false, msg: 'Email already in use.' };
    }
    if (AppState.users.find(u => u.username === username)) {
      return { ok: false, msg: 'Username already taken.' };
    }
    if (password.length < 6) {
      return { ok: false, msg: 'Password must be at least 6 characters.' };
    }

    const user = {
      id:          'u_' + Date.now(),
      username,
      email,
      displayName: displayName || username,
      password:    btoa(password), // basic obfuscation (not real crypto)
      avatar:      null,
      bio:         '',
      isAnonymous: false,
      createdAt:   Date.now(),
      joinedCommunities: []
    };

    AppState.users.push(user);
    AppState.save();
    return { ok: true, user };
  },

  login(email, password) {
    const user = AppState.users.find(
      u => u.email === email && u.password === btoa(password)
    );
    if (!user) return { ok: false, msg: 'Invalid email or password.' };
    AppState.currentUser = user;
    Store.set('currentUserId', user.id);
    return { ok: true, user };
  },

  logout() {
    AppState.currentUser = null;
    Store.remove('currentUserId');
    Router.navigate('auth');
  },

  updateUser(updates) {
    const idx = AppState.users.findIndex(u => u.id === AppState.currentUser.id);
    if (idx === -1) return;
    AppState.users[idx] = { ...AppState.users[idx], ...updates };
    AppState.currentUser = AppState.users[idx];
    AppState.save();
  }
};

// ============================================
// ROUTER (SPA)
// ============================================
const Router = {
  routes: {},
  current: null,

  register(name, fn) {
    this.routes[name] = fn;
  },

  navigate(name, params = {}) {
    if (!AppState.currentUser && name !== 'auth') {
      name = 'auth';
    }
    const fn = this.routes[name];
    if (!fn) { console.warn('Unknown route:', name); return; }
    this.current = name;
    document.querySelectorAll('.nav-item').forEach(el => {
      el.classList.toggle('active', el.dataset.route === name);
    });
    fn(params);
  }
};

// ============================================
// TOAST
// ============================================
function showToast(msg, type = 'success') {
  const container = document.getElementById('toast-container');
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.textContent = msg;
  container.appendChild(t);
  setTimeout(() => t.remove(), 3200);
}

// ============================================
// HELPERS
// ============================================
function generateId(prefix = 'id') {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function formatDate(ts) {
  return new Date(ts).toLocaleDateString('en-PH', {
    month: 'short', day: 'numeric', year: 'numeric'
  });
}

function timeAgo(ts) {
  const diff = Date.now() - ts;
  const m = Math.floor(diff / 60000);
  if (m < 1)  return 'just now';
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  return `${d}d ago`;
}

function getInitials(name) {
  return name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();
}

function renderAvatar(user, size = '') {
  if (!user) return `<div class="avatar ${size}">?</div>`;
  const displayName = user.isAnonymous ? 'Anonymous' : user.displayName;
  const initials = getInitials(displayName);
  if (user.avatar) {
    return `<div class="avatar ${size}"><img src="${user.avatar}" alt="${displayName}"></div>`;
  }
  return `<div class="avatar ${size}">${initials}</div>`;
}

function getUserById(id) {
  return AppState.users.find(u => u.id === id);
}

function isFollowing(targetId) {
  const myFollows = AppState.follows[AppState.currentUser?.id] || [];
  return myFollows.includes(targetId);
}

function toggleFollow(targetId) {
  const uid = AppState.currentUser.id;
  if (!AppState.follows[uid]) AppState.follows[uid] = [];
  const idx = AppState.follows[uid].indexOf(targetId);
  if (idx === -1) {
    AppState.follows[uid].push(targetId);
    AppState.save();
    return true; // now following
  } else {
    AppState.follows[uid].splice(idx, 1);
    AppState.save();
    return false; // unfollowed
  }
}

function getFollowersOf(uid) {
  return Object.entries(AppState.follows)
    .filter(([, list]) => list.includes(uid))
    .map(([id]) => id);
}

function getFollowingOf(uid) {
  return AppState.follows[uid] || [];
}

// ============================================
// MODAL HELPER
// ============================================
function openModal(id) {
  document.getElementById(id)?.classList.add('active');
}
function closeModal(id) {
  document.getElementById(id)?.classList.remove('active');
}
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('active');
  }
});

// ============================================
// INIT
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  AppState.init();

  if (AppState.currentUser) {
    Router.navigate('dashboard');
  } else {
    Router.navigate('auth');
  }
});
