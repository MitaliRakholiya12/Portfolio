const navs  = document.querySelectorAll('.nav-list li');
const cube  = document.querySelector('.box');
const sections = document.querySelectorAll('.section');


const resumeLists = document.querySelectorAll('.resume-list');
const resumeBoxs = document.querySelectorAll('.resume-box');


//navbar actions and all section along with cube rotation when navbar is clicked
navs.forEach((nav, idx) => {
    nav.addEventListener('click', () => {
        document.querySelector('.nav-list li.active').classList.remove('active');
        nav.classList.add('active');

        cube.style.transform = `rotateY(${idx * -90}deg)`;

        document.querySelector('.section.active').classList.remove('active');
        sections[idx].classList.add('active');

        const array = Array.from(sections);
        const arrSecs = array.slice(1, -1); //only requires indexes 1,2,3 or does not require start and end indexes
        arrSecs.forEach(arrSec => {
            if (arrSec.classList.contains('active')){
                sections[4].classList.add('action-contact');
            }
        });
        if (sections[0].classList.contains('active')){
            sections[4].classList.remove('action-contact');
        }
    });
});

//resume section when clicking tab-list
resumeLists.forEach((list, idx) => {
    list.addEventListener('click', () => {
        document.querySelector('.resume-list.active').classList.remove('active');
        list.classList.add('active');

         document.querySelector('.resume-box.active').classList.remove('active');
        resumeBoxs[idx].classList.add('active');
    });
});

//visibility for contact section when reloading (cube reloading animation)
setTimeout(() => {
    sections[4].classList.remove('active');
}, 1500);

// Initialize EmailJS
(function () {
    emailjs.init("wozxL2Vy-VMx722W5");
})();


document.addEventListener("DOMContentLoaded", function () {

    if (typeof emailjs === "undefined") {
        console.error("EmailJS not loaded ❌");
        return;
    }

    emailjs.init("wozxL2Vy-VMx722W5");

    const form = document.getElementById("contact-form");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        emailjs.sendForm(
           "service_o5luxie",
            "template_scxedei",
            "#contact-form"
        )
        .then(() => {
            alert("Message sent successfully ✅");
            form.reset();
        })
        .catch(err => {
            console.error("EmailJS Error:", err);
            alert("Failed to send message ❌");
        });
    });
});
