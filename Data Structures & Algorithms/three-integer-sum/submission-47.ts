class Solution {
    /**
     * Want to return all of the triplets. 
     * 
     * All 3 nums must add up to 0.
     * And each index is distinct. Cannot use the same one twice.
     * 
     * There should not be any duplicate triplets. 
     * 
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums: number[]): number[][] {
        nums.sort((a, b) => a - b);

        const trips: number[][] = [];

        for (let i = 0; i < nums.length; i++) {
            if (nums[i] > 0) break;
            if (i > 0 && nums[i] === nums[i - 1]) continue;

            let left = i + 1;
            let right = nums.length - 1;
            while (left < right) {
                const sum = nums[i] + nums[left] + nums[right];

                if (sum > 0) {
                    right--;
                } else if (sum < 0) {
                    left++;
                } else {
                    trips.push([nums[i], nums[left], nums[right]]);
                    left++;
                    right--;

                    // If the current is the same number then we skip. This ensures that we don't add any duplicate values. 
                    while(left < right && nums[left] === nums[left - 1]) {
                        left++;
                    }
                }
            }
        }

        return trips;
    }
}
