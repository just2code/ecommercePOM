
function anagram()
{
    //create a zero filled array with 26 size 
    const zerofilled = Array(26).fill(0)
    //count the frequency of each letter in string and update the zero filled array
    let input = "Jemaimah"
    //create a array add the count into another array
    len = input.length
    let arr = Array(len).fill(0)
    console.log(arr+" "+" arr[1] = "+arr[1])
    
    for(let i=0;i<len;i++)
    {        
        for(let j=i+1;j<len;j++)
        {
            let count=0;
            if(len[i]==len[j])
            {
                count++
            }
            arr[i]=count
        }
        
    }
    console.log(arr)
   
    
}
anagram()