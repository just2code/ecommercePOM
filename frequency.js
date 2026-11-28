function frequency(input)
{
    for(let i=0;i<input.length;i++)
{
    let count =1;
    for(let j=i+1;j<input.length;j++)
    {
        if(input[i]===input[j])
        {
            count++
        }
    }
    console.log(input[i]+" count is "+count)
}
}

frequency("jemaimah")
