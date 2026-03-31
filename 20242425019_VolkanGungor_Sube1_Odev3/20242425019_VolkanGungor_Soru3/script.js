let a = 0, b = 1;
let sayac = 0;

while (sayac < 20) {
    document.write(a + "<br>");

    let temp = a + b;
    a = b;
    b = temp;

    sayac++;
}