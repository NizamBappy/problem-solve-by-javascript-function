
// inches to feet

function incheToFeet(inch){
    const inchis = inch;
    const toFeet = inchis / 12;
    const feet = parseInt(toFeet);
    // console.log(feet);
    const toInch = inchis % 12;
    const inche = toInch;
    const result = feet + ' ' + 'Feet'+ ' '+ inche + ' ' + 'inches';
    return result;
}
const result = incheToFeet(40)
// console.log(result);


// mile to kilometer

function mileToKilometer(miles){
    const toKilo = 1.60934 * miles;
    const kilometer = parseInt(toKilo);
    const toMeter = Math.round((toKilo - kilometer) * 1000);
    const meter = toMeter;
    const result = kilometer + 'kilometer' + meter + 'meter';
    return result;
}

const kilometer = mileToKilometer(67);
// console.log(kilometer)