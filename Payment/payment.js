// document.getElementById('firsttab').();
var coll = document.getElementsByClassName("collapsible");


function resolveAppPath(absPath) {
  if (!absPath || absPath[0] !== "/") return absPath;

  let p = (window.location && window.location.pathname) || "";
  p = p.replace(/\\/g, "/");

  let markers = [
    "/Signup/",
    "/Payment/",
    "/ProductPage/",
    "/Product-Details-Page/",
    "/UserProfile/",
    "/Sidebar_cart/",
    "/address/",
    "/navBar/",
    "/theme_fonts/",
    "/footer/",
    "/home/",
    "/index.html",
  ];

  let baseIdx = -1;
  for (const m of markers) {
    let idx = p.toLowerCase().indexOf(m.toLowerCase());
    if (idx !== -1 && (baseIdx === -1 || idx < baseIdx)) baseIdx = idx;
  }

  let basePath = baseIdx === -1 ? p.replace(/\/[^/]*$/, "") : p.substring(0, baseIdx);
  return basePath + absPath;
}

function navigate(absPath) {
  window.location.href = resolveAppPath(absPath);
}


let bagitems = document.getElementsByClassName("bagitems")[0];
let pricesection = document.getElementsByClassName("pricesection")[0];
let bagItemsData = JSON.parse(localStorage.getItem("product-Bag")) || [];

addSideBarCartData(bagItemsData);
addPriceDetails();
updatePayAmountLabels();
for (var i = 0; i < coll.length; i++) {
  coll[i].addEventListener("click", function () {
    this.classList.toggle("active");
    if (this.querySelector("img").src.includes("down"))
      this.querySelector("img").src =
        "https://adn-static1.nykaa.com/media/wysiwyg/Payments/Up.svg";
    else
      this.querySelector("img").src =
        "https://adn-static1.nykaa.com/media/wysiwyg/Payments/down.svg";
    var content = this.nextElementSibling;
    if (content.style.maxHeight) {
      content.style.maxHeight = null;
    } else {
      content.style.maxHeight = content.scrollHeight + "px";
    }
  });
}
function addSideBarCartData(data) {
  data.forEach((item, index) => {
    addSideBarCartDataItem(item, index);
  });
}
function addSideBarCartDataItem(item, index) {
  let parentDiv = document.getElementsByClassName("bagitems")[0];
  if (!parentDiv) return;
  const itemDiv = `
  <div class="cart-item-parent" >
  <div class="sidebar-item">
  <div class="sidebar-item-top">
    <div class="sidebar-item-img-sec">
      <img
        src="${item.image}"
        alt=""
      />
    </div>
    <div class="sidebar-item-text-sec">
      <p class="font-sidebar-item-regular">
        ${item.name}
      </p>
      <p class="font-sidebar-item-small_pink">${item.bonus || " "}</p>
    </div> 
  </div>
  <div class="sidebar-item-bottom">
    <div class="sidebar-item-quantity-sec">
      <p class="font-sidebar-item-regular">
        Quantity : <span class="sidebar-item-quantity font-sidebar-item-regular"
          > 1</span
        >
        <img
          src="https://adn-static1.nykaa.com/media/wysiwyg/Payments/down.svg"
          alt="down-arrow"
        />
      </p>
    </div>
    <div class="sidebar-item-price-sec">
      <p class="font-sidebar-item-discount">${item.discount_price || " "}</p>
      <p class="font-sidebar-item-price">${item.price}</p>
    </div>
  </div>
</div>
</div>`;
  parentDiv.innerHTML += itemDiv;
}

