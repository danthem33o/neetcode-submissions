class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number}
     */
    // [[1,2],[2,4],[1,4]]
    eraseOverlapIntervals(n: number[][]): number {
        // We sort the intervals first, this allows us to iterate
        // over the list in order.

        // [[1,2],[2,4],[1,4]]
        n.sort((a, b) => a[1] - b[1]);
        console.log(n);

        let invalidToRemoveCount = 0;
        let lastKnownGoodSequenceIndex = 0;

        for (let i = 0; i < n.length; i++) {
            // We know the first needs to be valid, so we skip it for 
            // for now.
            if (i === 0) {
                // console.log('Skipping first');
                lastKnownGoodSequenceIndex = i;
                continue;
            }

            // [2, 3]
            const lastKnownGoodSequence = n[lastKnownGoodSequenceIndex];
            // console.log('lastKnownGoodSequence: ', lastKnownGoodSequence);

            // 2, 5
            const currentSequence = n[i];
            // console.log('currentSequence: ', currentSequence);


            // We have overlap if the current sequence’s start comes
            // before the last known good sequence’s end
            // 3 < 4
            if (currentSequence[0] < lastKnownGoodSequence[1]) {

                invalidToRemoveCount++
                // console.log('invalid, count: ', invalidToRemoveCount);
            } else {

                lastKnownGoodSequenceIndex = i;
                // console.log('Valid, moving: ', lastKnownGoodSequenceIndex);
            }
        }

        return invalidToRemoveCount;
    }
}
