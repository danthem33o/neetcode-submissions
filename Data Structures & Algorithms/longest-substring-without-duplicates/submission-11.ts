class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        let longestSubstring = 0;
        // const set = new Set<string>();
        const set = new Map<string, number>();

        // O(n)
        //  x x x [             ]
        /// a b c s d e f g p q s a f
        //        x
        let left = 0;
        for (let right = 0; right < s.length; right++) {
            const char = s[right];
            // while(set.has(char)) {
            //     set.delete(s[left]);
            //     left++;
            // }

            if (set.has(char)) {
                left = Math.max(set.get(char) + 1, left);
            }

            set.set(char, right);

            longestSubstring = Math.max(longestSubstring, (right - left) + 1);
        }

        return longestSubstring;
    }
}
