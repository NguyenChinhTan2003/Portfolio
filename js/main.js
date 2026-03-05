// HERO animation

gsap.from(".title", {
    y: -100,
    opacity: 0,
    duration: 1
})

gsap.from(".hero-img", {
    scale: 0,
    duration: 1
})

// CAROUSEL

const track = document.querySelector(".carousel-track")
const next = document.getElementById("next")
const prev = document.getElementById("prev")

let scrollAmount = 0

next.onclick = () => {
    scrollAmount += 300
    track.scrollTo({
        left: scrollAmount,
        behavior: "smooth"
    })
}

prev.onclick = () => {
    scrollAmount -= 300
    track.scrollTo({
        left: scrollAmount,
        behavior: "smooth"
    })
}

// project links

document.querySelectorAll(".project-card").forEach(card => {

    const github = card.dataset.github
    const demo = card.dataset.demo

    card.querySelector(".github").onclick = () => {
        window.open(github)
    }

    card.querySelector(".demo").onclick = () => {
        window.open(demo)
    }

})