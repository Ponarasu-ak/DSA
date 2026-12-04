// Given a binary array nums, return the maximum number of consecutive 1's in the array.

// Example 1:

// Input: nums = [1,1,0,1,1,1]
// Output: 3
// Explanation: The first two digits or the last three digits are consecutive 1s. The maximum number of consecutive 1s is 3.

let nums = [1, 1, 0, 1, 1, 1];

function findMaxConsecutiveOnes(nums) {
  let count = 0;
  let p1 = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === 1) {
      p1++;
    } else {
      if (p1 > count) {
        count = p1;
      }
      p1 = 0;
    }
  }
  return count > p1 ? count : p1;
}

console.log(findMaxConsecutiveOnes(nums));

// and in else condition it will comes only if zeros come but if we check with else if we cannot do the pointer as 0 so wee need to do it carfully

// in this programme return is important because if the array last element is not 0 at that time the the value is bigger than the previous for this reason we need to compare this..
