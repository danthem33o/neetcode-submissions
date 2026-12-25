class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number[][]}
     */
    merge(intervals: number[][]): number[][] {
        // We need to sort the intervals first. Without sorting, we can't get the correct start
        // or end of the intervals to merge as we loop through.
        const sortedIntervals = intervals.sort((a, b) => a[0] - b[0]);

        // Send right forward search the intervals, while left keeps track of the current interval
        // that may need merging. If the interval cannot be merged, then it sends left forward with
        // right. 
        const mergedIntervals: number[][] = [];
        for (const interval of sortedIntervals) {
            const isFirst = mergedIntervals.length === 0;

            if (isFirst) {
                mergedIntervals.push(interval);
                continue;
            }

            // console.log(interval);
            // console.log(interval[0]);
            // console.log(intervals[mergedIntervals.length - 1]);
            // console.log(intervals[mergedIntervals.length - 1][1]);

            // If it's the first interval or if there's no overlap, then we can push straight
            // to the merged intervals. An interval is not considered to have an overlap if
            // the first of the current interval is great than the end of the last interval.

            // [[1,3],[2,2],[2,2],[2,3],[3,3],[4,6],[5,7]]
            // [[1,3],[4,6],[5,7]]
            if ((interval[0] > mergedIntervals[mergedIntervals.length - 1][1])
            ) {
                mergedIntervals.push(interval);
            } else {
                console.log('pushing ', interval)

                mergedIntervals[mergedIntervals.length - 1][1] = 
                    Math.max(interval[1], mergedIntervals[mergedIntervals.length - 1][1]);
            }
        } 

        return mergedIntervals;
        // const mergedIntervals: number[][] = [];
        // let left = 0, right = 0;
        // while(right < intervals.length - 1) {
        //     const [leftStart, leftEnd] = intervals[left];
        //     const [rightStart, endStart] = intervals[right];

        //     // If the left side of the next is at or below the current right side, then it means
        //     // we must merge. I.e.:
        //     //.   [.  ]
        //     //      [     ] // The left side of this is at or before the previous interval.
        //     //              [. ] // this is not, so it is not merged.
        //     if (rightStart <= leftEnd) {
        //         // Problem: this will not have the correct start - we need to update self.
        //         // mergedIntervals.push([leftStart, endStart]);
        //         intervals[left] = [leftStart, endStart]
        //         right++;
        //     } else {

        //     }
        // }
    }
}
