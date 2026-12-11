// 1. Create a Promise that resolves with "Welcome to ARDHA" after 2 seconds. Display it using .then().

let welcomeText = new Promise(function (resolve, reject) {
  setTimeout(function () {
    resolve("Welcome to ARDHA");
  }, 2000);
});

welcomeText.then(function (message) {
  console.log(message);
});

// 2. Create an async function that waits for a Promise returning ₹499 and prints the price.

const productPrice = async () => {
  let price = await new Promise((resolve) => {
    resolve("499");
  });
  console.log("Product Price : " + price);
};
productPrice();

// 3. Create a Promise that rejects with "Payment declined" and handle it using try...catch and async/await.

const makePayment = async () => {
  try {
    const payment = await new Promise((reject) => {
      reject("Payment declined");
    });

    console.log(payment);

  } catch (error) {
    console.log(error);
  }
};
makePayment();
