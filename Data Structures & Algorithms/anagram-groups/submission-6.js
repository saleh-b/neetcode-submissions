class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const map = {}
        for (const str of strs) {
            const buckets = new Array(26).fill(0)
            for (const char of str) {
                const charIdx = char.charCodeAt(0) - 'a'.charCodeAt(0)
                buckets[charIdx]++
            }
            const strKey = buckets.join('-')
            if (map[strKey]) {
                map[strKey].push(str)
            } else {
                map[strKey] = [str]
            }
        }
        return Object.values(map)
    }
}
