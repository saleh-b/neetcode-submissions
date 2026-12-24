class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const map = {}
        for (let i = 0; i < strs.length; i++) {
            // create an initial array with 26 places for each char in the alphabet
            const buckets = new Array(26).fill(0)
            const currStr = strs[i]
            for (const char of currStr) {
                const charIdx = char.charCodeAt(0) - 'a'.charCodeAt(0)
                // record the how many times a character is appearing 
                buckets[charIdx]++
            }
            const key = buckets.join('-')
            if (map[key]) {
                map[key].push(currStr)
            } else {
                map[key] = [currStr]
            }
        }
        return Object.values(map)
    }
}
