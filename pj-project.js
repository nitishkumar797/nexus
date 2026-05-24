let currentSlide = 0;

const slide = document.querySelectorAll('.slide')
const indicator = document.querySelectorAll('.indicator')


let autoSlideInterval; 


function showSlide(n) {
    slide.forEach(slide => slide.classList.remove('active'))
    indicator.forEach(indicator => indicator.classList.remove('active'))

    currentSlide = (n + slide.length) % slide.length
    
    slide[currentSlide].classList.add('active')
    indicator[currentSlide].classList.add('active')


}


function nextSlide() {
    showSlide(currentSlide + 1)

    resetAutoSlide()
}

function prevSlide() {
    showSlide(currentSlide - 1)

    resetAutoSlide()
}

function autoSlide() {
    autoSlideInterval = setInterval(() => {
        nextSlide()

    }, 3000)
}

function resetAutoSlide() {
    clearInterval(autoSlideInterval)
    autoSlide();
}

autoSlide()

let slideindicator= document.querySelector(".slider-container")

slideContainer.addEventListener('mouseenter', () => {
    clearInterval(autoSlideInterval)
})

slideContainer.addEventListener('mouseleave', () => {
    autoSlide()
})