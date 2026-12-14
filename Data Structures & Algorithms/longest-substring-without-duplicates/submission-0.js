class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        const lastSeen = new Map() // char -> last index
        let start = 0              // left edge of the window
        let lengthOfLongestSubstringLength = 0

        for (let i = 0; i < s.length; i++) {
            const currChar = s[i]

            // duplicate counts only if it's inside the current window
            if (lastSeen.has(currChar) && lastSeen.get(currChar) >= start) {
                start = lastSeen.get(currChar) + 1
            }

            lastSeen.set(currChar, i)
            lengthOfLongestSubstringLength = Math.max(lengthOfLongestSubstringLength, i - start + 1)
        }

        return lengthOfLongestSubstringLength
    }
}