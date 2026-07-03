// ================================
// JAVASCRIPT SISDEMIK
// Event Handling + localStorage
// ================================

// Mengambil data dari localStorage
function getData() {
    const data = localStorage.getItem("sila_data");
    return data ? JSON.parse(data) : [];
}

// Menyimpan data ke localStorage
function saveData(data) {
    localStorage.setItem("sila_data", JSON.stringify(data));
}

// ================================
// FORM
// ================================

function initForm() {

    const form = document.getElementById("formPengajuan");

    if (!form) return;

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const nama = document.getElementById("nama").value.trim();
        const nim = document.getElementById("nim").value.trim();
        const prodi = document.getElementById("prodi").value;
        const layanan = document.getElementById("layanan").value;
        const tanggal = document.getElementById("tanggal").value;
        const keterangan = document.getElementById("keterangan").value.trim();

        const error = document.getElementById("formError");
        error.textContent = "";

        if (!nama || !nim || !prodi || !layanan || !tanggal) {
            error.textContent = "Semua field wajib diisi.";
            return;
        }

        if (nim.length !== 9 || isNaN(nim)) {
            error.textContent = "NIM harus terdiri dari 9 digit angka.";
            return;
        }

        const data = getData();

        data.push({
            nama: nama,
            nim: nim,
            prodi: prodi,
            layanan: layanan,
            tanggal: tanggal,
            keterangan: keterangan
        });

        saveData(data);

        alert("Pengajuan berhasil disimpan.");

        form.reset();

        window.location.href = "riwayat.html";

    });

}

//BAGIAN RIWAYAT
// ===================================================================================

function initRiwayat() {

    const tbody = document.getElementById("tableBody");

    if (!tbody) return;

    const data = getData();

    let isi = "";

    for (let i = 0; i < data.length; i++) {

        isi += `
        <tr>
            <td>${i + 1}</td>
            <td>${data[i].nama}</td>
            <td>${data[i].nim}</td>
            <td>${data[i].layanan}</td>
            <td>${data[i].tanggal}</td>
        </tr>
        `;
    }

    tbody.innerHTML = isi;

}


// INIT
// ================================================================================================

document.addEventListener("DOMContentLoaded", function () {

    if (document.getElementById("formPengajuan")) {
        initForm();
    }

    if (document.getElementById("tableBody")) {
        initRiwayat();
    }

});