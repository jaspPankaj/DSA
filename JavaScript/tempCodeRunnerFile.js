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