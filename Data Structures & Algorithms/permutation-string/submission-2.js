class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    // O(26n) solution
    checkInclusion(s1, s2) {
        // Edge case: a window of s1.length letters can't fit inside a
        // shorter s2, so a permutation of s1 can't exist in it.
        if (s1.length > s2.length) return false

        // Both strings only contain lowercase 'a'..'z', so 26 slots is
        // enough to count every possible letter.
        const ALPHABET_SIZE = 26
        const aCode = 'a'.charCodeAt(0)

        // s1count[i] = how many times letter i appears in s1 (never changes).
        // s2count[i] = how many times letter i appears in the CURRENT
        //              window of s2 (changes on every slide).
        // Letter -> index: 'a' -> 0, 'b' -> 1, ..., 'z' -> 25.
        const s1count = Array(ALPHABET_SIZE).fill(0)
        const s2count = Array(ALPHABET_SIZE).fill(0)

        // Build s1's counts, and at the same time the counts for the
        // FIRST window of s2. The window is exactly s1.length letters
        // wide, so one loop up to s1.length covers both strings.
        for (let i = 0; i < s1.length; i++) {
            s1count[s1.charCodeAt(i) - aCode]++
            s2count[s2.charCodeAt(i) - aCode]++
        }

        // Compares the two count arrays slot by slot.
        // Returns true only if all 26 letters have equal counts, which
        // means the current window has the same letters as s1, just
        // possibly in a different order. This is the "26" in 26 * n.
        const countsAreEqual = () => {
            for (let i = 0; i < ALPHABET_SIZE; i++) {
                if (s1count[i] !== s2count[i]) return false
            }
            return true
        }

        // Check the first window before sliding anywhere.
        if (countsAreEqual()) return true

        // Slide the window one step at a time.
        // rightIdx = the NEW letter entering the window on the right.
        // leftIdx  = the OLDEST letter leaving the window on the left.
        // The window before this step covers leftIdx..rightIdx-1, so the
        // first rightIdx is s1.length (right after the first window).
        let leftIdx = 0
        for (let rightIdx = s1.length; rightIdx < s2.length; rightIdx++) {
            // A new letter enters the window on the right.
            s2count[s2.charCodeAt(rightIdx) - aCode]++

            // The oldest letter leaves on the left, so the window
            // stays exactly s1.length wide.
            s2count[s2.charCodeAt(leftIdx) - aCode]--
            leftIdx++

            // The window changed, so compare the counts again.
            // If they're equal, we found a permutation of s1 in s2.
            if (countsAreEqual()) return true
        }

        // Every window of length s1.length was checked and none matched.
        return false
    }
}