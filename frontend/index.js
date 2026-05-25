/* ============================
   HAMBURGER MENU
============================ */
const hbg = document.getElementById('hamburger');
const mnav = document.getElementById('mobileNav');

if (hbg && mnav) {
  hbg.addEventListener('click', () => {
    hbg.classList.toggle('open');
    mnav.classList.toggle('open');
    document.body.style.overflow = mnav.classList.contains('open') ? 'hidden' : '';
  });
}

function closeMenu() {
  if (hbg) hbg.classList.remove('open');
  if (mnav) mnav.classList.remove('open');
  document.body.style.overflow = '';
}

/* ============================
   GALLERY HOVER (only if .g-item exists)
============================ */
const gItems = document.querySelectorAll('.g-item');

if (gItems.length && window.matchMedia('(hover:hover)').matches) {
  document.addEventListener('mousemove', e => {
    gItems.forEach(item => {
      const r = item.getBoundingClientRect();
      const dist = Math.hypot(
        e.clientX - (r.left + r.width / 2),
        e.clientY - (r.top + r.height / 2)
      );
      const ratio = Math.max(0, 1 - dist / 400);
      item.style.transform = `scale(${1 + ratio * 0.07})`;
      item.style.zIndex = Math.round(ratio * 10);
      item.style.boxShadow = `0 ${ratio * 30}px ${ratio * 65}px rgba(0,0,0,.55)`;

      const img = item.querySelector('img');
      if (img) img.style.transform = `scale(${1 + ratio * 0.045})`;
    });
  });
}

/* ============================
   LIGHTBOX (only if exists)
============================ */
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbClose = document.getElementById('lb-close');

if (lb && lbImg && lbClose && gItems.length) {
  lbClose.addEventListener('click', () => lb.classList.remove('active'));

  lb.addEventListener('click', e => {
    if (e.target === lb) lb.classList.remove('active');
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') lb.classList.remove('active');
  });

  gItems.forEach(item => {
    item.addEventListener('click', () => {
      lbImg.src = item.dataset.img || item.querySelector('img')?.src || '';
      lb.classList.add('active');
    });
  });
}

/* ============================
   COUNTDOWN
============================ */
const summitDate = "June 27, 2026 10:00:00";
const eventDate = new Date(summitDate).getTime();

function updateCountdown() {
  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  const now = new Date().getTime();
  const distance = eventDate - now;

  if (distance <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    return;
  }

  daysEl.textContent = String(Math.floor(distance / (1000 * 60 * 60 * 24))).padStart(2, "0");
  hoursEl.textContent = String(Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, "0");
  minutesEl.textContent = String(Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, "0");
  secondsEl.textContent = String(Math.floor((distance % (1000 * 60)) / 1000)).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

/* ============================
   EXECUTIVES — FILTER + MODAL
============================ */
const filterButtons = document.querySelectorAll('.exec-filter button');
const execCards = document.querySelectorAll('.exec-card');

if (filterButtons.length && execCards.length) {
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      const letter = button.dataset.letter;
      execCards.forEach(card => {
        const name = card.dataset.name || "";
        if (letter === 'all' || name.charAt(0).toUpperCase() === letter) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

const modal = document.getElementById('execModal');
const modalImg = document.getElementById('modalImg');
const modalName = document.getElementById('modalName');
const modalRole = document.getElementById('modalRole');
const closeBtn = document.querySelector('.exec-close');

if (modal && modalImg && modalName && modalRole && execCards.length) {
  execCards.forEach(card => {
    card.addEventListener('click', () => {
      modalImg.src = card.querySelector('img').src;
      modalName.textContent = card.querySelector('h3').textContent;
      modalRole.textContent = card.querySelector('p').textContent;
      modal.classList.add('active');
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => modal.classList.remove('active'));
  }

  modal.addEventListener('click', e => {
    if (e.target === modal) modal.classList.remove('active');
  });

  document.addEventListener('keydown', e => {
    if (e.key === "Escape") modal.classList.remove('active');
  });
}

/* ============================
   BOOKING FORM (only if exists)
============================ */
const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
  const successModal = document.getElementById("successModal");
  const successClose = document.getElementById("successClose");
  const btnText = document.querySelector(".btn-text");
  const btnLoader = document.querySelector(".btn-loader");

  bookingForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    if (btnText) btnText.style.display = "none";
    if (btnLoader) btnLoader.style.display = "inline-block";

    const formData = new FormData(bookingForm);

    try {
      const response = await fetch(bookingForm.action, {
        method: "POST",
        body: formData,
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        bookingForm.reset();
        if (successModal) successModal.classList.add("active");
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      alert("Network error. Please try again.");
    }

    if (btnText) btnText.style.display = "inline";
    if (btnLoader) btnLoader.style.display = "none";
  });

  if (successClose && successModal) {
    successClose.addEventListener("click", () => successModal.classList.remove("active"));
  }
  if (successModal) {
    successModal.addEventListener("click", (e) => {
      if (e.target === successModal) successModal.classList.remove("active");
    });
  }
}

// TOGGOLE
document.addEventListener("DOMContentLoaded", function () {

  const toggleBtn = document.getElementById("theme-toggle");

  if (!toggleBtn) return;

  if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-mode");
    toggleBtn.textContent = "🌙";
  } else {
    toggleBtn.textContent = "☀️";
  }

  toggleBtn.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
      localStorage.setItem("theme", "light");
      toggleBtn.textContent = "🌙";
    } else {
      localStorage.setItem("theme", "dark");
      toggleBtn.textContent = "☀️";
    }

  });

});

