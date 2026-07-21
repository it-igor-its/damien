const rootSelector = '[data-js-collapse]'

class collapseContent {
  selectors = {
    button: '[data-js-collapse-button]',
    content: '[data-js-collapse-content]',
    item: '.faq__item',
  }

  stateClasses = {
    isCollapse: 'is-collapse',
  }

  animationParams = {
    duration: 500,
    easing: 'ease',
  }

  constructor(rootElement) {
    this.rootElement = rootElement
    this.buttons = this.rootElement.querySelectorAll(
      this.selectors.button
    )

    this.bindEvents()
  }

  collapse = (event) => {
    const button = event.currentTarget

    const item = button.closest(this.selectors.item)
    const content = item.querySelector(this.selectors.content)

    const isOpen = content.classList.contains(this.stateClasses.isCollapse)

    const startHeight = content.offsetHeight

    content.classList.toggle(
      this.stateClasses.isCollapse,
      !isOpen
    )

    const endHeight = content.scrollHeight

    content.animate(
      [
        {
          maxHeight: `${startHeight}px`,
        },
        {
          maxHeight: `${isOpen ? 0 : endHeight}px`,
        },
      ],
      this.animationParams
    )
  }

  bindEvents() {
    this.buttons.forEach(button => {
      button.addEventListener('click', this.collapse)
    });
  }
}

class collapseContentCollection {
  constructor() {
    this.init()
  }

  init() {
    document.querySelectorAll(rootSelector).forEach((element) => {
      new collapseContent( element )
    })
  }
}

export default collapseContentCollection