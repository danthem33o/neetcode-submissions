class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {
        // let leftArea = 0, rightArea;
        let left = 0, right = height.length - 1;
        let highestLeft = height[left], highestRight = height[right];
        let area = 0;


        while (left < right) {
            if (highestLeft <= highestRight) {
                left++;
                highestLeft = Math.max(highestLeft, height[left]);
                area += highestLeft - height[left];
            } else {
                right--;
                highestRight = Math.max(highestRight, height[right]);
                area += highestRight - height[right];
            }
        }

        return area;
    }
}
