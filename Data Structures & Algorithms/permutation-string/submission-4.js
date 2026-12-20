class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    // O(n) Solution
    // The alphabet size. Both strings only contain lowercase 'a'..'z'.
    alpCharCount = 26

    // Converts a letter into an index from 0 to 25 so we can use it
    // as a position in a count array: 'a' -> 0, 'b' -> 1, ... 'z' -> 25.
    // We subtract the ASCII value of 'a' so that 'a' maps to 0.
    getCharIdx(char) {
        return char.charCodeAt(0) - 'a'.charCodeAt(0)
    }

    checkInclusion(s1, s2) {
        // Edge case: a window of s1.length letters can't fit inside a
        // shorter s2, so a permutation of s1 can't exist in it.
        if (s1.length > s2.length) return false

        // s1count[i] = how many times letter i appears in s1.
        //              This never changes after the first loop.
        // s2count[i] = how many times letter i appears in the CURRENT
        //              window of s2. This changes every time we slide.
        const s1count = Array(this.alpCharCount).fill(0)
        const s2count = Array(this.alpCharCount).fill(0)

        // Build s1's counts, and at the same time the counts for the
        // FIRST window of s2. The window is exactly s1.length letters
        // wide, so one loop up to s1.length covers both strings.
        for (let i = 0; i < s1.length; i++) {
            s1count[this.getCharIdx(s1[i])]++
            s2count[this.getCharIdx(s2[i])]++
        }

        // `matches` = how many of the 26 letters have the SAME count in
        // s1count and s2count. This is the shortcut that lets us avoid
        // comparing both arrays (26 comparisons) on every slide.
        // Letters that appear in neither string (0 vs 0) also count as
        // matches, which is why the winning number is 26, not s1.length.
        // We do this full 26-letter comparison only once, here.
        let matches = 0
        for (let i = 0; i < this.alpCharCount; i++) {
            if (s1count[i] === s2count[i]) matches++
        }

        // leftIdx = the left edge of the window.
        // rightIdx = the NEW letter about to enter the window on the right.
        // We start rightIdx at s1.length because indexes 0..s1.length-1
        // are the first window, which we already counted above.
        let leftIdx = 0
        for (let rightIdx = s1.length; rightIdx < s2.length; rightIdx++) {
            // All 26 letters have equal counts, so the current window is
            // a permutation of s1. Stop immediately and return true.
            // This check is at the top of the loop so it covers every
            // window except the very last one (handled after the loop).
            if (matches === this.alpCharCount) return true

            // ---- STEP 1: a new letter enters the window on the right ----
            let idx = this.getCharIdx(s2[rightIdx])
            s2count[idx]++ // one more of this letter in the window

            if (s1count[idx] === s2count[idx]) {
                // It was off by one before, and now it's equal.
                // This letter just became a match.
                matches++
            } else if (s1count[idx] + 1 === s2count[idx]) {
                // It was equal before, and now the window has one too
                // many. This letter just stopped being a match.
                // (If it were already off by 2 or more, it was already
                // a mismatch and still is, so we do nothing.)
                matches--
            }

            // ---- STEP 2: the oldest letter leaves the window on the left ----
            // We remove one letter for every letter we add, so the window
            // always stays exactly s1.length wide.
            idx = this.getCharIdx(s2[leftIdx])
            s2count[idx]-- // one fewer of this letter in the window

            if (s1count[idx] === s2count[idx]) {
                // It was off by one before, and now it's equal.
                // This letter just became a match.
                matches++
            } else if (s1count[idx] - 1 === s2count[idx]) {
                // It was equal before, and now the window has one too
                // few. This letter just stopped being a match.
                matches--
            }

            // Move the left edge forward so the window slides right by one.
            leftIdx++
        }

        // The loop checks `matches` BEFORE each slide, so the final window
        // (created by the last slide) hasn't been checked yet. Check it
        // here. This also covers the case where s1.length === s2.length
        // and the loop never runs: only the first window exists, and it
        // was already counted above.
        return matches === this.alpCharCount
    }
}