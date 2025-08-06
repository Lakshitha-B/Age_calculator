const dobInput = document.getElementById("Date"); // 'Date' is the id of input
const button = document.querySelector("button");
const text=document.querySelector("span");
button.addEventListener("click", () => {
 const dob=new Date(dobInput.value);
 const curr=new Date();
 const age=CalculateAge(dob,curr);
 text.innerHTML=age;
});
function CalculateAge(dob,curr){
const BirthYear=dob.getFullYear();
 const BirthMonth=dob.getMonth();
 const curYear=curr.getFullYear();
 const curMonth=curr.getMonth();
 let currAge=curYear-BirthYear;
 if(curMonth<BirthMonth){
    currAge--;
 }
 return currAge;
}