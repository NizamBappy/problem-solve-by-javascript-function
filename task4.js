// Write a function to find the longest word in a given string.

// sample-input: I am learning Programming to become a programmer

// sample-output: Programming 

function longestString(sentence){
    // console.log(string);
    let longest = '';
    const string = sentence.split(' ')
    // console.log(str);
    for(let word of string){
        if(word.length > longest.length){
            longest = word;
        }
    }
    return longest;
}
const sentence = 'I am learning Programming to become a programmer';
const result = longestString(sentence);
console.log(result);