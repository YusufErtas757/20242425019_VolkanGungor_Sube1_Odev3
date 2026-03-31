let urunSayisi = Number(prompt("Kaç ürün gireceksiniz?"));

let sepetToplam = 0;

for (let i = 1; i <= urunSayisi; i++) {

    let ad = prompt(i + ". ürün adı:");
    let fiyat = Number(prompt("Fiyat:"));
    let adet = Number(prompt("Adet:"));

    if (fiyat < 0 || adet < 1) {
        document.write("Hatalı giriş yaptınız<br>");
        continue;
    }

    let toplam = fiyat * adet;
    sepetToplam += toplam;

    document.write(
        "Fiyatı " + fiyat + " TL olan " + ad + "’dan " + adet + " adet alındı.<br>" +
        "Toplam: " + toplam + " TL<br><br>"
    );
}

document.write("Sepet toplamı: " + sepetToplam + " TL<br>");

if (sepetToplam >= 1000) {
    sepetToplam *= 0.9;
} else if (sepetToplam >= 500) {
    sepetToplam *= 0.95;
}

document.write("İndirimli toplam: " + sepetToplam + " TL");