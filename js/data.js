const SHOES_DATA = [
  {
    id: "puma",
    name: "Puma Speedcat",
    subtitle: "motorsport sleek.",
    keywords: ["Sporty", "Elegant", "Stylish"],
    themeColor: "#E22335",
    description:
      "Low-profile motorsport silhouette crafted with supple suede upper, signature formstrip, and sleek rubber outsole.",
    material: "Italian Suede & Gum Rubber",
    price: 110,
    layout: "puma-layout",
    isMirrored: true,
    localAsset: "assets/puma-speedcat.png",
    colors: [
      {
        id: "rosso",
        name: "Rosso Corsa",
        hex: "#e31c25",
        textColor: "#E22335",
        aura: "rgba(227, 28, 37, 0.16)",
        image: "assets/puma-speedcat.png",
      },
      {
        id: "obsidian",
        name: "Obsidian Carbon",
        hex: "#222225",
        textColor: "#1E1E22",
        aura: "rgba(34, 34, 37, 0.14)",
        image: "assets/puma-speedcat-black.png",
      },
      {
        id: "brown",
        name: "Espresso Brown",
        hex: "#6f4e37",
        textColor: "#6B442A",
        aura: "rgba(111, 78, 55, 0.22)",
        image: "assets/puma-speedcat-brown.png",
      },
    ],
    fallbackSvg: `
      <svg viewBox="0 0 320 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M52 215C44 198 56 168 84 134L148 56C162 40 182 36 198 46L238 74C254 88 260 112 246 138L182 218C152 244 74 246 52 215Z" fill="#E31C25"/>
        <path d="M54 214C78 242 150 240 182 214L246 134L253 142L186 224C150 252 72 252 48 220L54 214Z" fill="#181818"/>
        <path d="M138 225C134 176 162 128 228 96L242 118C194 146 174 182 176 218L138 225Z" fill="#F8F8F8"/>
        <path d="M92 142L146 76L172 96L118 162L92 142Z" fill="#B9131B"/>
        <path d="M104 128L136 136M116 112L148 120M128 96L160 104" stroke="#FF4A52" stroke-width="8" stroke-linecap="round"/>
        <path d="M84 196C92 192 102 194 108 202M96 194L104 184" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>
      </svg>
    `,
  },
  {
    id: "adidas",
    name: "Adidas Samba",
    subtitle: "terrace heritage.",
    keywords: ["Classic", "Retro", "Versatile"],
    themeColor: "#4A1C23",
    description:
      "Born on the indoor pitch, featuring a soft leather upper, signature T-toe suede overlay, and serrated three stripes.",
    material: "Full-Grain Leather & Gum Sole",
    price: 120,
    layout: "samba-layout",
    isMirrored: true,
    localAsset: "assets/adidas-samba.png",
    colors: [
      {
        id: "burgundy",
        name: "Collegiate Burgundy",
        hex: "#5b1d29",
        textColor: "#4A1C23",
        aura: "rgba(91, 29, 41, 0.16)",
        image: "assets/adidas-samba.png",
      },
      {
        id: "emerald",
        name: "Terrace Emerald",
        hex: "#1b5e3a",
        textColor: "#1B5E3A",
        aura: "rgba(27, 94, 58, 0.16)",
        image: "assets/adidas-samba-green.png",
      },
      {
        id: "navy",
        name: "Midnight Navy",
        hex: "#1d3557",
        textColor: "#1D3557",
        aura: "rgba(29, 53, 87, 0.16)",
        image: "assets/adidas-samba-navy.png",
        isMirrored: false,
      },
    ],
    fallbackSvg: `
      <svg viewBox="0 0 320 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M44 202C42 182 64 156 102 124L168 48C184 34 206 36 220 52L248 92C258 110 252 134 232 156L156 222C122 244 52 232 44 202Z" fill="#5B1D29"/>
        <path d="M44 202C54 230 120 240 156 218L234 152L242 162L162 230C120 254 46 242 38 208L44 202Z" fill="#4A3728"/>
        <path d="M168 48L198 32L224 58L192 74L168 48Z" fill="#F3EFE6"/>
        <path d="M114 134L154 168M132 114L172 148M150 94L190 128" stroke="#F4F1EA" stroke-width="12" stroke-linecap="square"/>
        <path d="M110 112L152 66L176 88L134 134L110 112Z" fill="#46141E"/>
        <path d="M122 102L152 110M134 88L164 96" stroke="#7A2838" stroke-width="7" stroke-linecap="round"/>
      </svg>
    `,
  },
  {
    id: "nike",
    name: "Nike Air Jordan",
    subtitle: "court legend.",
    keywords: ["Bold", "Iconic", "Street"],
    themeColor: "#D15059",
    description:
      "High-top court icon built with crisp leather paneling, encapsulated Air-Sole cushioning, and timeless colorblocking.",
    material: "Premium Leather & Air Unit",
    price: 185,
    layout: "single-pair",
    isMirrored: false,
    localAsset: "assets/nike-jordan.png",
    colors: [
      {
        id: "chicago",
        name: "Chicago Heritage",
        hex: "#c81e2b",
        textColor: "#D15059",
        aura: "rgba(200, 30, 43, 0.16)",
        image: "assets/nike-jordan.png",
      },
      {
        id: "royal",
        name: "Varsity Royal",
        hex: "#1d4ed8",
        textColor: "#1D4ED8",
        aura: "rgba(29, 78, 216, 0.16)",
        image: "assets/nike-jordan-blue.png",
      },
      {
        id: "yellow",
        name: "Taxi Yellow",
        hex: "#facc15",
        textColor: "#D99B00",
        aura: "rgba(250, 204, 21, 0.24)",
        image: "assets/nike-jordan-yellow.png",
      },
    ],
    fallbackSvg: `
      <svg viewBox="0 0 420 280" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(10, 45)">
          <path d="M24 162H196V180H24C18 180 16 170 24 162Z" fill="#F8F8F8" stroke="#181818" stroke-width="3"/>
          <path d="M24 162C26 142 46 134 74 130L106 66H168L188 162H24Z" fill="#FFFFFF" stroke="#181818" stroke-width="3"/>
          <path d="M24 162C26 142 46 134 74 130L86 162H24Z" fill="#C81E2B"/>
          <path d="M150 66H172L190 162H158L150 66Z" fill="#C81E2B"/>
          <path d="M112 66H152V94H112V66Z" fill="#181818"/>
          <path d="M98 134C116 138 142 124 166 96C150 132 124 150 96 144L98 134Z" fill="#181818"/>
        </g>
        <g transform="translate(175, 10) rotate(24 110 120)">
          <path d="M24 162H206V180H24C18 180 16 170 24 162Z" fill="#F8F8F8" stroke="#181818" stroke-width="3"/>
          <path d="M24 162C26 142 46 134 74 130L106 58H172L196 162H24Z" fill="#FFFFFF" stroke="#181818" stroke-width="3"/>
          <path d="M24 162C26 142 46 134 74 130L86 162H24Z" fill="#C81E2B"/>
          <path d="M154 58H176L198 162H162L154 58Z" fill="#C81E2B"/>
          <path d="M112 58H156V88H112V58Z" fill="#181818"/>
          <path d="M98 134C118 138 146 122 172 92C154 130 126 150 96 144L98 134Z" fill="#181818"/>
        </g>
      </svg>
    `,
  },
];

