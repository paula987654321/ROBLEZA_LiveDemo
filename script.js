document.addEventListener("DOMContentLoaded", () => {
  // --------------------------
  // Fade in entire body
  // --------------------------
  document.body.style.opacity = 0;
  setTimeout(() => {
    document.body.style.transition = "opacity 0.8s";
    document.body.style.opacity = 1;
  }, 100);

  // --------------------------
  // Hamburger menu toggle
  // --------------------------
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('nav ul');
  hamburger?.addEventListener('click', () => {
    navMenu.classList.toggle('show');
  });

  // --------------------------
  // About Page - Skills Animation
  // --------------------------
  const skillFills = document.querySelectorAll(".skill-fill");
  skillFills.forEach((fill, index) => {
    const width = fill.getAttribute("data-skill");
    setTimeout(() => {
      fill.style.transition = "width 1.2s ease-in-out";
      fill.style.width = width;
    }, index * 400);
  });

  // --------------------------
  // Projects Page - Card Animation
  // --------------------------
  const cards = document.querySelectorAll('.project-card');
  if(cards.length > 0) {
    cards.forEach((card, i) => {
      setTimeout(() => card.style.animation = 'zoom 0.8s ease forwards', i * 200);
    });
  }

  // --------------------------
  // Projects Page - Modal Functionality
  // --------------------------
  const modal = document.getElementById("projectModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");

  // Create an img element inside modal if not already in HTML
  let modalImg = document.createElement("img");
  modalImg.style.maxWidth = "100%";
  modalImg.style.height = "auto";
  modalImg.style.marginBottom = "15px";
  modalImg.style.borderRadius = "12px";
  modalImg.style.objectFit = "contain";
  const modalContent = modal.querySelector(".modal-content");
  modalContent.insertBefore(modalImg, modalTitle);

  const closeBtn = modal.querySelector(".close");

  cards.forEach(card => {
    card.addEventListener("click", () => {
      modalTitle.textContent = card.getAttribute("data-title");
      modalDesc.textContent = card.getAttribute("data-desc");

      // Use full image src if provided, else fallback to card img
      const fullImgSrc = card.getAttribute("data-fullimg") || card.querySelector("img").src;
      modalImg.src = fullImgSrc;

      modal.style.display = "block";
      modal.classList.add("show");
    });
  });

  closeBtn?.addEventListener("click", () => {
    modal.classList.remove("show");
    setTimeout(() => modal.style.display = "none", 300);
  });

  window.addEventListener("click", (e) => {
    if(e.target == modal) {
      modal.classList.remove("show");
      setTimeout(() => modal.style.display = "none", 300);
    }
  });

  // --------------------------
  // Contact Page - Animation
  // --------------------------
  const contactCard = document.querySelector('.contact-card');
  if(contactCard) {
    contactCard.style.animation = 'fadeIn 1s ease forwards';
  }

  // --------------------------
  // Contact Page - Form Submission
  // --------------------------
  document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if(contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Show sending message
      formStatus.textContent = "Sending...";
      formStatus.style.color = "#5a331f";

      setTimeout(() => {
        formStatus.textContent = "Message sent successfully!";
        formStatus.style.color = "#c79a6a";

        contactForm.reset(); // clear form
      }, 1000);
    });
  }
});
});