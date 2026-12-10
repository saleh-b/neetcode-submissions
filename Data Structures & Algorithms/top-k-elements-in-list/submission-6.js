class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const result = []
        const map = new Map()
        const buckets = new Array(nums.length)
        for (const num of nums) {
            if(map.has(num)){
                map.set(num, map.get(num) + 1)
            } else {
                map.set(num, 1)
            }
        }
        for (const [num, freq] of map) {
            if (!buckets[freq]) buckets[freq] = []
            buckets[freq].push(num)
        }
        for (let i = buckets.length - 1; i >= 0; i--) {
            if (!buckets[i]) continue 
            const bucket = buckets[i]
            for (const num of bucket){
                result.push(num);
                if (result.length === k) return result;
            }
            

        }
    }
}
