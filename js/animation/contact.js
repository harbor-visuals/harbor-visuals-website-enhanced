// https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/
let mm = gsap.matchMedia();

mm.add({
    isMobile: '(max-width: 500px)',
    isTablet: '(min-width: 501px) and (max-width: 768px)',
    isDesktop: '(min-width: 769px)',
    noReducedMotion: '(prefers-reduced-motion: no-preference)'

}, (context) => {
    let { isMobile, isTablet, isDesktop, noReducedMotion} = context.conditions;

    // footer
    if(noReducedMotion){
        const scrollTl4 = gsap.timeline({
            scrollTrigger: {
                trigger: 'footer',
                // markers: {startColor: 'green', endColor: 'red'},
                scrub: 1,
                end: '40% 70%',
                start: '10% 90%'
            }
        })
        
        scrollTl4.fromTo('footer ul , footer img', {
            x: 0,
            autoAlpha: 0,
        }, {
            x: 10,
            autoAlpha: 1
        }) 
    } 
})
