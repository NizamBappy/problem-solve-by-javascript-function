
const numbers =[ 10, 11, 12, 13, 14 ,15, 16, 17];

function oddAverage(numbers){
    // console.log(numbers);
    const oddArray = [];
    for(const number of numbers){
        // console.log(number);
        if( number % 2 === 1){
            oddArray.push(number)    
        }
        // console.log(oddArray);
    }
    let sum = 0;
    for(const odd of oddArray){
        // console.log(odd);
        sum = sum + odd;   
    }
    // return 'The total of odd numbers :'+' '+ sum;
    let average = sum / oddArray.length;
    return 'The Average of odd number is:' + ' ' + average;
    // return oddArray;
}

const average = oddAverage(numbers)
console.log(average);