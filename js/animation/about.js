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

    // follow
    if(noReducedMotion){
        const followTl = gsap.timeline({
            scrollTrigger: {
                trigger: '.follow',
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
    
        followTl.fromTo('.follow img, .follow > div', {
            y: 50,
            autoAlpha: 0,
        }, {
            y: 0,
            autoAlpha: 1
        })
    }
    
    // image
    if(noReducedMotion){
        const imageTl = gsap.timeline({
            scrollTrigger: {
                trigger: '.quote',
                // markers: {startColor: 'pink', endColor: 'red'},
                scrub: 1,
                start: () => {
                    if(isMobile){
                        // console.log('mobile')
                        return '20% 50%'
                    } else if(isTablet){
                        // console.log('tablet')
                        return '20% 55%'
                    } else if(isDesktop){
                        // console.log('desktop')
                        return '-20% 45%'
                    }
                }, 
                end: () => {
                    if(isMobile){
                        // console.log('mobile')
                        return '80% 60%'
                    } else if(isTablet){
                        // console.log('tablet')
                        return '70% 60%'
                    } else if(isDesktop){
                        // console.log('desktop')
                        return '70% 70%'
                    }
                }
            }
        })
    
        imageTl.fromTo('.quote img', {
            x: 10,
            autoAlpha: 0,
        }, {
            x: 0,
            autoAlpha: 1
        })
    }
    
    // slogan
    if(noReducedMotion){
        const sloganTl = gsap.timeline({
            scrollTrigger: {
                trigger: '.quote',
                // markers: {startColor: 'green', endColor: 'red'},
                end: '60% 50%',
                start: '20% 90%'
            }
        })
    
        sloganTl.to(".white1", {
            ease: 'none',
            text: "\"" 
        });
    
        sloganTl.to(".yellow", {
            ease: 'none',
            text: "create "
        });
    
        sloganTl.to(".white2", {
            ease: 'none',
            text: "something that ",
            duration: 0.8
        });
    
        sloganTl.to(".red", {
            ease: 'none',
            text: "inspires" 
        });
    
        sloganTl.to(".blue", {
            ease: 'none',
            text: " others"
        });
    
        sloganTl.to(".white3", {
            ease: 'none',
            text: ".\"",
            duration: 0.2
        })
    } else {
        // text is directly added in HTML
        document.querySelector('.quote > p').innerHTML = '"<span class="yellow">create</span> something that <span class="red">inspires</span><span class="blue"> others</span>."'
    }
    
    if(noReducedMotion){
        // footer
        const footerTl = gsap.timeline({
            scrollTrigger: {
                trigger: 'footer',
                // markers: {startColor: 'green', endColor: 'red'},
                scrub: 1,
                end: '40% 70%',
                start: '10% 90%'
            }
        })

        footerTl.fromTo('footer ul , footer img', {
            x: 0,
            autoAlpha: 0,
        }, {
            x: 10,
            autoAlpha: 1
        })
    }
})