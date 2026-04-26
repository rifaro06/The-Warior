async function checkout() {

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const total = cart.reduce((a, b) => a + b.harga * b.qty, 0);

    const user = JSON.parse(localStorage.getItem("user"));

    try {
        await fetch("http://localhost:3000/api/checkout", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                user_id: user?.id,
                items: cart,
                total
            })
        });

        localStorage.removeItem("cart");
        alert("Checkout berhasil!");

    } catch (err) {
        console.error(err);
        alert("Checkout gagal");
    }
}