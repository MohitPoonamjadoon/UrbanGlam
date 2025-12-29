// Orders Management - Accordion Style
var orders = JSON.parse(localStorage.getItem("orders")) || [];
var selectedOrder = null;

// Render all orders as accordion
function renderOrders() {
  var container = document.getElementById("orders-list");
  if (!container) return;
  
  if (!orders || orders.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 40px; color: var(--primary-text-black);">
        <i class="fa-solid fa-cart-shopping" style="font-size: 48px; opacity: 0.5; margin-bottom: 15px;"></i>
        <h5>No Orders Yet</h5>
        <p style="opacity: 0.7;">Start shopping to see your orders here</p>
        <button onclick="window.location.href='../../ProductPage/BathProducts.html'" style="padding: 10px 20px; background: #e80071; color: white; border: none; border-radius: 5px; cursor: pointer; margin-top: 10px;">Shop Now</button>
      </div>
    `;
    return;
  }
  
  container.innerHTML = orders.map((order, index) => {
    let orderId = order.id ? order.id.replace(/^NYKAA-/, 'UG-') : `Order ${index + 1}`;
    let status = order.status || 'PLACED';
    let date = order.createdAt ? new Date(order.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : 'N/A';
    let statusColor = status === 'CANCELLED' ? '#ff6b6b' : '#4CAF50';
    let itemCount = order.items ? order.items.length : 0;
    let total = order.totals?.youPay || 'N/A';
    
    let itemsHtml = order.items ? order.items.map(item => `
      <div style="display: flex; align-items: center; gap: 10px; padding: 8px 0; border-bottom: 1px solid rgba(255,255,255,0.1);">
        <img src="${item.image}" style="width: 40px; height: 40px; object-fit: cover; border-radius: 4px;">
        <div style="flex: 1;">
          <p style="margin: 0; font-size: 12px; color: var(--primary-text-black);">${item.name}</p>
          <p style="margin: 0; font-size: 11px; opacity: 0.7;">Qty: ${item.qty || 1} | ${item.price}</p>
        </div>
      </div>
    `).join('') : '<p>No items</p>';
    
    return `
      <div class="order-accordion" style="margin-bottom: 10px; border-radius: 8px; overflow: hidden; background: var(--primary-background); box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
        <div class="order-header" onclick="toggleOrder(${index})" style="display: flex; justify-content: space-between; align-items: center; padding: 12px 15px; cursor: pointer; background: rgba(232, 0, 113, 0.1);">
          <div style="display: flex; align-items: center; gap: 15px;">
            <i class="fa-solid fa-chevron-right order-arrow-${index}" style="transition: transform 0.3s; font-size: 12px; color: var(--primary-text-black);"></i>
            <div>
              <p style="margin: 0; font-weight: 600; font-size: 13px; color: var(--primary-text-black);">${date}</p>
              <p style="margin: 0; font-size: 11px; opacity: 0.7; color: var(--primary-text-black);">${orderId} • ${itemCount} item(s)</p>
            </div>
          </div>
          <div style="display: flex; align-items: center; gap: 10px;">
            <span style="padding: 3px 8px; border-radius: 10px; background: ${statusColor}; color: white; font-size: 10px;">${status}</span>
            <span style="font-weight: 600; font-size: 13px; color: var(--primary-text-black);">₹${total}</span>
          </div>
        </div>
        <div class="order-content-${index}" style="display: none; padding: 15px; border-top: 1px solid rgba(255,255,255,0.1);">
          <div style="margin-bottom: 15px;">
            ${itemsHtml}
          </div>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <button onclick="printInvoice(${index})" style="padding: 6px 12px; background: #e80071; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 11px;">
              <i class="fa-solid fa-print"></i> Invoice
            </button>
            ${status !== 'CANCELLED' ? `<button onclick="cancelOrder(${index})" style="padding: 6px 12px; background: #ff6b6b; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 11px;">
              <i class="fa-solid fa-times"></i> Cancel
            </button>` : ''}
            <button onclick="removeOrder(${index})" style="padding: 6px 12px; background: #666; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 11px;">
              <i class="fa-solid fa-trash"></i> Remove
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Toggle order accordion
function toggleOrder(index) {
  var content = document.querySelector(`.order-content-${index}`);
  var arrow = document.querySelector(`.order-arrow-${index}`);
  if (content.style.display === 'none') {
    content.style.display = 'block';
    arrow.style.transform = 'rotate(90deg)';
  } else {
    content.style.display = 'none';
    arrow.style.transform = 'rotate(0deg)';
  }
}

// Cancel order
function cancelOrder(index) {
  if (confirm("Cancel this order?")) {
    orders[index].status = 'CANCELLED';
    localStorage.setItem("orders", JSON.stringify(orders));
    renderOrders();
  }
}

// Remove order
function removeOrder(index) {
  if (confirm("Remove this order from history?")) {
    orders.splice(index, 1);
    localStorage.setItem("orders", JSON.stringify(orders));
    renderOrders();
  }
}

// Print invoice
function printInvoice(index) {
  var order = orders[index];
  if (!order) return;
  
  let orderId = order.id ? order.id.replace(/^NYKAA-/, 'UG-') : 'N/A';
  let orderDate = order.createdAt ? new Date(order.createdAt).toLocaleDateString() : new Date().toLocaleDateString();
  
  let itemsHtml = order.items.map(item => `
    <tr>
      <td style="padding: 8px; border-bottom: 1px solid #ddd;">${item.name}</td>
      <td style="padding: 8px; border-bottom: 1px solid #ddd; text-align: center;">${item.qty || 1}</td>
      <td style="padding: 8px; border-bottom: 1px solid #ddd; text-align: right;">${item.price}</td>
    </tr>
  `).join('');
  
  let invoiceHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Invoice - ${orderId}</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 40px; max-width: 800px; margin: 0 auto; }
        .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #e80071; padding-bottom: 20px; }
        .header h1 { color: #e80071; margin: 0; font-size: 24px; }
        .header p { color: #666; margin: 5px 0; font-size: 12px; }
        .info { display: flex; justify-content: space-between; margin-bottom: 20px; font-size: 13px; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 13px; }
        th { background: #e80071; color: white; padding: 8px; text-align: left; }
        .total { text-align: right; font-size: 16px; font-weight: bold; }
        .footer { text-align: center; margin-top: 30px; padding-top: 15px; border-top: 1px solid #ddd; color: #666; font-size: 11px; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>URBAN GLAM COSMETICS</h1>
        <p>Shop No. 06, Shiv Shakti Bldg., Mira Road (E), Thane - 401107</p>
        <p>+91 9152971286 | orders@urbanglamcosmetics.in</p>
      </div>
      <div class="info">
        <div><strong>Order:</strong> ${orderId}<br><strong>Date:</strong> ${orderDate}</div>
        <div style="text-align: right;"><strong>Payment:</strong> ${order.paymentMethod || 'N/A'}<br><strong>Status:</strong> ${order.status || 'PLACED'}</div>
      </div>
      <table>
        <thead><tr><th>Product</th><th style="text-align: center;">Qty</th><th style="text-align: right;">Price</th></tr></thead>
        <tbody>${itemsHtml}</tbody>
      </table>
      <div class="total">Total: ₹${order.totals?.youPay || 'N/A'}</div>
      <div class="footer"><p>Thank you for shopping with Urban Glam!</p></div>
    </body>
    </html>
  `;
  
  let printWindow = window.open('', '_blank');
  printWindow.document.write(invoiceHtml);
  printWindow.document.close();
  printWindow.focus();
  setTimeout(() => printWindow.print(), 500);
}

// Initialize
renderOrders();
