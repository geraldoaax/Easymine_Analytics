export class EventListener {
  events = {}

  constructor() {
    this.events = {}
  }

  dispatchEvent = (eventName, ...args) => {
    if (this.events[eventName]) {
      this.events[eventName].forEach(event => {
        event(...args)
      })
    }
  }
  on = (eventName, handler) => {
    this.events[eventName] = this.events[eventName] || []
    this.events[eventName].push(handler)

    return () => {
      this.off(eventName, handler)
    }
  }
  off = (eventName, handler) => {
    if (this.events[eventName]) {
      this.events[eventName] = this.events[eventName].filter(h => h !== handler)
    }
  }

  destroy = () => {
    this.events = {}
  }
}
