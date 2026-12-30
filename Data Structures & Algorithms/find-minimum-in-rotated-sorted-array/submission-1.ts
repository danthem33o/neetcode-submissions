class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums: number[]): number {
        let left = 0;
        let right = nums.length - 1;

        // Problems:
        // array isn't fully sorted, due to n
        // target is not given, it's based on current lowest

        // [3,4,5,6,1,2]
        // 3 > 2 ? start from right, else left => shift left to middle
        // [1,2,3,4,5,6]
        // 1 > 6 ? => shift right to middle
        while (left < right) {
            const middle = Math.floor((left + right) / 2);
            // if target is smaller than the middle value, shift right to middle
            // otherwise it would be shift left tomiddle
            
            if (nums[middle] > nums[right]) {
                left = middle + 1;
            } else {
                right = middle;
            }
        }

        return nums[left];
    }
}
