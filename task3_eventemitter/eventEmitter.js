class EventEmitter {
  constructor() {
    this.events = {};
  }

  on(eventName, callback) {
    if (!this.events[eventName]) {
      this.events[eventName] = [];
    }
    this.events[eventName].push(callback);
  }

  emit(eventName, data) {
    const listeners = this.events[eventName];
    if (!listeners || listeners.length === 0) {
      return;
    }
    for (const listener of listeners) {
      listener(data);
    }
  }

  off(eventName, callback) {
    const listeners = this.events[eventName];
    if (!listeners) {
      return;
    }
    this.events[eventName] = listeners.filter((listener) => listener !== callback);
  }
}

module.exports = EventEmitter;
