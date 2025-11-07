function multiply(num1, num2, num3) {
    if (num1 === num2 && num1 === num3 && num2 === num3) {
        console.log(" Error: Numbers must not be the same")
    }
    else{
        return num1 * num2 * num3;
    
    }
}
console.log("The Sum: " + multiply("7", "8", "13"));

const convertToSeconds = function(minutes) {
    return minutes * 60;
}

function fahrenheitToCelsius(fahrenheit) {
    return (fahrenheit - 32) * 5 / 9;
}
console.log("Celsius: " + fahrenheitToCelsius(64));

function reverseString(str){
    return str.split(" ").reverse( ).join(" ");
}
console.log("Reverse: " + reverseString("Onkie"));


function countVowels(sentence) {
    const vowels = sentence.match(/[aeiouAEIOU]/g);
    return vowels ? vowels.length : 0;
}

function isPrime(num) {
    if (num <= 1){
        return false;
    }
    if (num === 2) {
        return true;
    }
    if (num % 2 === 0)
        return false;
    for (let i = 3; i <= Math.sqrt(num); i += 2) {
        if (num % i === 0) return false;
    }
    
    return true;
    
}
console.log("Prime: " + isPrime(5));
console.log("Prime: " + isPrime(10));
console.log("Prime: " + isPrime(13));
console.log("Prime: " + isPrime(20));