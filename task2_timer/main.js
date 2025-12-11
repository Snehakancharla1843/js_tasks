import { countdown } from "./countdown.js";

countdown(5)
  .then(msg => console.log(msg))
  .catch(err => console.error("Error:", err));
