// Write a function to count the number of vowels in a string.

function countVowel(string){
    // console.log(str)
     let count = 0;
    for(str of string){
        // console.log(str);
        if('aeiouAEIOU'.includes(str)){
            count++;
        }
    }
    return count;
}
const word = 'Programming'
const result = countVowel(word);
console.log(result);