const birianiKhor = ['rahim', 'karim', 'kamal', 'jamal','karim','rahim'];

function uniqueArr(array){
    // console.log(array)
    let newArray = [];
    for(const items of array){
        // console.log(items);
        if(newArray.includes(items) === false){
            newArray.push(items);
        }
    }
    return newArray;
}
const result = uniqueArr(birianiKhor)
console.log(result);