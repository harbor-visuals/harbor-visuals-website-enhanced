document.addEventListener('DOMContentLoaded', () => {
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

        // services
        if(noReducedMotion) {
            const servicesTl = gsap.timeline({
                scrollTrigger: {
                    trigger: '.services',
                    // markers: {startColor: 'green', endColor: 'red'},
                    scrub: 1,
                    start: () => {
                        if(isMobile){
                            // console.log('mobile')
                            return '10% 80%'
                        } else if(isTablet){
                            // console.log('tablet')
                            return '15% 80%'
                        } else if(isDesktop){
                            // console.log('desktop')
                            return '20% 70%'
                        }
                    },
                    end: () => {
                        if(isMobile){
                            // console.log('mobile')
                            return '90% 50%'
                        } else if(isTablet){
                            // console.log('tablet')
                            return '75% 50%'
                        } else if(isDesktop){
                            // console.log('desktop')
                            return '65% 55%'
                        }
                    },
                }
            })

            servicesTl.fromTo('.service-image, .service-details', {
                y: 50,
                autoAlpha: 0,
            }, {
                y: 0,
                autoAlpha: 1,
                stagger: 1
            })
        }

        // project
        if(noReducedMotion) {
            const projects = document.querySelectorAll('.project');

            projects.forEach((project) => {

                gsap.set(project, { autoAlpha: 0 });

                const projectTl = gsap.timeline({
                    scrollTrigger: {
                        trigger: project,
                        // markers: { startColor: 'green', endColor: 'red' },
                        // scrub: 1,
                        start: 'top 50%',
                        end: '300px 50%'
                    }
                });

                projectTl.fromTo(project, {
                        autoAlpha: 0,
                        y: 50
                    }, {
                        autoAlpha: 1,
                        y: 0
                    }
                );
            });

            // ensure that lazy loading images cause no issue
            // source - code generated with ChatGPT
            // Create an IntersectionObserver to detect when lazy-loaded images are loaded
            const lazyImages = document.querySelectorAll('img[loading="lazy"]');
            const observer = new IntersectionObserver((entries) => {
                ScrollTrigger.refresh();
            });

            lazyImages.forEach(img => {
                observer.observe(img);
            });
        }

        // footer
        if(noReducedMotion) {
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
});