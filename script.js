
const modeBtn = document.getElementById("mode-btn");
const logo = document.getElementById("logo");
const img1 = document.getElementById("img1");
const img2 = document.getElementById("img2");


const sunIcon = `
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" 
viewBox="0 0 24 24" fill="none" stroke="currentColor" 
stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path stroke="none" d="M0 0h24v24H0z" fill="none"/>
<path d="M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"/>
<path d="M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7"/>
</svg>`;


const moonIcon = `
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" 
viewBox="0 0 24 24" fill="currentColor">
<path stroke="none" d="M0 0h24v24H0z" fill="none"/>
<path d="M12 1.992a10 10 0 1 0 9.236 13.838c.341 -.82 -.476 -1.644 -1.298 -1.31a6.5 6.5 0 0 1 -6.864 -10.787l.077 -.08c.551 -.63 .113 -1.653 -.758 -1.653h-.266l-.068 -.006l-.06 -.002z"/>
</svg>`;

function toggleTheme() {
    if (document.body.classList.contains("dark")) {

        document.body.classList.remove("dark");
        localStorage.setItem("theme", "light");

        modeBtn.innerHTML = moonIcon;
        logo.src = "assets/images/futurepath_logo.png";

        img1.src = "assets/images/img1.png";
        img2.src = "assets/images/img2.png";

    } else {
  
        document.body.classList.add("dark");
        localStorage.setItem("theme", "dark");

        modeBtn.innerHTML = sunIcon;
        logo.src = "assets/images/futurepath_logo_white.png";

        img1.src = "assets/images/girl22.png";
        img2.src = "assets/images/path2-dark.png";
    }
}

window.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark");
        modeBtn.innerHTML = sunIcon;
        logo.src = "assets/images/futurepath_logo_white.png";

        img1.src = "assets/images/girl22.png";
        img2.src = "assets/images/path2-dark.png";

    } else {
        modeBtn.innerHTML = moonIcon;

        img1.src = "assets/images/img1.png";
        img2.src = "assets/images/img2.png";
    }
});