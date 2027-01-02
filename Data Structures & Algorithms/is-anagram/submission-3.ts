class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        // early check - if they're different lengths, then we know that 
        // they cannot be the same.
        if (s.length !== t.length) return false;

        // list of letters, and their counts
        const letterMap = new Map<string, number>();

        for (const letter of s) {
            if (letterMap[letter]) {
                letterMap[letter]++;
            } else {
                letterMap[letter] = 1;
            }
        }

        console.log(letterMap);
        
        for (const letter of t) {
            if (!letterMap[letter]) {
                return false;
            }

            letterMap[letter]--;
            if (letterMap[letter] == 0) {
                delete letterMap[letter];
            }
        }

        return letterMap.size === 0;
    }
}
