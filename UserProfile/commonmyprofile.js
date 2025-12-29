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

var a = document.querySelector(".logoutPopup");
var logoutPopBackBtn = document.querySelector("#logoutPopback");
if (logoutPopBackBtn) logoutPopBackBtn.addEventListener("click", popback);

var logoutListBtn = document.querySelector(".logout");
if (logoutListBtn) logoutListBtn.addEventListener("click", popup);

var forPopupBtn = document.querySelector("#forPopup");
if (forPopupBtn) forPopupBtn.addEventListener("click", popup);
function popup() {
  if (a) a.classList.add("logoutPopback");
}
function popback() {
  if (a) a.classList.remove("logoutPopback");
}
var logout1 = document.querySelector("#logout1");
if (logout1) logout1.addEventListener("click", logout);
var logout2 = document.querySelector("#logout2");
if (logout2) logout2.addEventListener("click", logout);
function logout(){
  console.log("xyz0")
  if (a) a.classList.remove("logoutPopback");
  localStorage.setItem("loggedin", "false");
  localStorage.removeItem("loggedInUser");
  navigate("/index.html");
    console.log("xyz")
}


checkPage();
// let allLists =
// for (const list of allLists) {
//   console.log(document.URL);
//   list.addEventListener("click", switchTab);
// }
function switchTab(event) {
  console.log(event.target);
}
function checkPage() {
  let pages = ["myprofile", "mywallet", "myorder", "mywishllist", "mypayment"];
  for (const num in pages) {
    if (document.URL.includes(pages[num])) {
      document
        .querySelectorAll(".profileList>li")
        [num].setAttribute("class", "switch-tab-border");
      document
        .querySelectorAll(".profileList>li>a")
        [num].setAttribute("class", "switch-tab-text");
    }
  }
}

var addNewAddrBtn = document.getElementById("addadd");
if (addNewAddrBtn)
  addNewAddrBtn.addEventListener("click", function () {
    navigate("/address/address.html");
  });

renderUserProfile();
function renderUserProfile() {
  let loggedin = localStorage.getItem("loggedin") || "false";
  if (loggedin !== "true") return;

  let user = null;
  try {
    user = JSON.parse(localStorage.getItem("loggedInUser")) || null;
  } catch (e) {
    user = null;
  }

  let name = (user && (user.userName || user.name)) || "";
  let email = (user && user.email) || "";
  let phone = (user && (user.phonenumber || user.phone)) || "";
  let dob = (user && (user.dob || user.dateOfBirth)) || "";

  let nameNode = document.getElementById("profileName");
  if (nameNode) nameNode.textContent = name || "-";
  let emailNode = document.getElementById("profileEmail");
  if (emailNode) emailNode.textContent = email || "-";
  let phoneNode = document.getElementById("profilePhone");
  if (phoneNode) phoneNode.textContent = phone || "-";
  let dobNode = document.getElementById("profileDob");
  if (dobNode) dobNode.textContent = dob || "-";

  let addressList = [];
  try {
    addressList = JSON.parse(localStorage.getItem("address-list")) || [];
  } catch (e) {
    addressList = [];
  }
  let addr = addressList.length ? addressList[addressList.length - 1] : null;
  if (!addr) return;

  let addrName = addr.name || name || "-";
  let addrPhone = addr.phone || phone || "-";
  let line1 = [addr.flat, addr.area].filter(Boolean).join(" ");
  let line2 = addr.pincode ? `-${addr.pincode}` : "";

  let addrCityNode = document.getElementById("profileAddrCity");
  if (addrCityNode) addrCityNode.textContent = addr.area || "-";
  let addrNameNode = document.getElementById("profileAddrName");
  if (addrNameNode) addrNameNode.textContent = addrName;
  let addrLineNode = document.getElementById("profileAddrLine");
  if (addrLineNode) addrLineNode.textContent = (line1 + line2).trim() || "-";
  let addrStateNode = document.getElementById("profileAddrState");
  if (addrStateNode) addrStateNode.textContent = "-";
  let addrPhoneNode = document.getElementById("profileAddrPhone");
  if (addrPhoneNode) addrPhoneNode.textContent = addrPhone;
}
