
(() => {
  const slides = [...document.querySelectorAll(".ip-hero-slide")];

  if (slides.length === 0) return;

  // Sumber gambar dari folder GitHub
  const images = [
    "assets/images/hero-01.jpeg",
    "assets/images/hero-02.jpeg"
  ];

  let current = 0;
  let timer = null;

  // Pasang gambar pada setiap slide
  slides.forEach((slide, index) => {
    const image = images[index % images.length];

    slide.style.backgroundImage = `url("${image}")`;
    slide.style.backgroundSize = "cover";
    slide.style.backgroundPosition = "center";
  });

  const show = (index) => {
    current = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === current);
    });
  };

  const stop = () => {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  };

  const start = () => {
    stop();
    timer = setInterval(() => {
      show(current + 1);
    }, 5500);
  };

  show(0);
  start();

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });
})();
