class MemoryEngine {
  constructor() {
    this.sessions = new Map();
  }

  getState(user_id) {
    if (!this.sessions.has(user_id)) {
      this.sessions.set(user_id, {
        user_id,
        history: [],
        preferences: {},
        cart_ref: null,
        current_intent: null
      });
    }
    return this.sessions.get(user_id);
  }

  addMessage(user_id, role, content) {
    const state = this.getState(user_id);
    state.history.push({ role, content, timestamp: new Date().toISOString() });
  }

  setIntent(user_id, intent) {
    const state = this.getState(user_id);
    state.current_intent = intent;
  }

  setPreference(user_id, key, value) {
    const state = this.getState(user_id);
    state.preferences[key] = value;
  }

  clearSession(user_id) {
    this.sessions.delete(user_id);
  }

  getHistory(user_id, limit = 10) {
    const state = this.getState(user_id);
    return state.history.slice(-limit);
  }
}

module.exports = MemoryEngine;
