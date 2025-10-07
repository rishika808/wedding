window.addEventListener('load', () => {
  let portfolioContainer = document.querySelector('.portfolio-container');
  if (portfolioContainer) {
    let portfolioIsotope = new Isotope(portfolioContainer, {
      itemSelector: '.portfolio-item',
    });

    let portfolioFilters = document.querySelectorAll('#portfolio-filter li');
    portfolioFilters.forEach(filter => {
      filter.addEventListener('click', function (e) {
        e.preventDefault();

        portfolioFilters.forEach(el => {
          el.classList.remove('filter-active');
        });

        this.classList.add('filter-active');

        portfolioIsotope.arrange({
          filter: this.getAttribute('data-filter'),
        });

        portfolioIsotope.on('arrangeComplete', function () {
          AOS.refresh();
        });
      });
    });
  }
});
