document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileNav = document.querySelector(".mobile-nav");
  const backdrop = document.querySelector(".backdrop");
  const closeBtn = document.querySelector(".mobile-nav-close");
  const signupForm = document.querySelector(".signup-section");
  const signupBtns = document.querySelectorAll(".nav__item--cta");

  menuToggle.addEventListener("click", () => {
    mobileNav.classList.add("open");
    backdrop.style.display = "block";
  });

  closeBtn.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    backdrop.style.display = "none";
  });

  signupBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      mobileNav.classList.remove("open");

      signupForm.style.display = "flex";
      backdrop.style.display = "block";
    });
  });

  backdrop.addEventListener("click", () => {
    if (mobileNav.classList.contains("open")) {
      mobileNav.classList.remove("open");
    }
    if (signupForm.style.display === "flex") {
      signupForm.style.display = "none";
    }
    backdrop.style.display = "none";
  });

  const carouselItems = document.querySelectorAll(".carousel-item");
  const dots = document.querySelectorAll(".dot");

  let currentIndex = 0;

  function showItem(index) {
    carouselItems.forEach((item) => item.classList.remove("active"));
    dots.forEach((dot) => dot.classList.remove("active"));

    carouselItems[index].classList.add("active");
    dots[index].classList.add("active");
  }

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      currentIndex = i;
      showItem(currentIndex);
    });
  });

  function showNext() {
    currentIndex = (currentIndex + 1) % carouselItems.length;
    showItem(currentIndex);
  }

  setInterval(showNext, 1000);

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 640) {
      mobileNav.classList.remove("open");
      if (signupForm.style.display == "none") backdrop.style.display = "none";
    }
  });

  const wishlistButtons = document.querySelectorAll(".wishlist-btn");

  wishlistButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("active");
      const icon = btn.querySelector("i");

      if (btn.classList.contains("active")) {
        icon.classList.remove("fa-regular");
        icon.classList.add("fa-solid");
      } else {
        icon.classList.remove("fa-solid");
        icon.classList.add("fa-regular");
      }
    });
  });

  const scrollTopBtn = document.getElementById("scrollTopBtn");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      scrollTopBtn.style.display = "flex";
    } else {
      scrollTopBtn.style.display = "none";
    }
  });

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  const address = document.getElementById("address");

  // Example: FashionHub store coordinates (you can replace with yours)
  const storeLatitude = 17.385;
  const storeLongitude = 78.4867;

  address.addEventListener("click", () => {
    window.open(
      `https://www.google.com/maps?q=${storeLatitude},${storeLongitude}`,
      "_blank"
    );
  });

  function showError(error) {
    switch (error.code) {
      case error.PERMISSION_DENIED:
        alert("User denied the request for Geolocation.");
        break;
      case error.POSITION_UNAVAILABLE:
        alert("Location information is unavailable.");
        break;
      case error.TIMEOUT:
        alert("The request to get user location timed out.");
        break;
      default:
        alert("An unknown error occurred.");
        break;
    }
  }
});
