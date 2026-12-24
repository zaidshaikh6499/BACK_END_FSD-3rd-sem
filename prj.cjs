//
const EventEmitter = require('events');
const event = new EventEmitter();
event.on('exit', () => {
    console.log('Program is exiting');
});
event.emit('exit');
class MyEmitter extends EventEmitter {}
const myEmitter = new MyEmitter();
myEmitter.on("click", () => {
    console.log("Click event triggered");
});
myEmitter.on("click", () => {
    console.log("Click event triggered");
});
myEmitter.emit("click");
myEmitter.emit("mouseover");