// Write a function to convert temperature from Celsius to Fahrenheit.

function convertTemperature(temp){
    // console.log(temp)
    const fahrenheit = (temp * 9/5) + 32;
    return fahrenheit;
}

const result = convertTemperature(30)
// console.log(result);


// Write a function to convert temperature from Fahrenheit to Celsius. 
// (20°F − 32) × 5/9

function toCelsius(temp){
    // console.log(temp);
    const celsius =  (temp - 32) * 5/9;
    return celsius.toFixed(2);
}
const celsius = toCelsius(40);
console.log(celsius);