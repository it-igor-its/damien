class Header {
  selectors = {
    root: '[data-js-header]',
    overlay: '[data-js-header-overlay]',
    burgerButton: '[data-js-header-burger-button]',
    items: '.header__menu-item',
  }

  stateClasses = {
    isActive: 'is-active',
    isLock: 'is-lock',
  }

  constructor() {
    this.rootElement = document.querySelector(this.selectors.root)
    this.overlay = this.rootElement.querySelector(this.selectors.overlay)
    this.burgerButton = this.rootElement.querySelector(this.selectors.burgerButton)
    this.items = this.overlay.querySelectorAll(this.selectors.items)

    this.bindEvents()
  }

  onBurgerButtonClick = () => {
    this.burgerButton.classList.toggle(this.stateClasses.isActive)
    this.overlay.classList.toggle(this.stateClasses.isActive)
    document.documentElement.classList.toggle(this.stateClasses.isLock)
  }

  activeLink = (event) => {
    const item = event.currentTarget

    this.items.forEach(link => {
      link.classList.remove(this.stateClasses.isActive)
    })

    item.classList.add(this.stateClasses.isActive)
  }

  bindEvents() {
    this.burgerButton.addEventListener('click', this.onBurgerButtonClick)
    this.items.forEach(button => {
      button.addEventListener('click', this.activeLink);
    });
  }
}

export default Header