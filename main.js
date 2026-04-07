// Sidebar
document.getElementById("menuBtn").onclick = () => {
  document.getElementById("sidebar").classList.toggle("active");
};



window.addEventListener("scroll", () => {
  document.querySelectorAll(".feature").forEach(box => {
    const position = box.getBoundingClientRect().top;
    if (position < window.innerHeight - 100) {
      box.style.opacity = "1";
      box.style.transform = "translateY(0)";
    }
  });
});





const elements = document.querySelectorAll('.fade-in');
window.addEventListener('scroll', () => {
  elements.forEach(el => {
    const position = el.getBoundingClientRect().top;
    const screen = window.innerHeight;
    if (position < screen - 100) {
      el.classList.add('show');
    }
  });
});



function openImage(img) {
  document.getElementById("popup").style.display = "flex";
  document.getElementById("popup-img").src = img.src;
}
function closeImage() {
  document.getElementById("popup").style.display = "none";
}





document.querySelector("form").addEventListener("submit", function(e){
  e.preventDefault();
  let name = this[0].value;
  let parent = this[1].value;
  let phone = this[2].value;
  let message = `New Admission:
Student: ${name}
Parent: ${parent}
Phone: ${phone}`;
  let url = `https://wa.me/265994047333?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
});



window.addEventListener("scroll", () => {
  document.querySelector(".navbar").classList.toggle("scrolled", window.scrollY > 50);
});




const texts = [
  "Best school in town!",
  "My child loves it here!",
  "Highly recommended!"
];
let i = 0;
setInterval(() => {
  i = (i + 1) % texts.length;
  document.getElementById("text").innerText = texts[i];
}, 3000);



// Counters
document.querySelectorAll('.counter').forEach(counter => {
  const update = () => {
    const target = +counter.getAttribute('data-target');
    const count = +counter.innerText;
    const speed = target / 100;
    if(count < target){
      counter.innerText = Math.ceil(count + speed);
      setTimeout(update, 20);
    } else {
      counter.innerText = target;
    }
  };
  update();
});
