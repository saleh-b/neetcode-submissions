class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
          let result = true;
        if (s.length !== t.length) return false;
        const countMap = {};
        for (const char of s) {
            if (countMap[char]){
                countMap[char]++
            } else {
                countMap[char] = 1
            }
        }
        for (const char of t) {
            // if this char from t is not present in s 
            // or the char count in the chaarMap already reached 0
            // then it is not a valid isAnagram
            if (!countMap[char]) {
                result = false
                break
            } else {
                countMap[char]--
            }
        }
        return result
        
    }
}
