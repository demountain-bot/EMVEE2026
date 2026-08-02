// ================================
// COUNTDOWN TIMER
// ================================

const weddingDate = new Date(2026, 7, 29, 10, 0, 0).getTime();

const countdown = setInterval(() => {

    const now = new Date().getTime();

    const distance = weddingDate - now;

    // STOP IF DATE HAS PASSED
    if (distance <= 0) {

        clearInterval(countdown);

        document.getElementById("days").innerHTML = "00";
        document.getElementById("hours").innerHTML = "00";
        document.getElementById("minutes").innerHTML = "00";
        document.getElementById("seconds").innerHTML = "00";

        return;
    }

    // TIME CALCULATIONS
    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );

    // DISPLAY RESULTS
    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;

}, 1000);
// ================================
// SMOOTH SCROLLING
// ================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});


// ================================
// NAVBAR BACKGROUND ON SCROLL
// ================================

const navbar = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background = "rgba(0, 0, 0, 0.9)";

        navbar.style.backdropFilter = "blur(10px)";

    } else {

        navbar.style.background = "transparent";
    }
});


// ================================
// WHATSAPP RSVP FORM
// ================================
const rsvpForm = document.getElementById("rsvpForm");
rsvpForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // GET FORM VALUES
    const name = document.getElementById("name").value;
    const guests = document.getElementById("guests").value;
    

    // WHATSAPP NUMBER
    // Replace with your actual WhatsApp number
    const phoneNumber = "2347031292033";

    // CREATE MESSAGE
    const whatsappMessage =
    `Hello Emmanuel,%0A%0A` +
    `I'm ${name} and I'll be attending your wedding.%0A` +
    `I'll be bringing ${guests} guest(s).`;

    // OPEN WHATSAPP
    const whatsappURL =
        `https://wa.me/${phoneNumber}?text=${whatsappMessage}`;
    window.open(whatsappURL, "_blank");

    rsvpForm.reset();
});


// ================================
// SCROLL REVEAL ANIMATION
// ================================

const revealElements = document.querySelectorAll(
    ".story-card, .detail-card, .schedule-item, .gallery-grid img, .gift-card, .photo-upload-cta"
);

function revealOnScroll() {

    const windowHeight = window.innerHeight;

    revealElements.forEach(element => {

        const elementTop =
            element.getBoundingClientRect().top;

        const revealPoint = 100;

        if (elementTop < windowHeight - revealPoint) {

            element.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);


// ================================
// ACTIVE NAVIGATION LINK
// ================================

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href").includes(current)) {

            link.classList.add("active");
        }
    });
});


// ================================
// GALLERY IMAGE HOVER EFFECT
// ================================

const galleryImages =
    document.querySelectorAll(".gallery-grid img");

galleryImages.forEach(image => {

    image.addEventListener("mouseenter", () => {

        image.style.transform = "scale(1.05)";
    });

    image.addEventListener("mouseleave", () => {

        image.style.transform = "scale(1)";
    });
});

// =====================================
// WELL WISHES SYSTEM
// =====================================

const wishForm = document.getElementById("wishForm");

const wishTrack = document.getElementById("wishTrack");

// SAMPLE DEFAULT WISHES
const defaultWishes = [

    {
        name: "Pascal",
        message: "Wishing you both a lifetime filled with happiness and love."
    },

    {
        name: "Michael",
        message: "Congratulations on your beautiful journey together."
    },

    {
        name: "Adetayo",
        message: "May your marriage be blessed with peace, joy, and endless laughter."
    }

];

// DISPLAY DEFAULT WISHES
defaultWishes.forEach(wish => {

    createWishCard(wish.name, wish.message);
});

// HANDLE FORM SUBMISSION
wishForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name =
        document.getElementById("wishName").value;

    const message =
        document.getElementById("wishMessage").value;

    createWishCard(name, message);

    // RESET FORM
    wishForm.reset();
});

// CREATE WISH CARD FUNCTION
function createWishCard(name, message) {

    const wishCard =
        document.createElement("div");

    wishCard.classList.add("wish-card");

    wishCard.innerHTML = `
        <h3>${name}</h3>
        <p>${message}</p>
    `;

    wishTrack.appendChild(wishCard);
}

// ================================
// PAGE LOAD ANIMATION
// ================================

window.addEventListener("load", () => {

    document.body.classList.add("loaded");
});


// ================================
// CONSOLE MESSAGE
// ================================

console.log(
    "%cEmmanuel & Victoria Wedding Website Loaded Successfully",
    "color: gold; font-size: 16px; font-weight: bold;"
);

const giftBtn = document.getElementById("giftBtn");
const giftDetails = document.getElementById("giftDetails");

giftBtn.addEventListener("click", () => {

    giftDetails.classList.toggle("show");

    if(giftDetails.classList.contains("show")){

        giftBtn.textContent = "Gift Us";

    }else{

        giftBtn.textContent = "Gift Us";

    }

});