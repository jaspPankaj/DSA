console.log("Start");

setTimeout(() => {
    console.log("Timer");
}, 1000);

Promise.resolve().then(() => {
    console.log("Promise 1");
});

Promise.resolve().then(() => {
    console.log("Promise 2");
});

console.log("End");