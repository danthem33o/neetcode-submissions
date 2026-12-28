class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum(nums: number[], target: number): number[][] {
        const result: number[][] = [];
        const path: number[] = [];

        function explore(start: number, remaining: number): void {
            if (remaining === 0) {
                result.push([...path]);          // save a COPY
                return;
            }

            for (let i = start; i < nums.length; i++) {
                if (nums[i] > remaining) continue;   // too big to use

                path.push(nums[i]);                  // choose
                explore(i, remaining - nums[i]);     // go deeper
                path.pop();                          // undo
            }
        }

        explore(0, target);
        return result;
    }
}
