// script.js

// Create floating stars
function createStars() {
  const starsContainer = document.getElementById("stars");
  // Pastikan starsContainer ada sebelum memanipulasinya
  if (!starsContainer) return;

  const numberOfStars = 50;

  for (let i = 0; i < numberOfStars; i++) {
    const star = document.createElement("div");
    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.width = Math.random() * 3 + 1 + "px";
    star.style.height = star.style.width;
    star.style.animationDelay = Math.random() * 2 + "s";
    starsContainer.appendChild(star);
  }
}

// Create floating hearts
function createFloatingHeart() {
  const heartsContainer = document.getElementById("floatingHearts");
  // Pastikan heartsContainer ada sebelum memanipulasinya
  if (!heartsContainer) return;

  const heart = document.createElement("div");
  heart.className = "floating-heart";

  // Use Font Awesome heart icons
  const heartIcons = [
    '<i class="fas fa-heart"></i>',
    '<i class="far fa-heart"></i>',
    // '<i class="fas fa-heart-broken"></i>', // Hati patah mungkin tidak cocok untuk National GF Day :)
  ];

  heart.innerHTML = heartIcons[Math.floor(Math.random() * heartIcons.length)];
  heart.style.left = Math.random() * 100 + "%";
  heart.style.fontSize = Math.random() * 10 + 15 + "px";
  heart.style.animationDuration = Math.random() * 3 + 4 + "s";
  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 7000);
}

// Function to create sparkle on touch (mobile)
function createSparkle(x, y) {
  const sparkle = document.createElement("div");
  sparkle.style.position = "fixed";
  sparkle.style.left = x + "px";
  sparkle.style.top = y + "px";
  sparkle.style.fontSize = "20px";
  sparkle.style.pointerEvents = "none";
  sparkle.style.zIndex = "1000";
  // Pastikan Font Awesome memiliki icon "sparkles" atau ganti dengan "star" atau yang lain
  sparkle.innerHTML = '<i class="fas fa-star" style="color: #ff69b4;"></i>'; // Menggunakan fas fa-star sebagai alternatif
  sparkle.style.animation = "sparkleAnim 1s ease-out forwards";
  document.body.appendChild(sparkle);

  setTimeout(() => sparkle.remove(), 1000);
}

// Add sparkle animation CSS
// Ini sebaiknya diletakkan di file CSS atau di <head> HTML, tapi untuk keperluan JS, begini juga bisa
const style = document.createElement("style");
style.textContent = `
    @keyframes sparkleAnim {
        0% {
            transform: scale(0) rotate(0deg);
            opacity: 1;
        }
        50% {
            transform: scale(1.2) rotate(180deg);
            opacity: 1;
        }
        100% {
            transform: scale(0) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Pastikan DOM sudah dimuat sebelum mengakses elemen HTML
document.addEventListener("DOMContentLoaded", function () {
  // Photo upload functionality
  // Tambahkan input file tersembunyi di HTML Anda jika belum ada
  // <input type="file" id="photoInput" accept="image/*" style="display: none;">
  const photoInput = document.getElementById("photoInput");
  const girlfriendPhoto = document.getElementById("girlfriendPhoto");
  const photoFrame = document.querySelector(".photo-frame"); // Ini adalah div tempat foto berada

  if (photoFrame && photoInput && girlfriendPhoto) {
    photoFrame.addEventListener("click", () => {
      photoInput.click();
    });

    photoInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          girlfriendPhoto.src = e.target.result;
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // Love Letter Modal functionality
  const loveLetterBtn = document.getElementById("loveLetterBtn");
  const loveLetterModal = document.getElementById("loveLetterModal");
  const closeLetterBtn = document.getElementById("closeLetterBtn");

  if (loveLetterBtn && loveLetterModal && closeLetterBtn) {
    loveLetterBtn.addEventListener("click", () => {
      loveLetterModal.classList.add("active");
      document.body.style.overflow = "hidden"; // Mencegah scrolling body saat modal terbuka
    });

    closeLetterBtn.addEventListener("click", () => {
      loveLetterModal.classList.remove("active");
      document.body.style.overflow = "auto"; // Mengaktifkan scrolling kembali
    });

    loveLetterModal.addEventListener("click", (e) => {
      if (e.target === loveLetterModal) {
        loveLetterModal.classList.remove("active");
        document.body.style.overflow = "auto";
      }
    });
  }

  // Add touch interaction for mobile (sparkle effect)
  document.addEventListener("touchstart", function (e) {
    const touch = e.touches[0];
    createSparkle(touch.clientX, touch.clientY);
  });

  // Initialize functions
  createStars();

  // Create floating hearts periodically
  // Interval ini akan terus membuat hati baru
  setInterval(createFloatingHeart, 2000);

  // Add some initial hearts (jika ingin beberapa hati langsung muncul di awal)
  for (let i = 0; i < 5; i++) {
    setTimeout(createFloatingHeart, i * 500);
  }
});
