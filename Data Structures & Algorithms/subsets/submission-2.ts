class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsets(nums: number[]): number[][] {
        // search through all of the single digit nums, to get the 
        // first level.

        // Then iterate through the rest until we go through the remainder and get
        // all unique combos.

        function backtrack(currentSubArray: number[], currentIndex: number) {
            if (currentIndex === nums.length) {
                return;
            }

            const subArray = [...currentSubArray, nums[currentIndex]];
            subsets.push(subArray);

            for (let i = currentIndex + 1; i < nums.length; i++) {
                backtrack(subArray, i);
            }
        }

        const subsets: number[][] = [[]];

        for (let i = 0; i < nums.length; i++) {
            backtrack([], i);
        }

        return subsets;
    }
}
