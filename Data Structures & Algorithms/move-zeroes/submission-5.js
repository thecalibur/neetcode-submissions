class Solution {
    /**
     * @param {number[]} nums
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    moveZeroes(nums) {
        let l = 0,
            r = 1;
        
        while (r < nums.length) {
            if (nums[l] !== 0) {
                r++;
                l++;
                continue;
            }
            if (nums[r] !== 0) {
                const temp = nums[l];
                nums[l] = nums[r]
                nums[r] = temp;
                l++;
            }
            r++;
        }
    }
}