function getShoeColorObj(shoe, colorId) {
  if (!shoe || !shoe.colors || shoe.colors.length === 0) {
    return {
      id: "default",
      name: "Original",
      hex: "#111111",
      textColor: "#111111",
      aura: "rgba(0,0,0,0.08)",
      image: shoe ? shoe.localAsset : "",
    };
  }
  return shoe.colors.find((c) => c.id === colorId) || shoe.colors[0];
}

function getCart() {
  try {
    const raw = localStorage.getItem("ruxzy_cart");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart(items) {
  try {
    localStorage.setItem("ruxzy_cart", JSON.stringify(items));
  } catch {}
  updateHeaderBadges();
}

function addShoeToCart(shoeId, size = 42, colorId = null) {
  const shoe = SHOES_DATA.find((s) => s.id === shoeId);
  if (!shoe) return;

  const colorObj = getShoeColorObj(shoe, colorId);
  const cart = getCart();
  const existing = cart.find(
    (item) => item.id === shoeId && item.size === size && (item.colorId || shoe.colors[0].id) === colorObj.id
  );

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: shoeId, size, colorId: colorObj.id, qty: 1 });
  }

  saveCart(cart);
  showToast(`${shoe.name} (${colorObj.name} • EU ${size}) added to Cart`);
}

