class Solution {
    getDistanceBetween(indexA: number, indexB: number): number {
        return Math.abs(indexA - indexB);
    }

    calculateArea(nums: number[], left: number, right: number): number {
        const leftBar = nums[left];
        const rightBar = nums[right];

        return ( 
            Math.min(leftBar, rightBar) * 
            this.getDistanceBetween(left, right));
    }

    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        let left = 0, right = heights.length - 1;
        let maxSum = 0;

        console.log('test');


        while (left < right) {
            // We move left if the left side is the smaller of the two,
            // otherwise we move the right.

            const area = this.calculateArea(heights, left, right);
            // console.log(area);
            maxSum = Math.max(maxSum, area);

            if (heights[left] <= heights[right]) {
                left++;
            } else {
                right--;
            }
        }

        return maxSum;
    }
}