function addPriceDetails() {
  let priceDetailsDiv = document.getElementsByClassName("pricesection")[0];
  if (!priceDetailsDiv) return;
  let price_details = JSON.parse(localStorage.getItem("price-details")) || {
    itemCount: 0,
    bagMrp: 0,
    bagDiscount:  0,
    youPay: 0,
  };;


  priceDetailsDiv.setAttribute("class", "sidebar-price-details");

  let title = document.createElement("p");
  title.textContent = "Price Details";
  title.setAttribute("class", "font-sidebar-price-details");
  let bagMrpDiv = document.createElement("div");
  let bagMrp = document.createElement("p");
  bagMrp.textContent = "Bag MRP ";
  bagMrpDiv.setAttribute("class", "font-sidebar-item-small");
  let bagItemCount = document.createElement("span");

  // var checkPriceDetails = price_details.itemCount == "" ? 0: price_details.itemc;

  bagItemCount.textContent = `(${price_details.itemCount} items)`;
  bagItemCount.setAttribute("class", "sidebar-bag-item-count");
  bagMrp.appendChild(bagItemCount);
  let bagMrpPrice = document.createElement("p");
  bagMrpPrice.textContent = `₹${price_details.bagMrp}`;
  bagMrpDiv.append(bagMrp, bagMrpPrice);
  let bagDiscountDiv = document.createElement("div");
  let bagDiscount = document.createElement("p");
  bagDiscount.textContent = "Bag Discount";
  let bagDiscountPrice = document.createElement("p");
  bagDiscountPrice.textContent = `₹${price_details.bagDiscount}`;
  bagDiscountDiv.append(bagDiscount, bagDiscountPrice);
  bagDiscountDiv.setAttribute("class", "font-sidebar-item-small");
  let shippingDiv = document.createElement("div");
  let shipping = document.createElement("p");
  shipping.textContent = "Shipping";
  let shippingTooltip = document.createElement("span");
  shippingTooltip.innerHTML =
    "<img src = 'https://adn-static1.nykaa.com/media/wysiwyg/Payments/5TootltipInfo.svg' ></img>";
  shipping.appendChild(shippingTooltip);
  let shippingPrice = document.createElement("p");
  let shippingPriceText = document.createElement("span");
  shippingPriceText.textContent = "₹70";
  shippingPriceText.style.textDecoration = "line-through";
  let shippingFree = document.createElement("span");
  shippingFree.style.color = "green";
  shippingFree.textContent = "Free";
  shippingPrice.append(shippingPriceText, shippingFree);
  shippingDiv.append(shipping, shippingPrice);
  shippingDiv.setAttribute("class", "font-sidebar-item-small");
  let youPayDiv = document.createElement("div");
  let youPay = document.createElement("p");
  youPay.textContent = "You Pay";
  let youPayPrice = document.createElement("p");
  youPayPrice.textContent = `₹${price_details.youPay}`;
  youPayDiv.append(youPay, youPayPrice);
  youPayDiv.setAttribute("class", "font-sidebar-price-details");
  priceDetailsDiv.append(
    title,
    bagMrpDiv,
    bagDiscountDiv,
    shippingDiv,
    youPayDiv
  );
  let numNode = document.querySelector("#numberofitems");
  if (numNode) numNode.textContent = `${price_details.itemCount} Items`;
  let cartNode = document.querySelector("#cartvalue");
  if (cartNode) cartNode.textContent = `₹${price_details.bagMrp}`;
  // parentDiv.appendChild(priceDetailsDiv);
}
function openCity(evt, cityName) {
  // Declare all variables
  var i, tabcontent, tablinks;

  // Get all elements with class="tabcontent" and hide them
  tabcontent = document.getElementsByClassName("tabcontent");
  for (i = 0; i < tabcontent.length; i++) {
    tabcontent[i].style.display = "none";
  }

  // Get all elements with class="tablinks" and remove the class "active"
  tablinks = document.getElementsByClassName("tablinks");
  for (i = 0; i < tablinks.length; i++) {
    tablinks[i].className = tablinks[i].className.replace(" active", "");
  } // Show the current tab, and add an "active" class to the link that opened the tab

  document.getElementById(cityName).style.display = "block";
  evt.currentTarget.className += " active";
}
var firstTabBtn = document.getElementById("firsttab");
if (firstTabBtn) firstTabBtn.click();




// payment page form validation 
var cardnumberInput = document.querySelector("#cardnumber");
var cvvInput = document.querySelector(".cvv-input");
var monthInput = document.querySelector(".month-input");

// payment.html still contains some inline onclick="redirect()" handlers.
// Keep this function defined so clicks don't throw, but the actual payment
// behavior is handled via addEventListener bindings below.
function redirect() {}

