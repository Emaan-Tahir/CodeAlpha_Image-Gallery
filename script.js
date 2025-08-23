document.addEventListener("DOMContentLoaded", () => {
  const images=document.querySelectorAll(".images img");
  const lightbox=document.getElementById("lightbox");
  const lightboxImg=document.getElementById("lightbox-img");
  const closeBtn=document.querySelector(".lightbox .close");
  const prevBtn=document.querySelector(".lightbox .prev");
  const nextBtn=document.querySelector(".lightbox .next");

  let currentIndex=0;
  images.forEach((img, index) => {
    img.addEventListener("click", () => {
      lightbox.style.display="flex";
      lightboxImg.src=img.src;
      currentIndex=index;
    });
  });
  closeBtn.addEventListener("click", () => {
    lightbox.style.display="none";
  });
  prevBtn.addEventListener("click", () => {
    currentIndex=(currentIndex - 1 + images.length) % images.length;
    lightboxImg.src=images[currentIndex].src;
  });

  nextBtn.addEventListener("click", () => {
    currentIndex=(currentIndex + 1) % images.length;
    lightboxImg.src=images[currentIndex].src;
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target===lightbox) {
      lightbox.style.display="none";
    }
  });
  document.addEventListener("keydown", (e) => {
    if (lightbox.style.display === "flex") {
      if (e.key==="ArrowLeft")prevBtn.click();
      if (e.key==="ArrowRight")nextBtn.click();
      if (e.key==="Escape")closeBtn.click();
    }
  });
  const searchInput = document.querySelector(".search-box input");
  searchInput.addEventListener("keyup", () => {
    const query = searchInput.value.toLowerCase();
    images.forEach(img => {
      const altText = img.alt.toLowerCase();
      const fileName = img.src.toLowerCase();
      img.style.display = (altText.includes(query) || fileName.includes(query)) 
        ? "block" : "none";
    });
  });
  const navLinks = document.querySelectorAll(".nav-links a");
  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const filter = link.getAttribute("data-filter").toLowerCase();

      images.forEach(img => {
        const altText = img.alt.toLowerCase();
        img.style.display = (filter === "all" || altText.includes(filter)) 
          ? "block" : "none";
      });

      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    });
  });
  const menuToggle=document.getElementById("menu-toggle");
  const navMenu=document.querySelector(".nav-links");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });
  }
});
