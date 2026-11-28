//Two sum with unsorted array using hashmap
function unsortedTwoSum(num,target)
{
    //create a blank hashmap
    let seen  = new Map()
    //iterate the array using a for loop
    for(let i=0;i<num.length;i++)
    {
        let complement = target-num[i]
        if(seen.has(complement))
        {
            return([seen.get(complement),i])
        }
        seen.set(num[i],i)
    }
    return[]
}




//Two sum with sorted array and return the array index with 1 index based rather than 0 index based
function addSortedTwoNum(nums,target)
{
    const last = nums.length-1
    let left=0
    let right = last
   while(left<right)
    {
        if(nums[left]+nums[right]===target)
        {
            return [left+1,right+1]
        }
        else if(nums[left]+nums[right]>target)
        {
            right--
        }else if(nums[left]+nums[right]<target)
        {
            left++
        }        
    }
    return []
}

console.log(addSortedTwoNum([2,3,5,6,7],13))
console.log(unsortedTwoSum([2,5,6,3,7],13))