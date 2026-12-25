class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const map = new Set<number>();
        // brute force
        for (const num of nums) {
            if (map.has(num)) return true;

            map.add(num);
        }

        return false;
        // for (let i = 0; i < nums.length; i++) {
        //     for(let t = i + 1; t < nums.length; t++) {
                
        //     }
        // }
    }
}
