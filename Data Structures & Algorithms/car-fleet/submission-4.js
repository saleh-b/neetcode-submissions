class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
        const pair = position.map((p, i) => [p, speed[i]]);
        const stack = []
        // Reverse sorted order by position (p)
        for (const [p, s] of pair.sort((a, b) => b[0] - a[0])) {
            const reachingTime = (target - p) / s
            stack.push(reachingTime)
            // check if the previous car is reaching the target before the car ahead
            const carAheadTime = stack[stack.length -2]
            const carBehindTime = stack[stack.length -1]
            if (stack.length >= 2 && carBehindTime <= carAheadTime) {
                stack.pop()
            }

        }
        return stack.length

    }
}
