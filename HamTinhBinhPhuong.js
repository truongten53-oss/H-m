function BP (number) {
    TBP = number * number;
    return TBP;
}
function caculate () {
    var input = document.getElementById("input").value;
    var result = BP(input);
    document.getElementById("result").innerHTML = result;
}