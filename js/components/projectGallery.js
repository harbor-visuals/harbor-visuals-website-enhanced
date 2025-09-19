// source: partially with ChatGPT
document.addEventListener('DOMContentLoaded', function() {
    // variable with all images (from project-gallery)
    const images = document.querySelectorAll('.project-gallery picture img')
    // create a detail element
    const detail = document.createElement('div')
    detail.classList.add('detail')

    // content element
    const detailContent = document.createElement('div')
    detailContent.classList.add('detail-content')
    detail.appendChild(detailContent)

    // create a close button
    const closeButton = document.createElement('span')
    closeButton.classList.add('close')
    // closeButton.innerHTML = '&times;'
    closeButton.innerHTML = '<i class="fa-solid fa-xmark"></i>'
    detail.appendChild(closeButton)

    // append detail to body
    document.body.appendChild(detail);

    // open the detail with the clicked image
    images.forEach(image => {
        image.addEventListener('click', function() {
        body.classList.add('deactivate-scroll')
        const clickedImageSrc = image.src
        const clickedImageAlt = image.alt
        constructImage(clickedImageSrc, clickedImageAlt, detailContent)
        detail.style.display = 'block'
      });
    });

    // close button to exit detail view
    closeButton.addEventListener('click', function() {
        detail.style.display = 'none'
        body.classList.remove('deactivate-scroll')
        removeImage (detailContent)
    });

    // close exit view by clicking somewhere on the detail view
    detail.addEventListener('click', function(event) {
        detail.style.display = 'none'
        body.classList.remove('deactivate-scroll')
        removeImage (detailContent)

    });
  });

// contruct picture tag with the correct paths
function constructImage (src, alt, container) {
    const jpg = src.replace('/preview/','/full/')
    const webp = src.replace('/jpg_png/','/webp/').replace('/preview/','/full/').replace('.jpg','.webp')
    const picture = document.createElement('picture')
    const source1 = document.createElement('source')
    const source2 = document.createElement('source')
    const img = document.createElement('img')

    source1.setAttribute('srcset', webp)
    source1.setAttribute('type', 'image/webp')
    source2.setAttribute('srcset', jpg)
    source2.setAttribute('type', 'image/jpeg')
    img.setAttribute('src', jpg)
    img.setAttribute('alt', alt)

    picture.appendChild(source1)
    picture.appendChild(source2)
    picture.appendChild(img)

    container.appendChild(picture)
}

// clear container for next selected image
function removeImage (container){
  container.innerHTML = ''
}