async function prosesLogin() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const res = await fetch("http://localhost:3000/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (!data.success) {
            alert("Login gagal!");
            return;
        }

        // simpan user
        localStorage.setItem("user", JSON.stringify(data.user));

        // 🔥 redirect berdasarkan role
        if (data.user.role === "admin") {
            window.location.href = "/pages/admin/dashboard.html";
        } else {
            window.location.href = "/index.html";
        }

    } catch (err) {
        console.error(err);
        alert("Server error!");
    }
}