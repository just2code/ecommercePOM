//reverse the string
var strLine = "dramatic"
//split into Array
let strArr = strLine.split("")
//store the values read into another variable
let reverseArr=""
//then form a loop where we read from the end of the array
for(let i=strArr.length-1;i>=0;i--)
{
    reverseArr=reverseArr+strArr[i]
}
console.log(reverseArr)