class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    // The alphabet length. Both strings only contain lowercase 'a'..'z'.
    alphabetLength = 26



    // Converts a letter into an index from 0 to 25 so we can use it
    // as a position in a count array: 'a' -> 0, 'b' -> 1, ... 'z' -> 25.
    // We subtract the ASCII value of 'a' so that 'a' maps to 0.
    getCharIdx(char) {
        return char.charCodeAt(0) - 'a'.charCodeAt(0)
    }
    checkInclusion(s1, s2) {
        // if s2 is shorter, a permutation of s1 can't exist in it.
        if (s1.length > s2.length) return false

        const s1count = Array(this.alphabetLength).fill(0)
        const s2count = Array(this.alphabetLength).fill(0)

        // Build s1's counts, and the initial window of s2. 
        // The window is exactly s1.length letters wide,
        //  so one loop up to s1.length covers both strings.
        for (let i = 0; i < s1.length; i++) {
            s1count[this.getCharIdx(s1[i])]++
            s2count[this.getCharIdx(s2[i])]++
        }

        // this matches variable keeps trach of how many characters between 
        // s1count and s2count is the same, this avoids us to run an 
        // extra for loop to check if s1count and s2count match 
        let matches = 0

        // update the matches  for the initial window
        for (let i = 0; i < this.alphabetLength; i++) {
            if (s1count[i] === s2count[i]) matches++
        }

        // initialize window pointers 
        let leftIdx = 0
        // start rightIdx from the end of s1 in s2 becouse we already 
        // did run the initial loop for the first window previously
        for (let rightIdx = s1.length; rightIdx < s2.length; rightIdx++) {
            if (matches === this.alphabetLength) return true

            // 1. new incoming letter enters the window on the right 
            let idx = this.getCharIdx(s2[rightIdx])
            s2count[idx]++ // one more of this letter in the window

            if (s1count[idx] === s2count[idx]) {
                // if equal this letter just becomes a match.
                matches++
            } else if (s1count[idx] + 1 === s2count[idx]) {
                // It was equal before, and now the window has one extra
                // This letter just stopped being a match.
                // (If it were already off by 2 or more, it was already
                // a mismatch and still is, so we do nothing
                matches--
            }

            //    2. the left letter leaves the window on the left
            // We remove one letter for every letter we add, so the window
            // always stays exactly s1.length wide.
            idx = this.getCharIdx(s2[leftIdx])
            s2count[idx]-- // one fewer of this letter in the window

            if (s1count[idx] === s2count[idx]) {
                // This letter just became a match.
                matches++
            } else if (s1count[idx] - 1 === s2count[idx]) {
                // It was equal before, and now the window has one less
                // This letter just stopped being a match.
                matches--
            }
            // Move the left edge forward so the window slides right by one.
            leftIdx++
        }

        // at the end if the matches equal to alphabet length
        // then s1 permutation exists in s2
        return matches === this.alphabetLength
    }
}
