// Part 1: Custom EventEmitter that triggers "greet" and "exit"
const EventEmitter = require('events');

const myEmitter = new EventEmitter();

myEmitter.on('greet', (name) => {
  console.log(`Hello, ${name}! Welcome to Node.js.`);
});

myEmitter.on('exit', () => {
  console.log('Goodbye! Exiting custom emitter.');
});

myEmitter.emit('greet', 'Ranu');
myEmitter.emit('exit');
