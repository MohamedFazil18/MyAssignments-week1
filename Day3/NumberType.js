function CheckNumber(num) {
    if (num > 0) {
        return "Positive";
    } else if (num < 0) {
        return "Negative";
    } else {
        return "Neutral";
    }

}
const value = 5;
const result = CheckNumber(value);
console.log(result);

