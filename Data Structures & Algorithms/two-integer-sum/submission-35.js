class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        // map
        // if two are there adjacent then fine otherwise
        // we keep missing in map the index
        const missing = {}
        for(let i = 0; i < nums.length; i++){
            const dot = target - nums[i]
            if(dot in missing){
                return [missing[dot], i]
            }
            missing[nums[i]] = i
        }
    }
}
