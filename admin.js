document.addEventListener('DOMContentLoaded', () => {
    renderAdminOrders();
});

function getOrders() {
    return JSON.parse(localStorage.getItem('admin_orders')) || [];
}

function saveOrders(orders) {
    localStorage.setItem('admin_orders', JSON.stringify(orders));
}

function renderAdminOrders() {
    const orders = getOrders();
    const container = document.getElementById('orders-list');

    // Update Stats
    document.getElementById('total-orders').textContent = orders.length;
    const revenue = orders.reduce((sum, order) => sum + order.total, 0);
    document.getElementById('total-revenue').textContent = revenue;

    if (orders.length === 0) {
        container.innerHTML = '<p style="text-align:center; padding: 2rem; background: white; border-radius: 8px;">No orders found.</p>';
        return;
    }

    // Sort by newest first
    const sortedOrders = orders.sort((a, b) => b.id - a.id);

    container.innerHTML = sortedOrders.map(order => `
        <div class="order-card" id="order-${order.id}">
            <div class="order-header">
                <div>
                    <h3 class="order-detail-title">Order #${order.id}</h3>
                    <p class="order-customer" style="margin-top: 5px;">Date: ${order.date}</p>
                </div>
                <div>
                    <span class="status-badge ${order.status === 'Pending' ? 'status-pending' : 'status-completed'}">
                        ${order.status}
                    </span>
                </div>
            </div>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 1.5rem;">
                <div>
                    <h4 style="margin-bottom: 0.5rem; color: var(--primary);">Customer Details</h4>
                    <p><strong>Name:</strong> ${order.customer.name}</p>
                    <p><strong>Phone:</strong> ${order.customer.phone}</p>
                    <p><strong>Address:</strong> ${order.customer.address}</p>
                    <p style="margin-top:0.5rem;"><strong style="color:var(--secondary)">Payment Method:</strong> Cash on Delivery (COD)</p>
                </div>
                <div>
                    <h4 style="margin-bottom: 0.5rem; color: var(--primary);">Ordered Items</h4>
                    <ul class="order-items">
                        ${order.items.map(item => `
                            <li>
                                <span>${item.quantity}x ${item.name}</span>
                                <span>Rs ${item.price * item.quantity}</span>
                            </li>
                        `).join('')}
                    </ul>
                    <div class="order-total-price">
                        Total Amount: Rs ${order.total}
                    </div>
                </div>
            </div>
            
            <div class="action-buttons">
                ${order.status === 'Pending' ?
            `<button class="btn btn-accent" onclick="markCompleted(${order.id})">Mark as Completed</button>` :
            `<button class="btn" style="background: var(--text-secondary);" onclick="markPending(${order.id})">Mark as Pending</button>`
        }
                <button class="btn" style="background: #ef4444;" onclick="deleteOrder(${order.id})">Delete Order</button>
            </div>
        </div>
    `).join('');
}

function markCompleted(id) {
    const orders = getOrders();
    const order = orders.find(o => o.id === id);
    if (order) {
        order.status = 'Completed';
        saveOrders(orders);
        renderAdminOrders();
    }
}

function markPending(id) {
    const orders = getOrders();
    const order = orders.find(o => o.id === id);
    if (order) {
        order.status = 'Pending';
        saveOrders(orders);
        renderAdminOrders();
    }
}

function deleteOrder(id) {
    if (confirm("Are you sure you want to delete this order?")) {
        let orders = getOrders();
        orders = orders.filter(o => o.id !== id);
        saveOrders(orders);
        renderAdminOrders();
    }
}

function clearAllOrders() {
    if (confirm("WARNING: This will delete ALL orders permanently. Are you sure?")) {
        localStorage.removeItem('admin_orders');
        renderAdminOrders();
    }
}
