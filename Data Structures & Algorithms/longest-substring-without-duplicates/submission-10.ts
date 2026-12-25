class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        // z x y zxyz
        //     [           ]
        // e a c d b f g X a b c e

        let longestSubstring = 0;
        // let longestSubstring = "";
        const set = new Set<string>();
        // const set = [];

        // O(n2)

        // r = 6
        // l = 0
        let left = 0;
        for (let right = 0; right < s.length; right++) {
            // If you hit the same character, then we move the left to right
            // hashset
            // console.log('r: ')
            const char = s[right];
            // inner while?
            while(set.has(char)) {
                set.delete(s[left]);
                left++;
            }

            set.add(char);

            longestSubstring = Math.max(longestSubstring, (right - left) + 1);
        }

        return longestSubstring;
    }
}
