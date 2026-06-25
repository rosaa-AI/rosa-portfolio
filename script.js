// LOADING SCREEN
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hide");
  }, 2600);
});

// TYPING TEXT
const typingText = document.getElementById("typingText");

const words = [
  "UI/UX Designer",
  "Front-End Developer",
  "Digital Product Builder",
  "Creative Problem Solver"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];

  if (isDeleting) {
    typingText.textContent = currentWord.substring(0, charIndex--);
  } else {
    typingText.textContent = currentWord.substring(0, charIndex++);
  }

  if (!isDeleting && charIndex === currentWord.length + 1) {
    isDeleting = true;
    setTimeout(typeEffect, 1200);
    return;
  }

  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
  }

  setTimeout(typeEffect, isDeleting ? 45 : 90);
}

typeEffect();

// CURSOR GLOW
const cursorGlow = document.getElementById("cursorGlow");

window.addEventListener("mousemove", (e) => {
  requestAnimationFrame(() => {
    cursorGlow.style.left = e.clientX + "px";
    cursorGlow.style.top = e.clientY + "px";
  });
});

// 3D TILT CARD
const tiltCards = document.querySelectorAll(".tilt-card");

tiltCards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    card.style.transform = `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateY(-8px)
    `;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

// MAGNETIC BUTTON
const magneticButtons = document.querySelectorAll(".magnetic");

magneticButtons.forEach((btn) => {
  btn.addEventListener("mousemove", (e) => {
    const rect = btn.getBoundingClientRect();

    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    btn.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "";
  });
});

// SCROLL REVEAL
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("active");
        }, index * 80);
      }
    });
  },
  {
    threshold: 0.16,
  }
);

revealElements.forEach((el) => revealObserver.observe(el));

// CASE STUDY MODAL
const projectData = {
  smart: {
    title: "Smart Parking",
    problem:
      "Kampus belum memiliki sistem informasi ketersediaan parkir yang membantu mahasiswa mengetahui slot kosong secara cepat.",
    research:
      "Melakukan analisis kebutuhan pengguna, membuat user flow, dan memahami pain point mahasiswa saat mencari lokasi parkir.",
    solution:
      "Merancang prototype mobile dengan fitur monitoring slot parkir, navigasi area parkir, dan tampilan yang mudah dipahami.",
    tools:
      "Figma, Design Thinking, User-Centered Design, Wireframe, High-Fidelity Prototype."
  },

  lab: {
    title: "Sistem Manajemen Barang Laboratorium",
    problem:
      "Pengelolaan barang laboratorium masih rentan tidak rapi, sulit dipantau, dan membutuhkan pencatatan manual.",
    research:
      "Menganalisis alur peminjaman barang, status inventaris, kebutuhan admin, dan kebutuhan mahasiswa.",
    solution:
      "Membangun sistem web untuk mengelola data barang, peminjaman, status, stok, serta proses administrasi laboratorium.",
    tools:
      "HTML, CSS, JavaScript, Google Apps Script, Spreadsheet, UI Dashboard."
  },

  banking: {
    title: "Mobile Banking Redesign",
    problem:
      "Tampilan mobile banking perlu dibuat lebih modern, jelas, dan mudah digunakan oleh user.",
    research:
      "Menganalisis pola navigasi aplikasi mobile banking dan menyederhanakan alur fitur utama.",
    solution:
      "Membuat redesign UI dengan visual clean, hierarchy yang jelas, dan pengalaman transaksi yang lebih nyaman.",
    tools:
      "Figma, UI Design, UX Research, Mobile App Design."
  },

  notesy: {
    title: "Notesy App",
    problem:
      "User membutuhkan aplikasi catatan sederhana yang cepat digunakan dan tampilannya tidak membingungkan.",
    research:
      "Menganalisis kebutuhan fitur dasar seperti tambah, edit, hapus, dan simpan catatan.",
    solution:
      "Membuat aplikasi notes dengan tampilan clean, responsive, dan interaksi sederhana.",
    tools:
      "HTML, CSS, JavaScript, Local Storage."
  }
};

const modal = document.getElementById("projectModal");
const closeModal = document.getElementById("closeModal");

const modalTitle = document.getElementById("modalTitle");
const modalProblem = document.getElementById("modalProblem");
const modalResearch = document.getElementById("modalResearch");
const modalSolution = document.getElementById("modalSolution");
const modalTools = document.getElementById("modalTools");

document.querySelectorAll(".project-card[data-project]").forEach((card) => {
  card.addEventListener("click", () => {
    const key = card.dataset.project;
    const data = projectData[key];

    modalTitle.textContent = data.title;
    modalProblem.textContent = data.problem;
    modalResearch.textContent = data.research;
    modalSolution.textContent = data.solution;
    modalTools.textContent = data.tools;

    modal.classList.add("active");
  });
});

closeModal.addEventListener("click", () => {
  modal.classList.remove("active");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("active");
  }
});

// PARALLAX BLOB
const blobs = document.querySelectorAll(".blob");

window.addEventListener("mousemove", (e) => {
  const x = e.clientX / window.innerWidth - 0.5;
  const y = e.clientY / window.innerHeight - 0.5;

  blobs.forEach((blob, index) => {
    const speed = (index + 1) * 18;
    blob.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
  });
});