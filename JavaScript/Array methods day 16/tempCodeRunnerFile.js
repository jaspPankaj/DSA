let prices = [10, 15, 85, 95, 2, 3];

const calculateTotal = (...prices) => {
    let total = 0;

    for (let p of prices) {
        total = total + p;
    }

    return total;
}

console.log(calculateTotal(...prices));