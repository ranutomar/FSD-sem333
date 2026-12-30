// Part 2: Simulate DOM-like event handling in Node.js using events
const EventEmitter = require('events');

class Button extends EventEmitter {
  constructor(label) {
    super();
    this.label = label;
  }

  click() {
    this.emit('click', { target: this.label, time: new Date().toISOString() });
  }

  hover() {
    this.emit('mouseover', { target: this.label });
  }
}

const submitBtn = new Button('Submit');

submitBtn.on('click', (event) => {
  console.log(`Button "${event.target}" was clicked at ${event.time}`);
});

submitBtn.on('mouseover', (event) => {
  console.log(`Mouse hovered over "${event.target}"`);
});

submitBtn.hover();
submitBtn.click();
