// You are given an array of numbers. Count how many times the a number is repeated in the array.

// sample-input: numbers = [5,6,11,12,98, 5]

// find: 5

// output: 2


// sample-input:

// numbers = [5,6,11,12,98, 5]

// find: 25

// output: 0

function countItems(numbers, num){
    // console.log(numbers);
    let count = 0;
    for(let number of numbers){
        // console.log(number);
        if(num === number){
            count++;
        }
    }
    return count;
}

const  numbers = [5,6,11,12,98, 5];
let num = 25;
const result = countItems(numbers, num);
console.log("The count number is:", result);
