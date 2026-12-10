class Solution {
    delimeter = '&'
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let encoded = ''
        for (const str of strs) {
            const length = str.length
            encoded += `${length}${this.delimeter}${str}`
        }
        return encoded
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
            const decoded = []    
        for (let i = 0; i < str.length; i++) {
            let j = i
            while (str[j] !== this.delimeter) j++
          const length = Number(str.slice(i, j))
          i = j + length
          const string = str.slice(j+1, i+1)
          decoded.push(string)
        }
        return decoded
    }
}
