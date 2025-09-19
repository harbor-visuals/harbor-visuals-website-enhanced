// partially inspired by https://codepen.io/thepuskar/pen/eYgyyBb
const serviceButtons = document.querySelectorAll('.service-button')

serviceButtons.forEach(button => {
    button.addEventListener('mouseenter', (e) => animateButton(e, button))
})

function animateButton (event, button) {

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
            // create circle element
            let span = document.createElement('span')

            // add the correct color class
            if(button.classList.contains('button-blue')){
                span.classList.add('circle')
                span.classList.add('circle-blue')
            } else if (button.classList.contains('button-red')) {
                span.classList.add('circle')
                span.classList.add('circle-red')
            } else if (button.classList.contains('button-yellow')) {
                span.classList.add('circle')
                span.classList.add('circle-yellow')
            }

            // https://developer.mozilla.org/en-US/docs/Web/API/Element/getBoundingClientRect
            let btn = button.getBoundingClientRect()

            // https://developer.mozilla.org/en-US/docs/Web/API/MouseEvent/clientX
            // event.clientX - x axis - horizontal from left where the mouse has entered
            // calculates position x where the mouse has entered in relation to the button
            let x = event.clientX - btn.left;

            // https://developer.mozilla.org/en-US/docs/Web/API/MouseEvent/clientY
            // event.clientY - y axis - vertical from top where the mouse has entered
            // calculates position y where the mouse has entered in relation to the button
            let y = event.clientY - btn.top;

            // position circle at point where mouse entered
            span.style.left = `${x}px`;
            span.style.top = `${y}px`;

            // add circle to button
            button.appendChild(span)

            // animate the circle with gsap
            let timeline = gsap.timeline()

            timeline.to(span, {
                width: 600,
                height: 600,
                duration: 1
            });

            button.addEventListener('mouseleave', function () {
                timeline.to(span, {
                    delay: 0.1,
                    width: 0,
                    height: 0,
                    y: 10,
                    duration: 1,
                    //https://gsap.com/docs/v3/GSAP/Tween/eventCallback()/
                    onComplete: removeSpan,
                    onCompleteParams: [span]
                });
            })
        }
    })  
}

function removeSpan (span) {
    span.remove()
}