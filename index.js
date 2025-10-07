const slides = document.querySelectorAll('.bg-slide');
const links = document.querySelectorAll('.slide-loader li a');

links.forEach((link, index) => {
  link.addEventListener('click', e => {
    e.preventDefault();

    // Remove active from all slides
    slides.forEach(slide => slide.classList.remove('active'));
    links.forEach(l => l.classList.remove('active'));

    // Add active to clicked slide and link
    slides[index].classList.add('active');
    link.classList.add('active');
  });
});
const sectionNavigator=name=>{
    let sections=document.querySelectorAll('section');
    let header=document.querySelector('header');
    sections .forEach(section =>{
        section.classList.remove('section-show');
        if(section.classList.contains(name)){
            section.classList.add('section-show');
            header.classList.add('active')
        }
    });
};
window.addEventListener('load', () =>{
 const navList=document.querySelectorAll('.nav-btn');
 navList.forEach(nav => {
    nav.addEventListener('click', function (e){
        e.preventDefault();
        navList.forEach(el =>{
            el.classList.remove('active');
        });
        this.classList.add('active')
        sectionNavigator(this.getAttribute('data-target'));
        screen.width < 768 && toggleMenu();
    });
 });
});
const resetHeader= () =>{
    let header=document.querySelector('header')
    header.classList.remove('active');
};
const initNavigation  =() =>{
    const navList=document.querySelectorAll('.nav-btn');
    navList.forEach(el =>{
        el.classList.remove('active');
        if(el.getAttribute('data-target')== 'about'){
            el.classList.add('active');
        }
    })
    sectionNavigator('about');
}
function toggleMenu() {
    const navMobile = document.querySelector('.nav-mobile');
    const openIcon = document.querySelector('.menu .open');
    const closeIcon = document.querySelector('ion-icon.close');

    navMobile.classList.toggle('active');
    openIcon.classList.toggle('d-none');
    closeIcon.classList.toggle('d-none');
  }

  // Optionally hide menu when clicking outside or nav links
  document.querySelectorAll('.nav-mobile a').forEach(link => {
    link.addEventListener('click', () => {
      document.querySelector('.nav-mobile').classList.remove('active');
      document.querySelector('.menu .open').classList.remove('d-none');
      document.querySelector('ion-icon.close').classList.add('d-none');
    });
  });