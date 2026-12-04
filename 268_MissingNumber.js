let nums = [3, 0, 1];

function MissingNumber(nums) {
  console.log(nums.length);
  let totalSum = 0;
  let MissingNumberArr = 0;

  for (let i = 0; i <= nums.length; i++) {
    totalSum = totalSum + i;
  }

  for (let j = 0; j < nums.length; j++) {
    MissingNumberArr = MissingNumberArr + nums[j];
  }

  return totalSum - MissingNumberArr;
}

console.log(MissingNumber(nums));

// Here, I have used a two-loop approach, which is O(n). First, I will find the total sum of the array. Then, in the second loop, I will calculate the sum of the nums array. Now, I have two values. When I subtract the second loop's sum from the total sum, I will get the missing number.

// another approach : n*n+1/2

function missingNumber(nums) {
  let numsLength = nums.length;
  let totalSum = (numsLength * (numsLength + 1)) / 2;
  let missingNumber = 0;

  for (let i = 0; i < numsLength; i++) {
    console.log(nums[i]);
    missingNumber = missingNumber + nums[i];
  }

  return totalSum - missingNumber;
}
console.log(missingNumber(nums));
