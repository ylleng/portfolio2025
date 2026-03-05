document.addEventListener("DOMContentLoaded", () => {
  const images = [
    "image/wb05.png",
    "image/wb06.png",
    "image/wb07.png",
    "image/wb08.png"
  ];

  let index = 0;

  const img = document.getElementById("carousel-img");
  const prev = document.getElementById("prev");
  const next = document.getElementById("next");

  if (!img || !prev || !next) return;

  prev.addEventListener("click", () => {
    index = (index - 1 + images.length) % images.length;
    img.src = images[index];
  });

  next.addEventListener("click", () => {
    index = (index + 1) % images.length;
    img.src = images[index];
  });
});
