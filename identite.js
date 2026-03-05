/* ===== CAROUSEL 1 ===== */
const images1 = [
  "image/visuel01.png",
  "image/visuel022.png",
  "image/visuel03.png",
  "image/visuel04.png",
  "image/visuel05.png",
  "image/visuel06.png",
  "image/visuel07.png",
  "image/visuel08.png"
];

let index1 = 0;

const img1 = document.getElementById("carousel-img");
const prev1 = document.getElementById("prev");
const next1 = document.getElementById("next");

prev1.addEventListener("click", () => {
  index1 = (index1 - 1 + images1.length) % images1.length;
  img1.src = images1[index1];
});

next1.addEventListener("click", () => {
  index1 = (index1 + 1) % images1.length;
  img1.src = images1[index1];
});

/* ===== CAROUSEL 2 ===== */
const images2 = [
  "image/hevah01.png",
  "image/hevah02.png",
  "image/hévah03.png",
  "image/hevah04.png",
  "image/hevah05.png",
  "image/hevah06.png",
  "image/hevah07.png",
  "image/hevah 08.png",
  "image/hevah09.png",
  "image/hevah10.png",
  "image/hevah11.png",
  "image/hevah12.png"
];

let index2 = 0;

const img2 = document.getElementById("carousel-img2");
const prev2 = document.getElementById("prev2");
const next2 = document.getElementById("next2");

prev2.addEventListener("click", () => {
  index2 = (index2 - 1 + images2.length) % images2.length;
  img2.src = images2[index2];
});

next2.addEventListener("click", () => {
  index2 = (index2 + 1) % images2.length;
  img2.src = images2[index2];
});

/* ===== CAROUSEL 3 ===== */
const images3 = [
  "image/magazine01.png",
  "image/magazine03.png",
  "image/Magazine02.png",
  "image/magazine04.png",
  "image/magazine06.png",
  "image/magazine05.png",
 
];

let index3 = 0;

const img3 = document.getElementById("carousel-img3");
const prev3 = document.getElementById("prev3");
const next3 = document.getElementById("next3");

prev3.addEventListener("click", () => {
  index3 = (index3 - 1 + images3.length) % images3.length;
  img3.src = images3[index3];
});

next3.addEventListener("click", () => {
  index3 = (index3 + 1) % images3.length;
  img3.src = images3[index3];
});


/* ===== CAROUSEL 4 ===== */
const images4 = [
  "image/vynile01.png",
  "image/vynile02.png",
  "image/vynile03.png",
 
 
];

let index4 = 0;

const img4 = document.getElementById("carousel-img4");
const prev4 = document.getElementById("prev4");
const next4 = document.getElementById("next4");

prev4.addEventListener("click", () => {
  index4 = (index4 - 1 + images4.length) % images4.length;
  img4.src = images4[index4];
});

next4.addEventListener("click", () => {
  index4 = (index4 + 1) % images4.length;
  img4.src = images4[index4];
});

/* ===== CAROUSEL 5 ===== */
const images5 = [
  "image/coffe 01.jpg",
  "image/coffee 02.jpg",
  "image/post 1 (1).jpg",
  "image/mock cof.jpg",
  
  
 
 
];

let index5 = 0;

const img5 = document.getElementById("carousel-img5");
const prev5 = document.getElementById("prev5");
const next5 = document.getElementById("next5");

prev5.addEventListener("click", () => {
  index5 = (index5 - 1 + images5.length) % images5.length;
  img5.src = images5[index5];
});

next5.addEventListener("click", () => {
  index5 = (index5 + 1) % images5.length;
  img5.src = images5[index5];
});
/* ===== CAROUSEL 6 ===== */
const images6 = [
  "image/maraude c_plan de travail 1.jpg",
  "image/maraude c-02.jpg",
  "image/maraude c-03.jpg",
  "image/maraude c-04.jpg",
  "image/maraude c-05.jpg",
  "image/maraude c-06.jpg",
  "image/dump01.png",
  "image/dump02.png",
  
];

let index6 = 0;

const img6 = document.getElementById("carousel-img6");
const prev6 = document.getElementById("prev6");
const next6 = document.getElementById("next6");

prev6.addEventListener("click", () => {
  index6 = (index6 - 1 + images6.length) % images6.length;
  img6.src = images6[index6];
});

next6.addEventListener("click", () => {
  index6 = (index6 + 1) % images6.length;
  img6.src = images6[index6];
});