const sidebar = document.getElementById("sidebar");

const overlay = document.getElementById("overlay");

function toggleMenu(){

    sidebar.classList.toggle("active");

    overlay.classList.toggle("active");
}