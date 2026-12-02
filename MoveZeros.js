let nums = [0, 1, 0, 3, 12];

// approach one (two loop)

function moveZeros(nums) {
  let p1 = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > 0) {
      nums[p1] = nums[i];
      p1 = p1 + 1;
    }
  }

  for (let j = p1; j < nums.length; j++) {
    nums[j] = 0;
  }
}

console.log(moveZeros(nums));


// approach two (swap)

var moveZeroes = function (nums) {
    let p1 = 0

    for (let i = 0; i < nums.length; i++) {

        if (nums[i] !== 0) {
            let temp = nums[p1];
            nums[p1] = nums[i];
            nums[i] = temp;
            p1 = p1 + 1
        }

    }

};


// this feel easy with this two approaches 
