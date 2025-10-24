import { Alert } from "react-native";

export const verifyMinimumAge = (birthDate: Date, minAge =18) : boolean=>
    
    {


const today = new Date();
let age = today.getFullYear()-birthDate.getFullYear();
const monthDiff = today.getMonth()-birthDate.getMonth();

if (monthDiff < 0 || (monthDiff===0 && today.getDate()<birthDate.getDate()))
{
    age--;

}

if (age<minAge)
{
Alert.alert(

    'Age Restriction',
    'You must be 18 years or older to create an account'
);

return false;

}

return true;
 };

 export const normalizeBirthDate = (date:Date):Date =>
 {
if(date.getMonth()===1 && date.getDate()===29)
{ const isLeapYear = (year:number)=>
( year%4===0 && year % 100 !==0) || year%400===0;

if(!isLeapYear(date.getFullYear()))
{

    return new Date(date.getFullYear(),1,28);
}

}
return date;

 };