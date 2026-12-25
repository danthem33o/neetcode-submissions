class Solution {
    // isAlphanumeric(char: string): boolean {
    //     return (
    //         (char >= 'a' && char <= 'z') ||
    //         (char >= 'A' && char <= 'Z') ||
    //         (char >= '0' && char <= '9')
    //     );
    // }

    isAlphanumeric(char: string): boolean {
        const code = char.charCodeAt(0);

        return (
            // 0 - 9
            (code >= 48 && code <= 57) ||
            // A-Z
            (code >= 65 && code <= 90) ||
            // a-z
            (code >= 97 && code <= 122)
        );

        // return (
        //     (char >= 'a' && char <= 'z') ||
        //     (char >= 'A' && char <= 'Z') ||
        //     (char >= '0' && char <= '9')
        // );
    }   

    /**
     * Palindrome ia string that reads the same forward and backward. 
     * 
     * @param {string} s
     * @return {boolean}
     * 
     * Was it a car? or a cat I saw?"
     */
    isPalindrome(s: string): boolean {
        // let newStr = '';
        // for (let c of s) {
        //     if (this.isAlphanumeric(c)) {
        //         newStr += c.toLowerCase();
        //     }
        // }
        // return newStr === newStr.split('').reverse().join('');

        let left = 0;
        let right = s.length - 1;

        // O(n)

        // let track = new Array(s.length).fill(0);

        while (left < right) {
            let leftLetter = s[left];
            let rightLetter = s[right];

            // "W?as ??it a car or?? a cat I ?saw?"
            // bob????????
            // b?ob????????
            // left

            // ?????????????
            // 
            // while(nonAlpha(leftLetter)) {
            //     if (left >= s.length - 1) return true;

            //     left++;
            //     leftLetter = s[left];
            // }

            // // right
            // while(nonAlpha(rightLetter)) {
            //     if (right <= 0) return true;

            //     right--;
            //     rightLetter = s[right]; 
            // }

            leftLetter = leftLetter.toLowerCase();
            rightLetter = rightLetter.toLowerCase();

            // if (leftLetter !== rightLetter) return false;

            // left++;
            // right--;

            
            if (!this.isAlphanumeric(leftLetter)) {
                left++;
            } else if (!this.isAlphanumeric(rightLetter)) {
                right--;
            } else {
                if (leftLetter !== rightLetter) return false;

                left++;
                right--;
            }

           

            // Was it a car? or a cat I saw?"
            // rightLetter = ?
            // leftLetter = w
            // left++;
            // right--;
        }

        return true;
    }
}
