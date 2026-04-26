async function loadProducts() {
    try {
        const res = await fetch("http://localhost:3000/api/products");
        const result = await res.json();

        console.log("API RESULT:", result);

        const data = result.data || []; // 🔥 FIX PENTING

        const table = document.getElementById("productTableBody");
        table.innerHTML = "";

        if (data.length === 0) {
            table.innerHTML = `
                <tr>
                    <td colspan="4" class="text-center">Tidak ada data</td>
                </tr>`;
            return;
        }

        data.forEach(p => {
            table.innerHTML += `
                <tr>
                    <td><strong>${p.nama}</strong></td>
                    <td>Rp ${Number(p.harga).toLocaleString()}</td>
                    <td>${p.deskripsi || '-'}</td>
                    <td>
                        <button class="btn btn-danger btn-sm" onclick="hapusProduk(${p.id})">
                            Hapus
                        </button>
                    </td>
                </tr>
            `;
        });

    } catch (err) {
        console.log(err);
        alert("Gagal load data produk");
    }
}