// Welcome Message
window.addEventListener("load", () => {
  console.log("Welcome to Mustakim Talukdar's Website");
});

// Button Click Animation
const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {
  button.addEventListener("click", function() {
    
    this.style.transform = "scale(0.95)";
    
    setTimeout(() => {
      this.style.transform = "scale(1)";
    }, 150);
    
  });
});

// Card Animation
const card = document.querySelector(".card");

document.addEventListener("mousemove", (e) => {
  
  let x = (window.innerWidth / 2 - e.pageX) / 40;
  let y = (window.innerHeight / 2 - e.pageY) / 40;
  
  card.style.transform =
    `rotateY(${x}deg) rotateX(${-y}deg)`;
  
});

document.addEventListener("mouseleave", () => {
  
  card.style.transform =
    "rotateY(0deg) rotateX(0deg)";
  
});