// var monthCvv = document.querySelector("#expdate").value;
// var cvv = document.querySelector("#input-cvv").value;

cardnumberInput && cardnumberInput.addEventListener("keyup", function (){
  let cardnumber = cardnumberInput.value;
  let cardWarning = document.querySelector(".cardnumber-warning");
  
  
  if (!cardnumber || cardnumber.length != 12){
    cardWarning.classList.remove("hide");
  }
  
  if (cardnumber && cardnumber.length == 12){
    cardWarning.classList.add("hide");
  }
})
  


monthInput && monthInput.addEventListener("keyup", function (){
  let month = monthInput.value;
  let monthWarning = document.querySelector("#month-warning");
  console.log(month);
  console.log(monthWarning);
  if (!month || month.length != 5){
    monthWarning.classList.remove("hide1");
    // console.log(month);
  }else{
    monthWarning.classList.add("hide1");
  }


})

cvvInput && cvvInput.addEventListener("keyup", function (){
  let cvv = cvvInput.value;
  let cvvWarn = document.querySelector("#cvv-warning");
  console.log(cvv);
  if (!cvv || cvv.length != 3){
    cvvWarn.classList.remove("hide2");
    // console.log(month);
  }else{
    cvvWarn.classList.add("hide2");
  }


})

function getLoggedInUser() {
  let loggedin = localStorage.getItem("loggedin") || "false";
  if (loggedin !== "true") return null;
  try {
    return JSON.parse(localStorage.getItem("loggedInUser")) || null;
  } catch (e) {
    return null;
  }
}

function getLatestAddress() {
  let addressList = [];
  try {
    addressList = JSON.parse(localStorage.getItem("address-list")) || [];
  } catch (e) {
    addressList = [];
  }
  if (!Array.isArray(addressList) || !addressList.length) return null;
  return addressList[addressList.length - 1] || null;
}

function validatePayment(method) {
  if (method === "COD") return true;

  if (method === "CARD") {
    let cardnumber = (cardnumberInput && cardnumberInput.value) || "";
    let month = (monthInput && monthInput.value) || "";
    let cvv = (cvvInput && cvvInput.value) || "";
    let okCard = String(cardnumber).length === 12;
    let okMonth = /^\d{2}\s*\/\s*\d{2}$/.test(String(month));
    let okCvv = String(cvv).length === 3;
    return okCard && okMonth && okCvv;
  }

  if (method === "UPI") {
    let upiWrap = document.getElementById("upi");
    let upiInput = upiWrap && upiWrap.querySelector("input.input-details");
    let upi = (upiInput && upiInput.value) || "";
    return !!upi && upi.includes("@");
  }

  if (method === "NETBANKING") {
    let netWrap = document.getElementById("netbanking");
    let checked = netWrap && netWrap.querySelector("input[type='checkbox']:checked");
    return !!checked;
  }

  if (method === "GIFTCARD") {
    let gcWrap = document.getElementById("giftcard");
    let inputs = (gcWrap && gcWrap.querySelectorAll("input.input-details")) || [];
    let cardNo = inputs[0] && inputs[0].value;
    let pin = inputs[1] && inputs[1].value;
    return !!cardNo && !!pin;
  }

  return true;
}

function getYouPayAmount() {
  let price_details = JSON.parse(localStorage.getItem("price-details")) || {
    youPay: 0,
  };
  let raw = Number(price_details.youPay);
  return Number.isFinite(raw) ? raw : 0;
}

function updatePayAmountLabels() {
  let amtNodes = document.getElementsByClassName("amt-verify-btn");
  let amt = getYouPayAmount();
  for (const node of amtNodes) {
    if (node) node.textContent = amt ? ` ₹${amt}` : "";
  }
}

