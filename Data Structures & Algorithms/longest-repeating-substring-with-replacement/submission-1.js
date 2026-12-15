class Solution {
    /**
     * Clever sliding window approach: tracks the peak character frequency seen so far
     * in O(1) time without scanning the frequency map or decrementing maxFrequencySeen
     * when shrinking the window from the left.
     *
     * Time Complexity: O(n), where n is the length of s.
     * Space Complexity: O(1), since at most 26 uppercase English letters are stored.
     *
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        // Tracks how many times each character appears inside the active window.
        const charFrequencyMap = new Map();

        // Tracks the longest valid substring length found so far.
        let longestValidLength = 0;

        // Tracks the highest frequency of any single character observed so far.
        // We only increase this when a character count rises, and we never decrease it
        // when moving leftIndex—a lower peak cannot beat an already-recorded max length.
        let maxFrequencySeen = 0;

        // Left boundary of the sliding window; rightIndex advances as the right boundary.
        let leftIndex = 0;

        for (let rightIndex = 0; rightIndex < s.length; rightIndex++) {
            const incomingChar = s[rightIndex];

            // Increment the count for the newly added character at rightIndex.
            const updatedIncomingCount = (charFrequencyMap.get(incomingChar) || 0) + 1;
            charFrequencyMap.set(incomingChar, updatedIncomingCount);

            // Update the peak frequency in O(1) time if this character now has the highest count.
            maxFrequencySeen = Math.max(maxFrequencySeen, updatedIncomingCount);

            // Calculate how many characters in the current window would need replacement
            // if we matched the peak frequency. If that exceeds k, shrink from the left.
            while ((rightIndex - leftIndex + 1) - maxFrequencySeen > k) {
                const outgoingChar = s[leftIndex];

                // Remove s[leftIndex] from the active window by decrementing its count.
                charFrequencyMap.set(outgoingChar, charFrequencyMap.get(outgoingChar) - 1);

                // Shift the left boundary right to shrink the window.
                leftIndex++;
            }

            // Once the window is within k replacements, record its length if it is a new best.
            const currentWindowLength = rightIndex - leftIndex + 1;
            longestValidLength = Math.max(longestValidLength, currentWindowLength);
        }

        return longestValidLength;
    }
}