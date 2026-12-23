class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        let longestValidSubstringLength = 0
        const freqMap = new Map()
        let mostFreqChar = 0
        let leftIdx = 0
        for (let rightIdx = 0; rightIdx < s.length; rightIdx++) {
            const incomingChar = s[rightIdx]
            const incomingCharFreq = (freqMap.get(incomingChar) || 0) + 1
            mostFreqChar = Math.max(mostFreqChar, incomingCharFreq)
            freqMap.set(incomingChar, incomingCharFreq)

            while ((rightIdx - leftIdx + 1) - mostFreqChar > k) {
                const outgoingChar = s[leftIdx]
                freqMap.set(outgoingChar, freqMap.get(outgoingChar) - 1)
                leftIdx++
            }
            const newWindowLength = rightIdx - leftIdx + 1
            longestValidSubstringLength = Math.max(newWindowLength, longestValidSubstringLength)
        }
        return longestValidSubstringLength
    }
}
