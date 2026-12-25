class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {
        const rows = matrix.length;
        const cols = matrix[0].length;

        let left = 0;
        let right = rows * cols - 1;

        while (left <= right) {
            const middle = Math.floor((left  + right) / 2);
            const value = matrix[Math.floor(middle/cols)][middle % cols];

            if (value === target) return true;

            if (target > value) {
                left = middle + 1;
            } else {
                right = middle - 1;
            }
        }

        return false;
    }
}
