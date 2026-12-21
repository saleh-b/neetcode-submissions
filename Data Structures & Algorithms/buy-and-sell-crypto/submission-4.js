class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let bestProfit = 0
        let bestPrice = prices[0]
        for (let i = 0; i < prices.length; i++) {
            const currentPrice = prices[i]
            bestPrice = Math.min(currentPrice, bestPrice)
            const currentProfit = currentPrice - bestPrice 
            bestProfit = Math.max(currentProfit, bestProfit)
        }
        return bestProfit

    }
}
