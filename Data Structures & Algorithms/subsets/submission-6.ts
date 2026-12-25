class Solution {
    /**
     * 
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsets(nums: number[]): number[][] {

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
