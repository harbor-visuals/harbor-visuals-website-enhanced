// select all sliders
const sliders = document.querySelectorAll(".slider-container");

sliders.forEach((slider) => {
    new Slider(slider);
});