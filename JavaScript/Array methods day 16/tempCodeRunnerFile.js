let prices = [100, 250, 400, 150, 600, 800];
let finalResult = prices.filter(prices => prices > 400).map(prices => prices - 50);
console.log(finalResult);
