
let images = ["img/images (58).jpeg","img/images (60).jpeg","img/images (61).jpeg","img/images (62).jpeg","img/images (63).jpeg"];
let i = 0;
setInterval(() => {
  document.getElementById("slide").src = images[i];
  i = (i + 1) % images.length;
}, 3000);
