class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const map = {}
        for(let i = 0; i < nums.length; i++){
            if(nums[i] in map){
                map[nums[i]] += 1
            } else{
                map[nums[i]] = 1
            }
        }
        console.log(Object.values(map), "___")
        for(let value of Object.values(map)){
            if(value > 1){
                return true
            }
        }
        return false
    }
}
