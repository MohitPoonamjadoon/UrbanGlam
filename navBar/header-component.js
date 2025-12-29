// Urban Glam - Unified Header Component
// This script dynamically inserts the header into any page

(function() {
  // Determine the base path relative to current page
  const scripts = document.getElementsByTagName('script');
  let basePath = '';
  
  for (let script of scripts) {
    if (script.src && script.src.includes('header-component.js')) {
      basePath = script.src.replace('header-component.js', '').replace('/navBar/', '/');
      break;
    }
  }
  
  // If basePath not found, try to determine from current location
  if (!basePath) {
    const path = window.location.pathname;
    const depth = (path.match(/\//g) || []).length - 1;
    basePath = '../'.repeat(Math.max(0, depth));
  }

  // Normalize basePath
  if (basePath.endsWith('/navBar/')) {
    basePath = basePath.replace('/navBar/', '/');
  }
  
  // For local file:// protocol, use relative paths
  const isLocalFile = window.location.protocol === 'file:';
  
  // Calculate relative path from current page to assets
  function getRelativePath() {
    const path = window.location.pathname;
    
    // Count directory depth from root
    if (path.includes('/UserProfile/')) {
      return '../../';
    } else if (path.includes('/ProductPage/') || path.includes('/Product-Details-Page/') || 
               path.includes('/Signup/') || path.includes('/Payment/') || path.includes('/address/')) {
      return '../';
    } else {
      return './';
    }
  }
  
  const relativePath = getRelativePath();

  const headerHTML = `
    <header class="nav-header">
      <div id="white-sides"></div>
      <div id="nav1">
        <ul class="fullNav">
          <li class="big-home1">
            <a href="${relativePath}index.html">
              <img src="${relativePath}assets/logoPNG.png" alt="Urban Glam">
            </a>
          </li>
          <li class="font-nav1-items"><a href="${relativePath}ProductPage/BathProducts.html">Categories</a></li>
          <li class="font-nav1-items"><a href="${relativePath}ProductPage/BathProducts.html">Brands</a></li>
          <li class="font-nav1-items"><a href="${relativePath}ProductPage/BathProducts.html">New Arrivals</a></li>
          <li class="font-nav1-items"><a href="${relativePath}ProductPage/BathProducts.html">Offers</a></li>
        </ul>
        <ul class="iconNav">
          <li class="small-home1">
            <a href="${relativePath}index.html">
              <img src="${relativePath}assets/logoPNG.png" alt="Urban Glam">
            </a>
          </li>
        </ul>
        <div class="search right">
          <button><i class="fa-solid fa-magnifying-glass"></i></button>
          <input type="text" placeholder="Search on Urban Glam" />
          <span class="user-name-,,,">
            <i class="fa-regular fa-user"></i>
            <a href="${relativePath}UserProfile/myprofile/MyProfile.html" id="userName" class="font-nav1-signUp"></a>
          </span>
          <span class="cart-icon">
            <a href="${relativePath}Sidebar_cart/sidebar.html">
              <img src="${relativePath}assets/cart-icon.svg" alt="cart" style="width: 20px; height: 20px;">
            </a>
          </span>
        </div>
      </div>
      <div id="nav2">
        <ul>
          <li class="font-nav2-items"><a href="${relativePath}ProductPage/BathProducts.html">Makeup</a></li>
          <li class="font-nav2-items"><a href="${relativePath}ProductPage/BathProducts.html">Skin</a></li>
          <li class="font-nav2-items"><a href="${relativePath}ProductPage/BathProducts.html">Hair</a></li>
          <li class="font-nav2-items"><a href="${relativePath}ProductPage/BathProducts.html">Bath & Body</a></li>
          <li class="font-nav2-items"><a href="${relativePath}ProductPage/BathProducts.html">Fragrance</a></li>
          <li class="font-nav2-items"><a href="${relativePath}ProductPage/BathProducts.html">Wellness</a></li>
        </ul>
      </div>
    </header>
  `;

  // Find the existing header or body to insert
  document.addEventListener('DOMContentLoaded', function() {
    const existingHeader = document.querySelector('header.nav-header');
    
    if (existingHeader) {
      // Replace existing header
      existingHeader.outerHTML = headerHTML;
    } else {
      // Insert at beginning of body
      document.body.insertAdjacentHTML('afterbegin', headerHTML);
    }
    
    // Update user name from localStorage
    const userName = localStorage.getItem('name') || 'Sign In';
    const userNameEl = document.getElementById('userName');
    if (userNameEl) {
      userNameEl.textContent = userName;
      if (userName === 'Sign In') {
        userNameEl.href = relativePath + 'Signup/login.html';
      }
    }
  });
})();
