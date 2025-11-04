// Завдання 1

function delayedPromise(value, delay) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(value);
    }, delay);
  });
}

const promises = [
  delayedPromise("Promise 1", 2000),
  delayedPromise("Promise 2", 1000),
  delayedPromise("Promise 3", 3000),
  delayedPromise("Promise 4", 1500),
  delayedPromise("Promise 5", 2500),
];

Promise.all(promises)
  .then((results) => {
    console.log("result of all promise:", results);
  })
  .catch((error) => {
    console.error("Error:", error);
  });




  
// Завдання 2

function randomDelay(value) {
  const delay = Math.floor(Math.random() * 4000) + 1000;
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(value);
    }, delay);
  });
}

const racePromises = [
  randomDelay("Promise A"),
  randomDelay("Promise B"),
  randomDelay("Promise C"),
  randomDelay("Promise D"),
  randomDelay("Promise E"),
];

Promise.race(racePromises)
  .then((fastest) => {
    console.log("Fastest ptomise:", fastest);
  })
  .catch((error) => {
    console.error("Error:", error);
  });
