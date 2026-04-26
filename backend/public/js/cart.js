function tambahKeKeranjang(id, nama, harga) {

    const qtyInput = document.getElementById(`qty-${id}`);
    const qty = parseInt(qtyInput.value);

    if (!qty || qty < 1) {
        alert("Jumlah tidak valid!");
        return;
    }

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({ id, nama, harga, qty });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(`${qty} ${nama} masuk keranjang!`);
}