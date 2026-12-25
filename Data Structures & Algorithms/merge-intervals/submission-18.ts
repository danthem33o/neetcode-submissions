class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number[][]}
     */
    merge(intervals: number[][]): number[][] {
        intervals.sort((a, b) => a[0] - b[0]);

        // We use two pointers to write the array in place.
        // The write pointer is used to look behind, while i looks ahead.
        let write = 0;
        for (let i = 1; i < intervals.length; i++) {
            // If the current interval's start is at or before the write's end, then
            // we have overlap and we need to merge the two values.
            if (intervals[i][0] <= intervals[write][1]) {
                intervals[write][1] = Math.max(intervals[write][1], intervals[i][1]);
            } 
            // If we have no overlap then we can push write forward with i.
            else {
                write++;
                intervals[write] = intervals[i];
            }
        }

        // This deletes any of the left-overs that have remained after moving the array around
        // in-place.
        intervals.length = write + 1;
        return intervals;
    }
}
