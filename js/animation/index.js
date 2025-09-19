gsap.registerPlugin(TextPlugin)
gsap.registerPlugin(ScrollTrigger) 

// https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/
let mm = gsap.matchMedia();

mm.add({
    isMobile: '(max-width: 500px)',
    isTablet: '(min-width: 501px) and (max-width: 768px)',
    isDesktop: '(min-width: 769px)',
    noReducedMotion: '(prefers-reduced-motion: no-preference)'

}, (context) => {
    let { isMobile, isTablet, isDesktop, noReducedMotion} = context.conditions;

    // slogan
    if(noReducedMotion) {
        const titleTl = gsap.timeline();
        titleTl.to(".yellow", {
            delay: 0.5,
            ease: 'none',
            text: "LIGHTING" ,
            duration: 0.6
        });

        titleTl.to(".white1", {
            ease: 'none',
            text: " YOUR" 
        });

        titleTl.to(".red", {
            ease: 'none',
            text: " PATH" 
        });

        titleTl.to(".white2", {
            ease: 'none',
            text: " TO" 
        });

        titleTl.to(".blue", {
            ease: 'none',
            text: " CREATIVE",
            duration: 0.6
        });

        titleTl.to(".white3", {
            ease: 'none',
            text: " SOLUTIONS",
            duration: 0.8
        })
    } else {
        // text is directly added in HTML
        document.querySelector('.slogan').innerHTML = '<span class="yellow">Lighting</span> your <span class="red">path</span> to <span class="blue">creative</span> solutions'
    }

    // services
    if(noReducedMotion) {
        const scrollTl = gsap.timeline({
            scrollTrigger: {
                trigger: '.services',
                // markers: {startColor: 'green', endColor: 'red'},
                scrub: 1,
                start: () => {
                    if(isMobile){
                        // console.log('mobile')
                        return '5% 90%'
                    } else if(isTablet){
                        // console.log('tablet')
                        return '10% 90%'
                    } else if(isDesktop){
                        // console.log('desktop')
                        return '30% 90%'
                    }
                },
                end: () => {
                    if(isMobile){
                        // console.log('mobile')
                        return '90% 55%'
                    } else if(isTablet){
                        // console.log('tablet')
                        return '90% 55%'
                    } else if(isDesktop){
                        // console.log('desktop')
                        return '55% 55%'
                    }
                },
            }
        })

        scrollTl.fromTo('.service-tile img', {
            y: 50,
            autoAlpha: 0,
        }, {
            y: 0,
            autoAlpha: 1,
            stagger: 1
        })
    }

    // about
    if(noReducedMotion){
        const aboutTl = gsap.timeline({
            scrollTrigger: {
                trigger: '.about',
                // markers: {startColor: 'green', endColor: 'red'},
                scrub: 1,
                start: () => {
                    if(isMobile){
                        // console.log('mobile')
                        return '20% 70%'
                    } else if(isTablet){
                        // console.log('tablet')
                        return '20% 90%'
                    } else if(isDesktop){
                        // console.log('desktop')
                        return '20% 90%'
                    }
                },
                end: () => {
                    if(isMobile){
                        // console.log('mobile')
                        return '60% 50%'
                    } else if(isTablet){
                        // console.log('tablet')
                        return '20% 50%'
                    } else if(isDesktop){
                        // console.log('desktop')
                        return '50% 50%'
                    }
                }
            }
        })
    
        aboutTl.fromTo('.about img, .about > div', {
            y: 50,
            autoAlpha: 0,
        }, {
            y: 0,
            autoAlpha: 1
        })
    }

    // address
    if(noReducedMotion) {
        const scrollTl3 = gsap.timeline({
            scrollTrigger: {
                trigger: '.address',
                // markers: {startColor: 'green', endColor: 'red'},
                scrub: 1,
                start: () => {
                    if(isMobile){
                        // console.log('mobile')
                        return '60% 90%'
                    } else if(isTablet){
                        // console.log('tablet')
                        return '50% 90%'
                    } else if(isDesktop){
                        // console.log('desktop')
                        return '30% 90%'
                    }
                },
                end: () => {
                    if(isMobile){
                        // console.log('mobile')
                        return '80% 50%'
                    } else if(isTablet){
                        // console.log('tablet')
                        return '80% 50%'
                    } else if(isDesktop){
                        // console.log('desktop')
                        return '45% 50%'
                    }
                }  
            }
        })

        scrollTl3.fromTo('.address > div', {
            scale: 0,
            autoAlpha: 0,
        }, {
            scale: 1,
            autoAlpha: 1
        })
    }

    // footer
    if(noReducedMotion) {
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