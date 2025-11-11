let layar = document.getElementById("layar");


function tambah(nilai) {
    layar.value += nilai;
}


function hitung() {
    try {
    layar.value = eval(layar.value);
    } catch {
    layar.value = "Salah";
    }
}

function hapus() {
    layar.value = "";
}
