class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        // char -> last index
        const lastSeen = new Map()
        // left edge of the window
        let startPointer = 0
        let maximumLength = 0
        for (let endPointer = 0; endPointer < s.length; endPointer++) {
            const currChar = s[endPointer]
            // duplicate counts only if it's inside the current window
            if (lastSeen.has(currChar) && lastSeen.get(currChar) >= startPointer) {
                // move the startPointer forward when encountered a duplicate char
                startPointer = lastSeen.get(currChar) + 1
            }
            // store the char with its index in lastSeen map
            lastSeen.set(currChar, endPointer)
            // update the longest found substring in each iteration
            maximumLength = Math.max(maximumLength, endPointer - startPointer + 1)
        }
        return maximumLength

    }
}
