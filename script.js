/* =========================
   BUTTON HOVER EFFECTS
========================= */

const primaryBtn = document.querySelector(".primary-btn");
const secondaryBtn = document.querySelector(".secondary-btn");
const workScrollBtn = document.querySelector(".work-scroll-btn");

if (primaryBtn) {
  primaryBtn.addEventListener("mouseenter", () => {
    primaryBtn.style.transform = "translateY(-4px) scale(1.02)";
  });

  primaryBtn.addEventListener("mouseleave", () => {
    primaryBtn.style.transform = "translateY(0px) scale(1)";
  });
}

if (secondaryBtn) {
  secondaryBtn.addEventListener("mouseenter", () => {
    secondaryBtn.style.transform = "translateY(-4px)";
  });

  secondaryBtn.addEventListener("mouseleave", () => {
    secondaryBtn.style.transform = "translateY(0px)";
  });
}

if (workScrollBtn) {
  workScrollBtn.addEventListener("click", () => {
    const workSection = document.querySelector("#work");

    if (workSection) {
      workSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
}


/* =========================
   PORTFOLIO VIDEO HOVER
========================= */

const videoCards = document.querySelectorAll(".video-card");

videoCards.forEach((card) => {
  const video = card.querySelector("video");
  const button = card.querySelector(".play-btn");

  if (!video) return;

  card.addEventListener("mouseenter", () => {
    video.play().catch(() => {});
    if (button) button.textContent = "❚❚";
  });

  card.addEventListener("mouseleave", () => {
    video.pause();
    video.currentTime = 0;
    if (button) button.textContent = "▶";
  });
});


/* =========================
   CREATOR SLIDER
========================= */

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dots span");

const creatorImage = document.getElementById("creatorImage");
const creatorName = document.getElementById("creatorName");
const creatorSubs = document.getElementById("creatorSubs");

const leftBtn = document.querySelector(".left-btn");
const rightBtn = document.querySelector(".right-btn");

const creators = [
  {
    name: "Daniel Iles",
    subs: "829K+ YOUTUBE SUBSCRIBERS",
    image: "images/creator1.jpg"
  },
  {
    name: "Alex Carter",
    subs: "1.2M+ INSTAGRAM FOLLOWERS",
    image: "images/creator2.jpg"
  },
  {
    name: "Sarah Vision",
    subs: "640K+ TIKTOK FOLLOWERS",
    image: "images/creator3.jpg"
  }
];

let current = 0;

function pauseAllCreatorVideos() {
  slides.forEach((slide) => {
    const video = slide.querySelector("video");

    if (video) {
      video.pause();
      video.currentTime = 0;
    }

    const button = slide.querySelector(".play-btn");
    if (button) button.textContent = "▶";
  });
}

function updateSlider() {
  if (!slides.length) return;

  slides.forEach((slide, index) => {
    slide.classList.remove("active-slide");

    if (dots[index]) {
      dots[index].classList.remove("active-dot");
    }
  });

  slides[current].classList.add("active-slide");

  if (dots[current]) {
    dots[current].classList.add("active-dot");
  }

  if (creatorImage && creators[current]) {
    creatorImage.src = creators[current].image;
  }

  if (creatorName && creators[current]) {
    creatorName.innerText = creators[current].name;
  }

  if (creatorSubs && creators[current]) {
    creatorSubs.innerText = creators[current].subs;
  }

  pauseAllCreatorVideos();
}

slides.forEach((slide) => {
  const video = slide.querySelector("video");
  const button = slide.querySelector(".play-btn");

  if (!video) return;

  slide.addEventListener("mouseenter", () => {
    video.play().catch(() => {});
    if (button) button.textContent = "❚❚";
  });

  slide.addEventListener("mouseleave", () => {
    video.pause();
    video.currentTime = 0;
    if (button) button.textContent = "▶";
  });
});

if (rightBtn) {
  rightBtn.addEventListener("click", () => {
    current++;

    if (current >= slides.length) {
      current = 0;
    }

    updateSlider();
  });
}

if (leftBtn) {
  leftBtn.addEventListener("click", () => {
    current--;

    if (current < 0) {
      current = slides.length - 1;
    }

    updateSlider();
  });
}

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    current = index;
    updateSlider();
  });
});

updateSlider();


/* =========================
   CINEMA ORG SLIDER
========================= */

const cardsOrg = document.querySelectorAll(".card-org");
const nextBtnOrg = document.querySelector(".next-btn-org");
const prevBtnOrg = document.querySelector(".prev-btn-org");

let currentOrg = 0;

function pauseAllOrgVideos() {
  cardsOrg.forEach((card) => {
    const video = card.querySelector("video");

    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  });
}

function updateSliderOrg() {
  if (!cardsOrg.length) return;

  cardsOrg.forEach((card, index) => {
    card.classList.remove(
      "active-org",
      "prev-org",
      "next-org",
      "hide-org"
    );

    if (index === currentOrg) {
      card.classList.add("active-org");
    } else if (index === (currentOrg + 1) % cardsOrg.length) {
      card.classList.add("next-org");
    } else if (index === (currentOrg - 1 + cardsOrg.length) % cardsOrg.length) {
      card.classList.add("prev-org");
    } else {
      card.classList.add("hide-org");
    }
  });

  pauseAllOrgVideos();
}

cardsOrg.forEach((card) => {
  const video = card.querySelector("video");

  if (!video) return;

  card.addEventListener("mouseenter", () => {
    if (
      card.classList.contains("active-org") ||
      card.classList.contains("next-org") ||
      card.classList.contains("prev-org")
    ) {
      video.play().catch(() => {});
    }
  });

  card.addEventListener("mouseleave", () => {
    video.pause();
  });
});

if (nextBtnOrg) {
  nextBtnOrg.addEventListener("click", () => {
    currentOrg++;

    if (currentOrg >= cardsOrg.length) {
      currentOrg = 0;
    }

    updateSliderOrg();
  });
}

if (prevBtnOrg) {
  prevBtnOrg.addEventListener("click", () => {
    currentOrg--;

    if (currentOrg < 0) {
      currentOrg = cardsOrg.length - 1;
    }

    updateSliderOrg();
  });
}

updateSliderOrg();