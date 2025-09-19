const path = 'js/json/equipment.json'

document.addEventListener('DOMContentLoaded', () => {
    getData ()
})

async function getData () {

  const response = await fetch(path)
  const data = await response.json()

  displayPosts(data)
  initializeAnimation()
}

// display posts form JSON file
function displayPosts (data) {

  data.forEach(post => {

    const div = document.createElement('div')
    div.classList.add('equipment-tile')

    const categories = post.categories;

    const template = `
        <picture class="equipment-image">
            <source srcset="assets/images/webp/equipment/${post.image}.webp" type="image/webp">
            <source srcset="assets/images/jpg_png/equipment/${post.image}.jpg" type="image/jpeg">
            <img src="assets/images/jpg_png/equipment/${post.image}.jpg" alt="${post.alt}" height="300" loading="lazy">
        </picture>
        <div class="equipment-details">
            <h3 class="equipment-title">${post.title}</h3>
            <p>${post.content}</p>
            <div class="category-container">
                ${getCategories(categories)}
            </div>
        </div>
    `

    div.innerHTML = template
    document.querySelector('.equipments').appendChild(div)
  })
}

// builds html for category tags
function getCategories(categories) {
    let result = ''
    categories.forEach(category => {
        if(category === 'digital') {
            result += `<a href="digital-photography.html" class="category digital">Digital Photography</a>`
        } else if(category === 'analog') {
            result += `<a href="analog-photography.html" class="category analog">Analog Photography</a>`
        } else if(category === 'video') {
            result += `<a href="videography.html" class="category video">Videography</a>`
        } else if(category === 'web') {
            result += `<a href="web-design.html" class="category web">Web Design</a>`
        } else if(category === 'graphic') {
            result += `<a href="graphic-design.html" class="category graphic">Graphic Design</a>`
        } else if(category === 'social') {
            result += `<a href="social-media.html" class="category social">Social Media</a>`
        }
    })
    return result
}

// animation needs to be placed here to be initalized after data is loaded
function initializeAnimation(){

    // https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/
    let mm = gsap.matchMedia();

    mm.add({
        isMobile: '(max-width: 500px) and (prefers-reduced-motion: no-preference)',
        isTablet: '(min-width: 501px) and (max-width: 768px) and (prefers-reduced-motion: no-preference)',
        isDesktop: '(min-width: 769px) and (prefers-reduced-motion: no-preference)',
        noReducedMotion: '(prefers-reduced-motion: no-preference)'

    }, (context) => {
        let { isMobile, isTablet, isDesktop, noReducedMotion} = context.conditions;

        // equipment
        if(noReducedMotion){
            const equipmentTl = gsap.timeline({
                scrollTrigger: {
                    trigger: '.equipments',
                    // markers: {startColor: 'green', endColor: 'red'},
                    scrub: 0.5,
                    ease: 'linear',
                    start: () => {
                        if(isMobile){
                            // console.log('mobile')
                            return 'top 70%'
                        } else if(isTablet){
                            // console.log('tablet')
                            return '100px 70%'
                        } else if(isDesktop){
                            // console.log('desktop')
                            return 'top 60%'
                        }
                    },
                    end: () => {
                        if(isMobile){
                            // console.log('mobile')
                            return 'bottom 80%'
                        } else if(isTablet){
                            // console.log('tablet')
                            return 'bottom 80%'
                        } else if(isDesktop){
                            // console.log('desktop')
                            return '92% 80%'
                        }
                    }  
                }
            })
    
            equipmentTl.fromTo('.equipment-image, .equipment-details', {
                y: 50,
                autoAlpha: 0,
            }, {
                y: 0,
                autoAlpha: 1,
                stagger: 0.5
            })
        } 
    })   
}