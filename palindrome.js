//We are just checking scoping
/*
var input = "Jamaica"
console.log("Before redeclare: "+input)
input = "Murica"
console.log("After redeclare: "+input)
input = "Turukiye"
console.log("After reassign: "+input)
let strInput = "Konica"
console.log("Before reassign: "+strInput)
strInput = "Kodak"
console.log("After reassign: "+strInput)
const value = "Nissan"
console.log("We can neither redeclare nor reassign me so i am: "+value)
*/
//How do we do Palindrome
//create two pointers front and back and assign the
//  first element to front and last element to back of the string
var inputString = "turtut"
//create a loop
let sizeOfString = inputString.length
let flag=true;
for(let i=0;i<sizeOfString/2;i++)
{
    let front= inputString[i]
    let back = inputString[sizeOfString-1-i]
    if(front!==back)
        {
            flag=false
            console.log("Not a palindrome")
            break
                       
        } 
}
if(flag===true)
{
    console.log("Palindrome")
}
