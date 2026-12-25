class Solution {
    /**
     * return indeces i & j where those two values sum the target,
     * and i != j. Every input has 1 pair. 
     * 
     * Return the smallest index first.
     * 
     * nums = [3,4,5,6], target = 7
     * o = [0,1]
     * 
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        // [3,4,5,6]
        // Store the differences and their indexes.
        // const map = new Map<number, number>();
        const map = new Map<number, number>();

        // Each iteration, check if the difference we need is in the 
        // map. If it is, we know that we can return those two indeces. 
        for (let i = 0; i < nums.length; i++) {
            const difference = target - nums[i];
            // console.log('difference: ', difference);
            if (map.has(difference)) {
                const stored = map.get(difference);
                return [stored, i];
            } else {
                // map.set(difference, i);
                map.set(nums[i], i);
            }
        }

        return [];
    }
}
