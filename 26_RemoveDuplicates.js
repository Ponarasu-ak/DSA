// You are given an integer array nums sorted in non-decreasing order. Let k be the number of distinct elements in nums.

// Your task is to:

// Modify nums in-place so that its first k elements contain each distinct value exactly once, in sorted order.
// Return k.
// Only the first k elements of nums are checked. The remaining elements can have any value, and you do not need to change the length of the array.

// Input: nums = [1,1,2]
// Output: 2, nums = [1,2,_]
// Explanation: Your function should return k = 2, with the first two elements of nums being 1 and 2 respectively.
// It does not matter what you leave beyond the returned k (hence they are underscores).

let input = [0, 0, 4, 1, 1, 2];
function removeDuplicates(arr) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] != arr[count]) {
      count = count + 1;

      arr[count] = arr[i];
    }
  }
  return count + 1;
}

console.log(removeDuplicates(input));
