// Slider class (every instance)
class Slider {
    constructor(slider) {
        // variables
        this.slider = slider;
        this.images = slider.querySelector(".slider");
        this.play = slider.querySelector(".play");
        this.left = slider.querySelector(".left");
        this.right = slider.querySelector(".right");
        this.intervalId = null;
        this.scrollPos = null;
        this.currentSlide = 0;

        // initialize starting point as active
        this.setCurrentBar();
        this.getAllSlides()[this.currentSlide].classList.add("active");

        // event listeners for navigation buttons
        this.left.addEventListener("click", () => this.moveLeft());
        this.right.addEventListener("click", () => this.moveRight());

        // event listener for autoplay button
        this.play.addEventListener("click", () => this.playSlider());
    }

    // function to get all slides
    getAllSlides() {
        return this.slider.querySelectorAll(".slide");
    }

    // function to move to the right slide
    moveRight() {
        // set current scroll position
        this.setScrollPosition();

        const allSlides = this.getAllSlides();

        // remove the active class from the current slide
        allSlides[this.currentSlide].classList.remove("active");

        // increment currentSlide index
        this.currentSlide = (this.currentSlide + 1) % allSlides.length;

        // Add the active class to the next slide
        allSlides[this.currentSlide].classList.add("active");

        this.setCurrentBar();

        // reset autoplay interval
        if (this.intervalId !== null) {
            clearInterval(this.intervalId);
            this.intervalId = setInterval(() => this.moveRight(), 3000);
        }

        // reset scroll position
        this.maintainScrollPosition();
    }

    // function to move to the left slide
    moveLeft() {
        // set current scroll position
        this.setScrollPosition();

        const allSlides = this.getAllSlides();

        // remove the active class from the current slide
        allSlides[this.currentSlide].classList.remove("active");

        // decrement currentSlide index
        this.currentSlide = (this.currentSlide - 1 + allSlides.length) % allSlides.length;

        // add the active class to the previous slide
        allSlides[this.currentSlide].classList.add("active");

        this.setCurrentBar();

        // reset autoplay interval
        if (this.intervalId !== null) {
            clearInterval(this.intervalId);
            this.intervalId = setInterval(() => this.moveRight(), 3000);
        }

        // reset scroll position
        this.maintainScrollPosition();
    }

    // autoplay function
    playSlider() {
        this.play.classList.toggle("pause");

        // set current scroll position
        this.setScrollPosition();

        // change icon
        if (this.play.classList.contains("pause")) {
            this.slider.querySelector('.fa-play').classList.toggle('activeIcon');
            this.slider.querySelector('.fa-pause').classList.toggle('activeIcon');
            this.intervalId = setInterval(() => this.moveRight(), 3000);
        } else {
            this.slider.querySelector('.fa-pause').classList.toggle('activeIcon');
            this.slider.querySelector('.fa-play').classList.toggle('activeIcon');
            clearInterval(this.intervalId);
            this.intervalId = null;
        }

        // reset scroll position
        this.maintainScrollPosition();
    }

    // function to set the current bar
    setCurrentBar() {
        const bars = this.slider.querySelectorAll(".bar > span");

        // reset classes
        bars.forEach(element => {
            element.classList.remove("progress", "progress-animation");
        });

        // add the correct classes
        for (let i = 0; i <= this.currentSlide; i++) {
            if (this.intervalId !== null && i === this.currentSlide) {
                bars[this.currentSlide].classList.add("progress", "progress-animation");
            } else {
                bars[i].classList.add("progress");
            }
        }
    }

    // function to set the current scroll position
    setScrollPosition() {
        this.scrollPos = { x: window.scrollX, y: window.scrollY };
    }

    // prevent scroll shift when the image is not fully visible in the viewport (reset to previously set scroll position)
    maintainScrollPosition() {
        window.scrollTo(this.scrollPos.x, this.scrollPos.y);
    }
}