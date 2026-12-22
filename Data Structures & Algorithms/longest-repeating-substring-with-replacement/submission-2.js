class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        let longestValidSubstringLength = 0;
        const charFreqMap = new Map()
        let mostFrequentChar = 0
        let windowStart = 0
        // windowEnd will be the loop index because we are trying to expand our window
        // for longer longestValidSubstringLength value
        for (let windowEnd = 0; windowEnd < s.length; windowEnd++) {
            const incomingChar = s[windowEnd]
            const newIncomingCharFreq = (charFreqMap.get(incomingChar) || 0) + 1
            charFreqMap.set(incomingChar, newIncomingCharFreq)
            mostFrequentChar = Math.max(mostFrequentChar, newIncomingCharFreq)
            // subtracting mostFrequentChar from the current window length gives us the length of the other infrequent
            // characters in the current window that we would need to replace to get new highest value 
            // for longestValidSubstringLength 
            while (windowEnd - windowStart + 1 - mostFrequentChar > k) {
                // if we need to replace more characters than k then we move the window forward
                // First remove s[windowStart] from the active window by decrementing its count
                // because the freqMap should only have the character frequencies of the current window
                const outgoingChar = s[windowStart]
                charFreqMap.set(outgoingChar, charFreqMap.get(outgoingChar) - 1);
                //  then move the windowStart forward
                windowStart++
            }
            const currentWindowLength = windowEnd - windowStart + 1
            // pick a new higher value for longestValidSubstringLength
            longestValidSubstringLength = Math.max(longestValidSubstringLength, currentWindowLength);
        }
        return longestValidSubstringLength
    }
}