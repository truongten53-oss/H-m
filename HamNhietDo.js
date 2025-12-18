function doinhietdo() {
    var c = document.getElementById("doC").value;

    if (c === "") {
        document.getElementById("result").innerHTML = "Vui lòng nhập doC";
        return;
    }
var c = parseFloat(c);
    let f = c * 9 / 5 + 32;
    document.getElementById("result").innerHTML = c + "C = " + f.toFixed(2) + "F";

}