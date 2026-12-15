class Solution {
    /**
     * Standard sliding window approach: recalculates the highest character count
     * in the current window whenever checking/shrinking the window.
     *
     * Time Complexity: O(26 * n) -> O(n), where n is the length of s.
     * Space Complexity: O(1), since at most 26 uppercase English letters are stored.
     *
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        // Tracks how many times each character appears inside the current [leftIndex, rightIndex] window.
        const charFrequencyMap = new Map();

        // Stores the maximum valid substring length found across all iterations.
        let longestValidLength = 0;

        // Left boundary of the sliding window; rightIndex acts as the right boundary.
        let leftIndex = 0;

        // Expand the window one character at a time by advancing rightIndex.
        for (let rightIndex = 0; rightIndex < s.length; rightIndex++) {
            const incomingChar = s[rightIndex];

            // Increment the count of the newly included character (defaulting to 0 if unseen).
            const updatedIncomingCount = (charFrequencyMap.get(incomingChar) || 0) + 1;
            charFrequencyMap.set(incomingChar, updatedIncomingCount);

            // Loop until the current window is valid (replacementsNeeded <= k).
            // Because the condition is `true`, we rely on `break` below to exit this loop.
            while (true) {
                // Inclusive length of the current window from leftIndex to rightIndex.
                const currentWindowLength = rightIndex - leftIndex + 1;

                // Find the highest count among all characters currently in the window.
                // Spreading charFrequencyMap.values() checks up to 26 uppercase letters.
                const highestFreqInWindow = Math.max(0, ...charFrequencyMap.values());

                // To turn all characters in this window into the most frequent character,
                // we must replace every other character in the window.
                const replacementsNeeded = currentWindowLength - highestFreqInWindow;

                // If we have enough replacements (at most k), the current window is valid.
                // `break` exits ONLY this innermost `while (true)` loop and jumps to
                // `const validWindowLength = ...` below—it does NOT exit the outer `for` loop
                // or return from the function.
                if (replacementsNeeded <= k) break;

                // Otherwise, the window needs too many replacements, so shrink it from the left:
                // 1. Decrement the frequency of the character leaving the window at leftIndex.
                const outgoingChar = s[leftIndex];
                charFrequencyMap.set(outgoingChar, charFrequencyMap.get(outgoingChar) - 1);

                // 2. Move leftIndex right to shrink the window, then repeat the `while` check.
                leftIndex++;
            }

            // Reached here either immediately (if already valid) or right after `break`
            // once enough left characters were removed to make the window valid again.
            const validWindowLength = rightIndex - leftIndex + 1;
            longestValidLength = Math.max(longestValidLength, validWindowLength);
        }

        // Return the longest valid window length found after scanning the entire string.
        return longestValidLength;
    }
}