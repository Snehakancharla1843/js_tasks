const EventEmitter = require("./eventEmitter");

const emitter = new EventEmitter();

function onTaskAdded(task) {
  console.log("New task:", task);
}

emitter.on("taskAdded", onTaskAdded);

emitter.emit("taskAdded", { id: 101, title: "Study CAPM" });

emitter.emit("taskAdded", { id: 102, title: "Revise JavaScript" });

emitter.off("taskAdded", onTaskAdded);

emitter.emit("taskAdded", { id: 103, title: "This will not be logged" });
