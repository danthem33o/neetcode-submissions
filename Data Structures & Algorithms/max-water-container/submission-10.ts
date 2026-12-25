class Solution {
    /**
     * Want to find the two highest bars, where the area is based on the shortest bar.
     * 
     * Need to scan through the bars to find the highest bars. We can then determine the best area from there.
     * 
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        let maxArea = 0;

        let left = 0;
        let right = heights.length - 1;

        while (left < right) {
            const leftBar = heights[left];
            const rightBar = heights[right];

            const minBar = Math.min(leftBar, rightBar);
            const distance = right - left;

            const area = minBar * distance;
            maxArea = Math.max(maxArea, area);

            if (leftBar < rightBar) {
                left++;
            } else {
                right--;
            }
        }

        return maxArea;
    }
}
