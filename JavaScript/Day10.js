// Coding exercises
// 1. Create two number variables and perform addition, subtraction, multiplication, and division.
// 2. Find the remainder when 25 is divided by 4.
// 3. Check whether 47 is even or odd using %.
// 4. Convert "250" and "350" into numbers and calculate their sum.
// 5. Convert "89.75" using parseInt() and parseFloat().
// 6. Find the largest number among 45, 89, 23, 100, 67 using Math.max().
// 7. Find the square root of 144.
// 8. Round 56.78 using Math.round(), Math.floor(), and Math.ceil().
// 9. Generate a random integer between 1 and 50.
// 10. Create a price calculator with price ₹799, quantity 2, and discount 15%. Display the final amount with two decimal places.

const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for(let i = 0; i < nums.lenght; i++){
    console.log(i);
  if(nums[i] % 2 === 0){
    console.log(nums[i]);
    if(nums[i] == 7){
      break;
    }
  }
}