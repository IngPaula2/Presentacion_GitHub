(function () {
  "use strict";

  const slides = Array.from(document.querySelectorAll(".slide"));
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const counter = document.getElementById("counter");
  const dotsContainer = document.getElementById("dots");
  let currentIndex = 0;

  function createDots() {
    const fragment = document.createDocumentFragment();
    slides.forEach((_, index) => {
      const dot = document.createElement("button");
      dot.className = "dot";
      dot.type = "button";
      dot.setAttribute("aria-label", `Ir a diapositiva ${index + 1}`);
      dot.addEventListener("click", () => goToSlide(index));
      fragment.appendChild(dot);
    });
    dotsContainer.appendChild(fragment);
  }

  function updateUI() {
    slides.forEach((slide, index) => {
      slide.classList.toggle("active", index === currentIndex);
    });
    const dots = dotsContainer.querySelectorAll(".dot");
    dots.forEach((dot, index) => dot.classList.toggle("active", index === currentIndex));
    counter.textContent = `${currentIndex + 1} / ${slides.length}`;
  }

  function goToSlide(index) {
    if (index < 0 || index >= slides.length) return;
    currentIndex = index;
    updateUI();
  }

  function nextSlide() {
    goToSlide((currentIndex + 1) % slides.length);
  }

  function prevSlide() {
    goToSlide((currentIndex - 1 + slides.length) % slides.length);
  }

  function addNavigationEvents() {
    document.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") nextSlide();
      if (event.key === "ArrowLeft") prevSlide();
    });
    prevBtn.addEventListener("click", prevSlide);
    nextBtn.addEventListener("click", nextSlide);
  }

  function initParticles() {
    const canvas = document.getElementById("particle-canvas");
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const config = {
      count: 70,
      maxDistance: 140,
      colors: ["#00ff88", "#00cfff", "#ff3cac", "#ffe600"]
    };

    let particles = [];
    let width = 0;
    let height = 0;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      particles = Array.from({ length: config.count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.7,
        vy: (Math.random() - 0.5) * 0.7,
        size: Math.random() * 2 + 1,
        color: config.colors[Math.floor(Math.random() * config.colors.length)]
      }));
    }

    function draw() {
      context.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i += 1) {
        const p1 = particles[i];
        p1.x += p1.vx;
        p1.y += p1.vy;

        if (p1.x <= 0 || p1.x >= width) p1.vx *= -1;
        if (p1.y <= 0 || p1.y >= height) p1.vy *= -1;

        context.beginPath();
        context.arc(p1.x, p1.y, p1.size, 0, Math.PI * 2);
        context.fillStyle = p1.color;
        context.shadowColor = p1.color;
        context.shadowBlur = 12;
        context.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < config.maxDistance) {
            const alpha = 1 - distance / config.maxDistance;
            context.beginPath();
            context.moveTo(p1.x, p1.y);
            context.lineTo(p2.x, p2.y);
            context.strokeStyle = `rgba(0, 207, 255, ${alpha * 0.24})`;
            context.lineWidth = 1;
            context.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize);
    resize();
    draw();
  }

  function init() {
    createDots();
    updateUI();
    addNavigationEvents();
    initParticles();
  }

  init();
})();
