// this programme feels very trickey, here i have used two pointer approach this has to be on reverse, with the length constraints 

let nums1 = [1, 2, 3];
let nums2 = [2, 5, 6];

let m = 3;
let n = 3;

function mergeSort(nums1, m, nums2, n) {
  let p1 = m - 1;
  let p2 = n - 1;

  for (let i = m + n - 1; i >= 0; i--) {
    if (p1 >= 0 && nums1[p1] > nums2[p2]) {
      nums1[i] = nums1[p1];
      p1 = p1 - 1;
    } else if (p2 >= 0) {
      nums1[i] = nums2[p2];
      p2 = p2 - 1;
    }
  }

  console.log(nums1);
}

console.log(mergeSort(nums1, m, nums2, n));
