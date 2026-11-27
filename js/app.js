const menuIconToggle=document.getElementById("menuToggleIcon");
const menuTopLine=document.getElementById("menuTopLine");
const menuMidLine=document.getElementById("menuMidLine");
const menuBottomLine=document.getElementById("menuBottomLine");
const navBar=document.getElementById("topNav");

menuIconToggle.addEventListener("click", (e) => {
    if(menuIconToggle.classList.contains("openMenu")){
        // remove the animation classes
        menuIconToggle.classList.remove("openMenu");
        navBar.classList.remove("responsive");
        menuTopLine.classList.remove("openMenuTopLine");
        menuMidLine.classList.remove("openMenuMidLine");
        menuBottomLine.classList.remove("openMenuBottomLine");
    }
    else{
        // add the animation classes
        menuIconToggle.classList.add("openMenu");
        navBar.classList.add("responsive");
        menuTopLine.classList.add("openMenuTopLine");
        menuMidLine.classList.add("openMenuMidLine");
        menuBottomLine.classList.add("openMenuBottomLine");
    }
});

document.addEventListener("DOMContentLoaded", () => {
  const element = document.querySelector(".card");

  let angle = 0;
  const rotateGradient = () => {
    angle = (angle + 1) % 360; // Increment angle and keep it within 0-360
    element.style.setProperty("--gradient-angle", `${angle}deg`);
    requestAnimationFrame(rotateGradient); // Smooth animation loop
  };

  rotateGradient(); // Start the animation
});