function getWishlist() {
  try {
    const raw = localStorage.getItem("ruxzy_wishlist");
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];

    return parsed
      .map((entry) => {
        if (typeof entry === "string") {
          const shoe = SHOES_DATA.find((s) => s.id === entry);
          return shoe ? { id: shoe.id, colorId: shoe.colors[0].id } : null;
        }
        if (entry && entry.id) {
          const shoe = SHOES_DATA.find((s) => s.id === entry.id);
          if (!shoe) return null;
          const colorObj = getShoeColorObj(shoe, entry.colorId);
          return { id: shoe.id, colorId: colorObj.id };
        }
        return null;
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

function saveWishlist(items) {
  try {
    localStorage.setItem("ruxzy_wishlist", JSON.stringify(items));
  } catch {}
  updateHeaderBadges();
}

function isShoeColorWishlisted(shoeId, colorId = null) {
  const shoe = SHOES_DATA.find((s) => s.id === shoeId);
  if (!shoe) return false;

  const colorObj = getShoeColorObj(shoe, colorId);
  return getWishlist().some(
    (item) => item.id === shoeId && item.colorId === colorObj.id
  );
}

function toggleWishlistId(shoeId, colorId = null) {
  const shoe = SHOES_DATA.find((s) => s.id === shoeId);
  if (!shoe) return false;

  const colorObj = getShoeColorObj(shoe, colorId);
  let list = getWishlist();
  const exists = list.some(
    (item) => item.id === shoeId && item.colorId === colorObj.id
  );

  if (exists) {
    list = list.filter(
      (item) => !(item.id === shoeId && item.colorId === colorObj.id)
    );
    showToast(`${shoe.name} (${colorObj.name}) removed from Wishlist`);
  } else {
    list.push({ id: shoeId, colorId: colorObj.id });
    showToast(`${shoe.name} (${colorObj.name}) saved to Wishlist`);
  }

  saveWishlist(list);
  return !exists;
}

function updateHeaderBadges() {
  const cartBadge = document.getElementById("cart-count");
  const wishBadge = document.getElementById("wishlist-count");

  if (cartBadge) {
    const totalQty = getCart().reduce((sum, item) => sum + item.qty, 0);
    cartBadge.textContent = totalQty;
  }

  if (wishBadge) {
    wishBadge.textContent = getWishlist().length;
  }
}

function handleNavbarScrollBlur() {
  const navbar = document.querySelector(".app-shell.is-subpage .navbar");
  if (!navbar) return;
  navbar.classList.toggle("is-scrolled", window.scrollY > 10);
}

function renderImageOrFallback(src, shoe) {
  return `
    <img
      src="${src}"
      alt="${shoe.name}"
      onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='block';"
    />
    <div class="svg-fallback" style="display:none;">
      ${shoe.fallbackSvg}
    </div>
  `;
}

let toastTimer;
function showToast(message) {
  const toastEl = document.getElementById("toast");
  if (!toastEl) return;

  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2400);
}

window.addEventListener("scroll", handleNavbarScrollBlur, { passive: true });
document.addEventListener("DOMContentLoaded", () => {
  updateHeaderBadges();
  handleNavbarScrollBlur();
});