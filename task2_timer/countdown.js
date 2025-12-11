function countdown(seconds) {
  return new Promise((resolve, reject) => {
    if (typeof seconds !== "number" || seconds < 0) {
      reject("Invalid input");
      return;
    }

    function tick(t) {
      console.log(t);

      if (t === 0) {
        resolve("Countdown finished");
      } else {
        setTimeout(() => tick(t - 1), 1000);
      }
    }

    tick(seconds);
  });
}

export { countdown };
