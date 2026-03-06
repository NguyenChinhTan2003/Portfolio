// =======================
// HERO ANIMATION (GSAP)
// =======================

gsap.from(".title", {
    y: -100,
    opacity: 0,
    duration: 1
})



gsap.from(".hero p", {
    y: 30,
    opacity: 0,
    duration: 1,
    delay: 0.6
})

gsap.from(".btn", {
    y: 30,
    opacity: 0,
    duration: 1,
    delay: 0.9
})


// =======================
// 3D PROJECT CARD
// =======================

VanillaTilt.init(document.querySelectorAll(".project-card"), {
    max: 15,
    speed: 400,
    glare: true,
    "max-glare": 0.25
})


// =======================
// HERO PARALLAX
// =======================

document.addEventListener("mousemove", (e) => {

    const x = (window.innerWidth / 2 - e.pageX) / 40
    const y = (window.innerHeight / 2 - e.pageY) / 40

    const hero = document.querySelector(".hero-img")

    if (hero) {
        hero.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`
    }

})


// =======================
// SCROLL REVEAL
// =======================

ScrollReveal().reveal('.hero-text', {
    distance: '60px',
    duration: 1200,
    origin: 'left'
})

ScrollReveal().reveal('.hero-img', {
    distance: '60px',
    duration: 1200,
    origin: 'right'
})

ScrollReveal().reveal('.project-card', {
    distance: '60px',
    duration: 1000,
    interval: 200,
    origin: 'bottom'
})

ScrollReveal().reveal('#about', {
    distance: '60px',
    duration: 1000,
    origin: 'bottom'
})

ScrollReveal().reveal('#contact', {
    distance: '60px',
    duration: 1000,
    origin: 'bottom'
})


// =======================
// CURSOR GLOW EFFECT
// =======================

const cursor = document.querySelector(".cursor")

if (cursor) {

    document.addEventListener("mousemove", (e) => {

        cursor.style.left = e.clientX + "px"
        cursor.style.top = e.clientY + "px"

    })

}