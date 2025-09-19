const textContainer = document.querySelector('.text-container');
const outlined = document.querySelectorAll('.outlined');
const repetition = 12;

// https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/
let mm = gsap.matchMedia();

mm.add({
    isMobile: '(max-width: 500px)',
    isTablet: '(min-width: 501px) and (max-width: 768px)',
    isDesktop: '(min-width: 769px)',
    noReducedMotion: '(prefers-reduced-motion: no-preference)'

}, (context) => {
    let { isMobile, isTablet, isDesktop, noReducedMotion} = context.conditions;

    if(noReducedMotion) {

        generateTitles()

        // duplicate content for infinite scrolling
        textContainer.innerHTML += textContainer.innerHTML;

        // GSAP animation
        gsap.to(textContainer, {
            xPercent: -50,
            ease: 'none',
            duration: 15,
            repeat: -1
        });
    } else {
        //add centered class
        document.querySelector('.text-wrapper').classList.add('centered')
    }
})

function generateTitles() {
    for(i = 0; i < repetition; i++) {
        const title = document.createElement('h2')
        title.classList.add('outlined')
        title.innerText = 'Projects'
        textContainer.appendChild(title)
    }
    return true
}