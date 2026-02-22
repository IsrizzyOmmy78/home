const yearEl = document.getElementById("year");
yearEl.textContent = new Date().getFullYear();

const form = document.getElementById("loginForm");
const statusEl = document.getElementById("status");

const emailEl = document.getElementById("email");
const passEl = document.getElementById("password");
const rememberEl = document.getElementById("remember");

const emailHint = document.getElementById("emailHint");
const passHint = document.getElementById("passHint");

const togglePassBtn = document.getElementById("togglePass");
const createBtn = document.getElementById("createAccount");

function showStatus(message) {
  statusEl.hidden = false;
  statusEl.textContent = message;
}

function clearStatus() {
  statusEl.hidden = true;
  statusEl.textContent = "";
}

function validateEmail(email) {
  // Simple, readable email check (client-side only)
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

togglePassBtn.addEventListener("click", () => {
  const isHidden = passEl.type === "password";
  passEl.type = isHidden ? "text" : "password";
  togglePassBtn.textContent = isHidden ? "🙈" : "👁️";
  togglePassBtn.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
});

createBtn.addEventListener("click", () => {
  showStatus("Demo: redirect to Sign Up page (not implemented).");
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  clearStatus();
  emailHint.textContent = "";
  passHint.textContent = "";

  const email = emailEl.value.trim();
  const password = passEl.value.trim();

  let ok = true;

  if (!email) {
    emailHint.textContent = "Email is required.";
    ok = false;
  } else if (!validateEmail(email)) {
    emailHint.textContent = "Enter a valid email address.";
    ok = false;
  }

  if (!password) {
    passHint.textContent = "Password is required.";
    ok = false;
  } else if (password.length < 6) {
    passHint.textContent = "Password must be at least 6 characters.";
    ok = false;
  }

  if (!ok) return;

  showStatus("Logging in…");

  // Demo login flow (replace with real API call later)
  setTimeout(() => {
    const remember = rememberEl.checked;
    // upon successful login redirect to dashboard
    showStatus(`Welcome! Redirecting to dashboard…`);
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 600);
  }, 800);
});

// Keep the hero image area matching the login card height so
// the picture fills its box without changing the login card.
function syncHeroToCard() {
  const card = document.querySelector('.card');
  const hero = document.querySelector('.hero');
  if (!card || !hero) return;
  // On narrow screens let layout flow naturally
  if (window.innerWidth <= 920) {
    hero.style.height = '';
    return;
  }
  // Set hero exact height to match the login card so the left column
  // visually matches the card size and the image fills its box.
  hero.style.height = card.offsetHeight + 'px';
}

const debouncedSync = (() => {
  let t = null;
  return () => {
    clearTimeout(t);
    t = setTimeout(syncHeroToCard, 80);
  };
})();

window.addEventListener('load', () => {
  // Ensure images/layout measured after load
  syncHeroToCard();
});
window.addEventListener('resize', debouncedSync);

// basic dashboard search handling
const searchInput = document.getElementById('brandSearch');
if (searchInput) {
  searchInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const term = searchInput.value.trim();
      if (term) {
        // placeholder behaviour
        alert(`Searching for brand: "${term}"`);
      }
    }
  });
}
