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
                    while(left < right && nums[left] === nums[left - 1]) {
                        left++;
                    }
                }

                // if (sum === 0) {
                // // if (sum === 0 && !tracked.has(key)) {
                //     // tracked.add(key);
                //     trips.push([nums[i], nums[left], nums[right]]);

                //     left++;
                //     right--;

                //     while (left < right && nums[left] === nums[left - 1]) {
                //         left++;
                //     }
                // } else {
                //     if (sum > 0) {
                //         right--;
                //     } else {
                //         left++;
                //     }
                // }
            }
        }

        return trips;

        // for (let i = 0; i < (nums.length - 1) - accountForTwoPointers; i++) {
        // for (let i = 0; i < (nums.length - 2); i++) {
        //     let left = i + 1;
        //     let right = nums.length - 1;
        //     console.log(`=========================\nNew Loop\n=========================`);

        //     console.log(`i: ${i}, left: ${left}, right: ${right}`);

        //     console.log(' === starting two pointer ===');
        //     while (left < right) {
        //         const sum = nums[i] + nums[left] + nums[right];
        //         const key = `${nums[i]},${nums[left]},${nums[right]}`;

        //         console.log(`sum: ${sum}, left: ${nums[left]}, right: ${nums[right]}, key: ${key}`);

        //         if (sum === 0 && !tracked.has(key)) {
        //             console.log('test');

        //             tracked.add(key);
        //             trips.push([nums[i], nums[left], nums[right]]);

        //             break; // problem - how to move left/right?
        //             // We shouldn't move from -2 yet. This has more combinations.
        //         } else {
        //             if (sum > 0) {
        //                 right--;
        //             } else {
        //                 left++;
        //             }
        //         }
        //     }
        // }

        // return trips;
    }
}
