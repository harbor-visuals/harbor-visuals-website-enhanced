// source: partially with concept from https://www.w3schools.com/howto/howto_js_accordion.asp

// variables
const accordionButton = document.querySelectorAll('.accordion-button');
const accordionContent = document.querySelectorAll('.accordion-content')

// loop to set event listener for every accordion
for (let i = 0; i < accordionButton.length; i++) {
    accordionButton[i].addEventListener("click", function() {

    // activate content
    accordionContent[i].classList.toggle('activeContent')

    // change icon
    accordionButton[i].querySelector('.fa-plus').classList.toggle('activeIcon');
    accordionButton[i].querySelector('.fa-minus').classList.toggle('activeIcon');

    // change button background color
    accordionButton[i].classList.toggle('activeAccordion')

  });
}