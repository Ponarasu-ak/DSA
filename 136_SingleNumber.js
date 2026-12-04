//Given a non-empty array of integers nums, every element appears twice except for one. Find that single one.

// You must implement a solution with a linear runtime complexity and use only constant extra space.

function singleNumber(nums) {
  let xor = 0;
  for (let i = 0; i < nums.length; i++) {
    xor = xor ^ nums[i];
  }
  return xor;
}

// This is an interesting solution using XOR. XOR is an Exclusive OR operator, which uses bitwise operations like 8, 4, 2, 1 in binary to find the unique integer in the array.

let nums = [1, 2, 3, 1, 2];

function singelNumber(nums) {
  let hash = {};

  for (let i = 0; i < nums.length; i++) {
    if (!hash[nums[i]]) hash[nums[i]] = 1;
    else {
      hash[nums[i]] = hash[nums[i]] + 1;
    }
  }

  for (let i = 0; i < nums.length; i++) {
    if (hash[nums[i]] == 1) {
      return nums[i];
    }
  }
}

console.log(singelNumber(nums));

