// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function(){
  const menuToggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('menu');

  if(menuToggle && menu){
    menuToggle.addEventListener('click', () => menu.classList.toggle('show'));
  }

  // Gallery slideshow (works on gallery.html)
  let slideIndex = 1;
  const slides = document.getElementsByClassName('slide');
  const dotsContainer = document.getElementById('dots');

  // If slides exist create dots
  if(slides.length){
    for(let i=0;i<slides.length;i++){
      const dot = document.createElement('span');
      dot.className = 'dot';
      dot.setAttribute('data-index', i+1);
      dot.addEventListener('click', () => currentSlide(i+1));
      dotsContainer.appendChild(dot);
    }
    showSlides(slideIndex);
    // Auto advance
    let autoplay = setInterval(() => plusSlides(1), 4000);

    // pause on hover
    const slideshow = document.querySelector('.slideshow-container');
    if(slideshow){
      slideshow.addEventListener('mouseenter', () => clearInterval(autoplay));
      slideshow.addEventListener('mouseleave', () => { autoplay = setInterval(() => plusSlides(1), 4000); });
    }
  }

  // expose functions globally for onclick inline buttons
  window.plusSlides = function(n){
    showSlides(slideIndex += n);
  }
  window.currentSlide = function(n){
    showSlides(slideIndex = n);
  }

  function showSlides(n){
    if(!slides.length) return;
    if(n > slides.length) slideIndex = 1;
    if(n < 1) slideIndex = slides.length;
    for(let i=0;i<slides.length;i++) slides[i].style.display = 'none';
    for(let i=0;i<dotsContainer.children.length;i++) dotsContainer.children[i].classList.remove('active');
    slides[slideIndex-1].style.display = 'block';
    if(dotsContainer.children[slideIndex-1]) dotsContainer.children[slideIndex-1].classList.add('active');
  }

  // enrollment form demo handler
  window.handleEnrollSubmit = function(e){
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);
    // Demo behaviour: show alert and reset
    alert('Enrollment submitted (demo). We will contact you on ' + data.get('phone'));
    form.reset();
  };
});
