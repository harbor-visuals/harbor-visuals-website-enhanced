const burger = document.querySelector("#burger");
const trigger = document.querySelector(".trigger");
const dropdown = document.querySelector(".dropdown");

const menu = document.querySelector("#menu");
const body = document.querySelector("#body");

burger.addEventListener("click", handleClick)

function handleClick () {
    menu.classList.toggle('open')
    body.classList.toggle('open')
    
    if(body.classList.contains("open")){
        burger.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
        burger.innerHTML = '<i class="fa-solid fa-bars"></i>';
        dropdown.classList.remove("openDropdown");
    }
}

trigger.addEventListener("click", openDropdown)

function openDropdown () {
    const triggerTitle = document.querySelector(".trigger > span");
    
    dropdown.classList.toggle("openDropdown");
    
    if(dropdown.classList.contains("openDropdown") && innerWidth < 950){
        triggerTitle.innerHTML = 'Services <i class="fa-solid fa-chevron-up" aria-label="chevron up icon"></i>';
    } else {
        triggerTitle.innerHTML = 'Services <i class="fa-solid fa-chevron-down" aria-label="chevron down icon"></i>';
        dropdown.classList.remove("openDropdown");
    }
}
