
// simple logic to find learyear


// function leapYear(year){
//     if(year % 4 === 0){
//         return year + ' ' + 'This is a LeapYear';
//     }
//     return year + ' ' +'This is not  a LepYear';
// }
// const result = leapYear(2021)
// console.log(result);

function leapYear (year){
    // console.log(year)
    if(year % 100 !== 0 && year % 4 === 0){
        return 'The year is Leap Year'
    }
    else if(year % 400 === 0){
        return 'The Year is LeapYear'
    }
    else{
        return 'The is not Leap Year'
    }
}
 const result = leapYear(2000);
 console.log(result);