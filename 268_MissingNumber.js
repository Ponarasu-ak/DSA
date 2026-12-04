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
