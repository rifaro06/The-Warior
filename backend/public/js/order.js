const user = JSON.parse(localStorage.getItem("user"));

fetch(`http://localhost:3000/api/orders/${user.id}`)
.then(res => res.json())
.then(data => {

    let html = "";

    data.forEach(o => {
        html += `
        <div class="card">
            <p>ID Order: ${o.id}</p>
            <p>Total: Rp ${Number(o.total).toLocaleString('id-ID')}</p>
            <p>Status: ${o.status}</p>
        </div>`;
    });

    document.getElementById("orders").innerHTML = html;
});