function placeOrder(paymentMethod) {
  let bag = JSON.parse(localStorage.getItem("product-Bag")) || [];
  if (!bag.length) {
    navigate("/index.html");
    return;
  }

  let user = getLoggedInUser();
  if (!user) {
    alert("Please login to place your order.");
    navigate("/Signup/login.html");
    return;
  }

  let address = getLatestAddress();
  if (!address) {
    alert("Please add/select an address before payment.");
    navigate("/address/address.html");
    return;
  }

  if (!validatePayment(paymentMethod)) {
    alert("Please enter valid payment details.");
    return;
  }

  let order = {
    id: `UG-${Date.now()}`,
    createdAt: new Date().toISOString(),
    items: bag,
    totals: JSON.parse(localStorage.getItem("price-details")) || {},
    address: address,
    user: user,
    paymentMethod: paymentMethod || "UNKNOWN",
    status: "PLACED",
  };
  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.unshift(order);
  localStorage.setItem("orders", JSON.stringify(orders));
  localStorage.setItem("product-Bag", JSON.stringify([]));
  localStorage.removeItem("coupon");
  localStorage.setItem(
    "price-details",
    JSON.stringify({ itemCount: 0, bagMrp: 0, bagDiscount: 0, youPay: 0 })
  );
  
  // Send order notification email
  sendOrderNotification(order);
  
  navigate("/UserProfile/myorder/myorder.html");
}

// Send order notification to store
function sendOrderNotification(order) {
  try {
    const itemsList = order.items.map(item => `${item.name} (Qty: ${item.qty}) - ${item.price}`).join('\n');
    const orderDetails = `
New Order Received!

Order ID: ${order.id}
Date: ${new Date(order.createdAt).toLocaleString()}
Payment Method: ${order.paymentMethod}

Customer Details:
Name: ${order.user?.name || 'N/A'}
Phone: ${order.user?.phone || 'N/A'}
Email: ${order.user?.email || 'N/A'}

Delivery Address:
${order.address?.name || ''}, ${order.address?.phone || ''}
${order.address?.address || ''}, ${order.address?.locality || ''}
${order.address?.city || ''}, ${order.address?.state || ''} - ${order.address?.pincode || ''}

Items Ordered:
${itemsList}

Total Amount: ₹${order.totals?.youPay || 0}
    `.trim();
    
    // Create FormData for email service
    const formData = new FormData();
    formData.append('to', 'orders@urbanglamcosmetics.in');
    formData.append('subject', `New Order: ${order.id}`);
    formData.append('message', orderDetails);
    
    // Try to send via fetch to a backend endpoint (if available)
    // For now, log the order and store for manual processing
    console.log('Order Notification:', orderDetails);
    
    // Store pending notifications for manual review
    let pendingNotifications = JSON.parse(localStorage.getItem('pending-order-notifications')) || [];
    pendingNotifications.push({
      orderId: order.id,
      email: 'orders@urbanglamcosmetics.in',
      details: orderDetails,
      timestamp: new Date().toISOString()
    });
    localStorage.setItem('pending-order-notifications', JSON.stringify(pendingNotifications));
    
  } catch (error) {
    console.error('Failed to send order notification:', error);
  }
}

// Bind payment CTAs
let codBtn = document.querySelector('#cod .payment-verify-btn');
if (codBtn) codBtn.addEventListener('click', function (e) { if (e) e.preventDefault(); placeOrder('COD'); });

let cardBtn = document.querySelector('#credit .payment-verify-btn');
if (cardBtn)
  cardBtn.addEventListener('click', function (e) {
    if (e) e.preventDefault();
    placeOrder('CARD');
  });

let upiBtn = document.querySelector('#upi .payment-verify-btn');
if (upiBtn) upiBtn.addEventListener('click', function (e) { if (e) e.preventDefault(); placeOrder('UPI'); });

let netBtn = document.querySelector('#netbanking .payment-verify-btn');
if (netBtn) netBtn.addEventListener('click', function (e) { if (e) e.preventDefault(); placeOrder('NETBANKING'); });

let emiBtn = document.querySelector('#emi .payment-verify-btn');
if (emiBtn) emiBtn.addEventListener('click', function (e) { if (e) e.preventDefault(); placeOrder('EMI'); });

let giftBtn = document.querySelector('#giftcard .payment-verify-btn');
if (giftBtn) giftBtn.addEventListener('click', function (e) { if (e) e.preventDefault(); placeOrder('GIFTCARD'); });



