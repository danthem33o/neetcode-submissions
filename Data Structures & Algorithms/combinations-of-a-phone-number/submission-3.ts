// const digitMap = new Map<string, string[]>([
//     ["2", ["a", "b", "c"]],
//     ["3", ["d", "e", "f"]],
//     ["4", ["g", "h", "i"]],
//     ["5", ["j", "k", "l"]],
//     ["6", ["m", "n", "o"]],
//     ["7", ["p", "q", "r", "s"]],
//     ["8", ["t", "u", "v"]],
//     ["9", ["w", "x", "y", "z"]],
// ]);

const digitMap: Record<string, string> = {
    "2": "abc",
    "3": "def",
    "4": "ghi",
    "5": "jkl",
    "6": "mno",
    "7": "pqrs",
    "8": "tuv",
    "9": "wxyz",
};

class Solution {
    /**
     * @param {string} digits
     * @return {string[]}
     */
    letterCombinations(digits: string): string[] {  
        function backtrack(currentString: string, currentIndex: number) {
            if (currentIndex === digits.length) {
                combinations.push(currentString);
                return;
            }

            for (const letter of digitMap[digits[currentIndex]]) {
                backtrack(currentString + letter, currentIndex + 1);
            }
        }

        const combinations: string[] = [];

        if (digits.length > 0) {
            backtrack("", 0);
        }

        return combinations;
    }
}
