class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers: number[], target: number): number[] {
        let left = 0;
        let right = numbers.length - 1;

        // for (let i = 0; i < numbers.length; i++) {
        //     for (let j = i + 1; j < numbers.length; j++) {
        //         const sum = numbers[i] + numbers[j];

        //         if (sum === target) {
        //             return [i + 1, j + 1];
        //         }

        //         // sum check
        //     }
        // }

        while (left < right) {
            const sum = numbers[left] + numbers[right];

            if (sum === target) {
                return [left + 1, right + 1];
            }

            if (sum > target) {
                right--;
            } else {
                left++;
            }
        }
    }
}
