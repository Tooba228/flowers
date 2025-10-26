onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");
    createStars();
    startSparkleEffect();
    clearTimeout(c);
  }, 1000);
};

function createStars() {
  const starsContainer = document.getElementById("stars");
  const starsCount = 100;

  for (let i = 0; i < starsCount; i++) {
    const star = document.createElement("div");
    star.classList.add("star");

    // Random position
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;

    // Random size
    const size = Math.random() * 3;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;

    // Random delay
    star.style.animationDelay = `${Math.random() * 4}s`;

    starsContainer.appendChild(star);
  }
}

function startSparkleEffect() {
  setInterval(() => {
    createSparkle();
  }, 300);
}

function createSparkle() {
  const sparkle = document.createElement("div");
  sparkle.classList.add("sparkle");

  // Random position near flowers
  const x = 30 + Math.random() * 40;
  const y = 40 + Math.random() * 30;

  sparkle.style.left = `${x}%`;
  sparkle.style.top = `${y}%`;

  // Random size
  const size = 1 + Math.random() * 3;
  sparkle.style.width = `${size}px`;
  sparkle.style.height = `${size}px`;

  document.body.appendChild(sparkle);

  // Remove sparkle after animation completes
  setTimeout(() => {
    sparkle.remove();
  }, 3000);
}
