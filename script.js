/* ==========================
MOBILE MENU
========================== */

const menuToggle = document.querySelector(".menu-toggle");
const navBar = document.querySelector(".Nav-Bar");

if(menuToggle && navBar){

    menuToggle.addEventListener("click", () => {
        navBar.classList.toggle("active");
    });

}

/* ==========================
SMOOTH SCROLL
========================== */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e){

        const targetId = this.getAttribute("href");

        if(targetId !== "#"){

            e.preventDefault();

            const target =
            document.querySelector(targetId);

            if(target){

                target.scrollIntoView({
                    behavior:"smooth"
                });

            }
        }
    });

});

/* ==========================
STICKY HEADER
========================== */

window.addEventListener("scroll", () => {

    const header =
    document.querySelector(".header-section");

    if(!header) return;

    if(window.scrollY > 100){

        header.classList.add("sticky");

    }else{

        header.classList.remove("sticky");

    }

});

/* ==========================
NEWSLETTER FORM
========================== */

const subscribeForm =
document.querySelector(".subscribe-form");

if(subscribeForm){

    subscribeForm.addEventListener("submit",(e)=>{

        e.preventDefault();

        alert("Thank you for subscribing!");

        subscribeForm.reset();

    });

}

/* ==========================
CONTACT FORM
========================== */

const contactForm =
document.querySelector(".contact-form");

if(contactForm){

    contactForm.addEventListener("submit",(e)=>{

        e.preventDefault();

        alert("Message sent successfully!");

        contactForm.reset();

    });

}

/* ==========================
SERVICES ANIMATION
========================== */

const serviceCards =
document.querySelectorAll(".service-card");

window.addEventListener("scroll", () => {

    serviceCards.forEach(card => {

        const cardTop =
        card.getBoundingClientRect().top;

        if(cardTop < window.innerHeight - 100){

            card.classList.add("show");

        }

    });

});

/* ==========================
BACK TO TOP BUTTON
========================== */

const topBtn =
document.getElementById("topBtn");

if(topBtn){

    window.addEventListener("scroll", () => {

        if(window.scrollY > 300){

            topBtn.style.display = "block";

        }else{

            topBtn.style.display = "none";

        }

    });

    topBtn.addEventListener("click", () => {

        window.scrollTo({
            top:0,
            behavior:"smooth"
        });

    });

}