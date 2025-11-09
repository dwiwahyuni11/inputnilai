// logic.js
import { db } from "./firebase-config.js";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

document.addEventListener("DOMContentLoaded", async () => {
  // ======================================================
  // 1️⃣ FITUR INPUT NILAI (index.html)
  // ======================================================
  const form = document.getElementById("formNilai");
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const nama = document.getElementById("nama").value.trim();
      const nim = document.getElementById("nim").value.trim();
      const matkul = document.getElementById("matkul").value;
      const nilai = parseFloat(document.getElementById("nilai").value);

      if (!nama || !nim || !matkul || isNaN(nilai)) {
        alert("Mohon isi semua data dengan benar!");
        return;
      }

      try {
        await addDoc(collection(db, "nilaiMahasiswa"), {
          nama,
          nim,
          matkul,
          nilai,
          tanggalInput: new Date()
        });
        alert("✅ Data berhasil disimpan!");
        form.reset();
      } catch (error) {
        console.error("❌ Gagal menyimpan data:", error);
        alert("Terjadi kesalahan saat menyimpan data.");
      }
    });
  }

  // ======================================================
  // 2️⃣ FITUR LIHAT / EDIT / HAPUS (lihatdata.html)
  // ======================================================
  const tabelNilai = document.getElementById("tabelNilai");
  if (tabelNilai) {
    const tbody = tabelNilai.querySelector("tbody");

    async function muatData() {
      tbody.innerHTML = ""; // kosongkan tabel
      const snapshot = await getDocs(collection(db, "nilaiMahasiswa"));

      if (snapshot.empty) {
        tbody.innerHTML =
          `<tr><td colspan="6" style="text-align:center;">Belum ada data mahasiswa</td></tr>`;
        return;
      }

      let no = 1;
      snapshot.forEach((d) => {
        const data = d.data();
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${no++}</td>
          <td>${data.nama}</td>
          <td>${data.nim}</td>
          <td>${data.matkul}</td>
          <td>${data.nilai}</td>
          <td>
            <button class="edit" data-id="${d.id}">✏️ Edit</button>
            <button class="hapus" data-id="${d.id}">🗑️ Hapus</button>
          </td>
        `;
        tbody.appendChild(row);
      });

      // Tombol hapus
      document.querySelectorAll(".hapus").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.dataset.id;
          if (confirm("Yakin ingin menghapus data ini?")) {
            await deleteDoc(doc(db, "nilaiMahasiswa", id));
            alert("🗑️ Data berhasil dihapus!");
            muatData(); // refresh tabel
          }
        });
      });

      // Tombol edit
      document.querySelectorAll(".edit").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.dataset.id;
          const baris = btn.closest("tr");
          const nama = prompt("Ubah Nama:", baris.children[1].innerText);
          const nim = prompt("Ubah NIM:", baris.children[2].innerText);
          const matkul = prompt("Ubah Mata Kuliah:", baris.children[3].innerText);
          const nilai = parseFloat(prompt("Ubah Nilai:", baris.children[4].innerText));

          if (nama && nim && matkul && !isNaN(nilai)) {
            await updateDoc(doc(db, "nilaiMahasiswa", id), {
              nama,
              nim,
              matkul,
              nilai
            });
            alert("✏️ Data berhasil diperbarui!");
            muatData();
          } else {
            alert("❌ Perubahan dibatalkan atau data tidak valid!");
          }
        });
      });
    }

    muatData(); // pertama kali halaman dibuka
  }
});
