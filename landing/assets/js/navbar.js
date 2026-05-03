// Navbar Toogle
const toggleBtn = document.querySelector(".toggle_btn");
const toggleBtnIcon = document.querySelector(".toggle_btn i");
const dropDownMenu = document.querySelector(".dropdown_menu");

toggleBtn.addEventListener("click", () => {
    dropDownMenu.classList.toggle("open");
    const isOpen = dropDownMenu.classList.contains("open");
    toggleBtnIcon.classList = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
});

let logoLink = document.querySelector(".navbar .logo img");
logoLink.addEventListener("click", () => {
    window.location.href = "/src/index.html";
});


// password visibility
function togglePasswordVisibility() {
    const passwordInput = document.getElementById("passwordInput");
    const showPasswordToggle = document.getElementById("showPasswordToggle");

    if (showPasswordToggle.checked) {
        passwordInput.type = "text";
    } else {
        passwordInput.type = "password";
    }
}

//crad tilt
VanillaTilt.init(document.querySelectorAll(".card"), {
    max: 30,
    speed: 400,
    reset: false,
});

// animate on scroll
AOS.init();

AOS.init({
    disable: function () {
        return window.innerWidth < 840; // disables AOS on screens smaller than 768px
    },
});

// smooth scrool
let exploreScroll = document.querySelector("#Explore-btn");
exploreScroll.addEventListener("click", (event) => {
    document.getElementById("works").scrollIntoView({
        behavior: "smooth",
        block: "start",
    });
});

// faq toogle
function toggleAnswer(element) {
    const answer = element.nextElementSibling;
    const symbol = element.querySelector(".symbol");
    answer.classList.toggle("hidden");

    if (answer.classList.contains("hidden")) {
        symbol.textContent = "+";
    } else {
        symbol.textContent = "−";
    }
}

// gsap
document.addEventListener("DOMContentLoaded", () => {
    const svgs = document.querySelectorAll("#bitcoin svg");

    // First SVG: from bottom
    gsap.from(svgs[0], {
        scale: 0,
        y: 600,
        opacity: 1,
        rotate: 360,
        duration: 2,
        transformOrigin: "50% 50%",
        repeat: 2, // repeats infinitely
        yoyo: true,
    });

    // Second SVG: from top
    gsap.from(svgs[1], {
        y: -600,
        scale: 0,
        opacity: 1,
        rotate: 360,
        duration: 2,
        delay: 0.5, // wait for the first one to finish
        transformOrigin: "50% 50%",
        repeat: 2, // repeats infinitely
        yoyo: true,
    });

    // Third SVG: from center
    gsap.from(svgs[2], {
        scale: 0,
        opacity: 1,
        rotate: 360,
        duration: 2,
        delay: 1, // wait for first + second to finish
        transformOrigin: "50% 50%",
        repeat: 2, // repeats infinitely
        yoyo: true,
    });
});


// logout of user 


