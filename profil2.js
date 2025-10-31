
function nama() {
    document.write( 'Nama : Lutfan Izzat Muyassar. <br> ' );
}
nama();

function panggilan(panggilan) {
    return panggilan;
}
document.write(`Panggilan : ` + panggilan('Upan.<br> '));

function umur(umur) {
    return umur;     
}
document.write(`Umur : ${umur(15)} tahun.<br> `);

function sekolah(sekolah) {
    document.write(`Sekolah : ` + sekolah);
}
sekolah('SMK TI BAZMA. <br>');

function hobi(hobi) {
    return hobi;
}
document.write(`Hobi : ` + hobi('Mempelajari hal-hal baru tentang teknologi. <br>'));

function citaCita(cita) {
    document.write(`Cita-cita : ` + cita);
}
citaCita('Menjadi seorang pengembang perangkat lunak yang sukses dunia akhirat. <br>');

function motivasi() {
    return 'Motivasi saya bersekolah di SMK TI BAZMA adalah untuk meraih masa depan yang cerah dan membahagiakan kedua orang tua saya.';
}
document.write(`Motivasi : ${motivasi()} <br>`);

function doa(doa) {
    document.write(`Doa : Semoga semua mimpi dan cita-cita saya tercapai,` + doa);
}
doa(' Aamiin Ya Rabbal Alamin.');

