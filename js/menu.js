const hamburger=document.querySelector(".hamburger");
const sidebar=document.querySelector(".sidebar");
const closesidebar=document.querySelector(".close-sidebar");

hamburger.addEventListener("click", (e) => {
    sidebar.style.display='flex';
});

closesidebar.addEventListener("click", (e) =>{
    sidebar.style.display='none';
});
