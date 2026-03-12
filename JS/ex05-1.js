function proceder() {
    let val0 = parseFloat(document.getElementById("num0").value);
    let val1 = parseFloat(document.getElementById("num1").value);

    function mitjana(val0, val1) {
        return (val0 + val1) / 2;
    }

    document.getElementById("output0").innerHTML = mitjana(val0, val1);
}