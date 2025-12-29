window.addEventListener("scroll", function () {
  // console.log(window.scrollY);
  var nav2 = document.querySelector("#nav2");
  if (nav2) nav2.classList.toggle("sticky", window.scrollY > 0);
});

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

window.__resolveAppPath = resolveAppPath;
window.__navigate = navigate;

const right = document.querySelector("#nav1 div");
const left = document.querySelector("#nav1 ul");
let text = document.createElement("div");
text.textContent = "0";
text.setAttribute("class", "cartItemNumText");
let cartItemCount = document.querySelector(".search");
if (cartItemCount) cartItemCount.appendChild(text);

let signBtn = document.querySelector(".sign");
if (signBtn)
  signBtn.addEventListener("click", function () {
    navigate("/Signup/login.html");
  });

let dropBtn = document.querySelector(".dropbtn");
if (dropBtn)
  dropBtn.addEventListener("click", function () {
    let loggedin = localStorage.getItem("loggedin") || "false";
    if (loggedin === "true") navigate("/UserProfile/myprofile/MyProfile.html");
    else navigate("/Signup/login.html");
  });

setUser();
function setUser() {
  let userPlaceholder = document.querySelector(".dropbtn>span");
  let userDetails = JSON.parse(this.localStorage.getItem("loggedInUser")) || {};
  console.log(userDetails);
  let loggedin = this.localStorage.getItem("loggedin") || "false";
  if (loggedin == "true" && userDetails) {
    userPlaceholder.textContent = userDetails.userName;
    // document.querySelector("#forPopup").textContent = " Log out";
    let signupbtn = document.querySelector(".nav-bar-signupbtn");
    if (signupbtn) signupbtn.style.display = "none";
    let dropdownBtn = document.querySelector(".dropdown");
    if (dropdownBtn) dropdownBtn.style.display = "initial";
    if (signupbtn)
      signupbtn.addEventListener("click", function () {
        console.log("login");
        navigate("/Signup/login.html");
      });
  } else {
    let dropdownBtn = document.querySelector(".dropdown");
    if (dropdownBtn) dropdownBtn.style.display = "none";
    let signupbtn = document.querySelector(".nav-bar-signupbtn");
    if (signupbtn) signupbtn.style.display = "initial";
    if (signupbtn)
      signupbtn.addEventListener("click", function () {
        console.log("login");
        navigate("/Signup/login.html");
      });
    // userPlaceholder.textContent = "User";
    let forPopup = document.querySelector("#forPopup");
    if (forPopup) forPopup.textContent = " Log in";
  }
}
window.addEventListener("storage", function () {
  setUser();
});
// function reportWindowSize() {
//   console.log("in", window.innerWidth);
//   console.log("out", screen.width);
//   if (right && left)
//     if (window.innerWidth < 1300) {
//       left.style.marginLeft = "0";
//       right.style.marginRigh = "0";
//     } else {
//       left.style.marginLeft = "60px";
//       right.style.marginRigh = "180px";
//     }
// }

// window.onresize = reportWindowSize;
// toDo implement icons goTo
// let smallIcont = document.getElementsByClassName("font-nav1-items");
// smallIcont[0].addEventListener("click", gotohome);
// for (let i = 0; i < smallIcont.length; i++) {
//   const element = smallIcont[i];
//   ;
// }
// function gotohome(e) {
//   console.log(e);
// }
let smallHome1 = document.querySelector(".small-home1");
if (smallHome1)
  smallHome1.addEventListener("click", function () {
    navigate("/index.html");
  });
let bigHome1 = document.querySelector(".big-home1");
if (bigHome1)
  bigHome1.addEventListener("click", function () {
    navigate("/index.html");
  });
let smallHome2 = document.querySelector(".small-home2");
if (smallHome2)
  smallHome2.addEventListener("click", function () {
    navigate("/index.html");
  });
let smallProduct1 = document.querySelector(".small-product1");
if (smallProduct1)
  smallProduct1.addEventListener("click", function () {
    localStorage.setItem("selectedCategory", "All Products");
    navigate("/ProductPage/BathProducts.html");
  });
let smallProduct2 = document.querySelector(".small-product2");
if (smallProduct2)
  smallProduct2.addEventListener("click", function () {
    localStorage.setItem("selectedCategory", "All Products");
    navigate("/ProductPage/BathProducts.html");
  });
let smallCart = document.querySelector(".small-cart");
if (smallCart)
  smallCart.addEventListener("click", function (event) {
    if (typeof window.openNav === "function") window.openNav(event);
  });
let smallProfile = document.querySelector(".small-profile");
if (smallProfile)
  smallProfile.addEventListener("click", function () {
    navigate("/UserProfile/myprofile/MyProfile.html");
  });
let nav2items = document.getElementsByClassName("font-nav2-items");
for (const nav2item of nav2items) {
  nav2item.addEventListener("click", function () {
    let category = (this.textContent || "").trim();
    if (!category) category = "Offers";
    localStorage.setItem("selectedCategory", category);
    navigate("/ProductPage/BathProducts.html");
  });
}
let nav1items = document.querySelectorAll(".fullNav>.font-nav1-items");
for (const nav1item of nav1items) {
  nav1item.addEventListener("click", function () {
    let label = (this.textContent || "").trim();
    localStorage.setItem("selectedCategory", label || "All Products");
    navigate("/ProductPage/BathProducts.html");
  });
}
