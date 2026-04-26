async function loadDashboard() {
    try {
        const res = await fetch('http://localhost:3000/api/dashboard/stats');
        const data = await res.json();

        if (!data.success) return;

        document.getElementById('totalProducts').innerText = data.totalProducts || 0;
        document.getElementById('newOrders').innerText = data.totalOrders || 0;

        document.getElementById('totalRevenue').innerText =
            `Rp ${Number(data.totalRevenue || 0).toLocaleString('id-ID')}`;

        const tableBody = document.getElementById('recentOrdersBody');
        tableBody.innerHTML = '';

        data.recentOrders?.forEach(order => {
            tableBody.innerHTML += `
                <tr>
                    <td>#ORD-${order.id}</td>
                    <td>${order.customer_nama || order.customer_name}</td>
                    <td>Rp ${Number(order.total).toLocaleString('id-ID')}</td>
                    <td>${order.status}</td>
                </tr>`;
        });

    } catch (err) {
        console.error("Dashboard error:", err);
    }
}

document.addEventListener('DOMContentLoaded', loadDashboard);