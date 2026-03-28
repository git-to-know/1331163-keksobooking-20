/*
'use strict';

var openButton = document.querySelector('.main-nav__toggle--open');
var closeButton = document.querySelector('.main-nav__toggle--close');
var header = document.querySelector('.header');
var headerNav = document.querySelector('.header__nav');

if (header) {
  headerNav.classList.remove('header__nav--show');
  headerNav.classList.add('header__nav--close');

  var openButtonClickHandler = function (evt) {
    if (headerNav.classList.contains('header__nav--close')) {
      evt.preventDefault();
      headerNav.classList.remove('header__nav--close');
      headerNav.classList.add('header__nav--show');
    }
    openButton.removeEventListener('click', openButtonClickHandler);
    closeButton.addEventListener('click', closeButtonClickHandler);
  };
  openButton.addEventListener('click', openButtonClickHandler);

  var closeButtonClickHandler = function (evt) {
    if (headerNav.classList.contains('header__nav--show')) {
      evt.preventDefault();
      headerNav.classList.remove('header__nav--show');
      headerNav.classList.add('header__nav--close');
    }
    openButton.addEventListener('click', openButtonClickHandler);
    closeButton.removeEventListener('click', closeButtonClickHandler);
  };
  closeButton.addEventListener('click', closeButtonClickHandler);
}
*/


const OpenMenu = {
  data() {
    return {
      isActive: true,
      hasError: false
    }
  },
  methods: {
    toggleButton() {
      this.isActive = !this.isActive;
    }
  }
}

Vue.createApp(OpenMenu).mount('#headerToggle')
