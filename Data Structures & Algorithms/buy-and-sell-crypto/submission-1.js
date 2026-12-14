class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let bestProfit =0
        let cheapestPrice = prices[0]
        for (let i = 0; i < prices.length; i++) {
            const currentPrice = prices[i]
            cheapestPrice = Math.min(cheapestPrice, currentPrice)
            const currentProfit = currentPrice - cheapestPrice
            bestProfit = Math.max(currentProfit, bestProfit)
        }
        return bestProfit
    }
}
