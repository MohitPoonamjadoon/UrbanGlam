document.querySelector("#logoutPopback").addEventListener("click", popback);
let logoutBtn = document.querySelector("#forPopup");
logoutBtn.addEventListener("click", popup);
var a = document.querySelector(".logoutPopup");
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
function popup() {
  if (logoutBtn.textContent.includes(" Log out"))
    a.classList.add("logoutPopback");
  else {
  }
}
function popback() {
  a.classList.remove("logoutPopback");
}
document.querySelector("#logout1").addEventListener("click", logout);
document.querySelector("#logout2").addEventListener("click", logout);
function logout(){
  console.log("abc0")
  localStorage.setItem("loggedin", "false");
  localStorage.removeItem("loggedInUser");
  navigate("/index.html");
    a.classList.remove("logoutPopback");
    console.log("abc")
}



