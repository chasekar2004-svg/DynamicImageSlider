// Dynamic image list
const imageList = [
  "https://picsum.photos/id/1015/600/350",
  "https://picsum.photos/id/1016/600/350",
  "https://picsum.photos/id/1018/600/350",
  "https://picsum.photos/id/1020/600/350"
];

const slidesContainer = document.getElementById("slides");

// Load images dynamically
imageList.forEach(src => {
  const img = document.createElement("img");
  img.src = src;
  slidesContainer.appendChild(img);
});

let index = 0;

function showSlide() {
  slidesContainer.style.transform = `translateX(${-index * 600}px)`;
}

function nextSlide() {
  index = (index + 1) % imageList.length;
  showSlide();
}

function prevSlide() {
  index = (index - 1 + imageList.length) % imageList.length;
  showSlide();
}

// Auto Slide every 3 seconds
setInterval(nextSlide, 3000);
