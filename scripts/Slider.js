const rootSelector = '[data-js-slider]'

class SliderContent {
  selectors = {
    slide: '.slider__figure',
    track: '.slider__track',
    prevButtons: '[data-js-slider-button-prev]',
    nextButtons: '[data-js-slider-button-next]',
  }

  constructor(rootElement/*, prevButtons, nextButtons*/) {
    this.rootElement = rootElement
    const section = this.rootElement.closest('.section')

    this.prevButtons = section.querySelectorAll(
      this.selectors.prevButtons
    )
    this.nextButtons = section.querySelectorAll(
      this.selectors.nextButtons
    )

    this.trackElement = this.rootElement.querySelector(
      this.selectors.track
    )

    this.slides = [...this.rootElement.querySelectorAll(this.selectors.slide)]

    this.currentIndex = 0

    this.bindEvents()

    this.resizeObserver = new ResizeObserver(() => {
      this.update()
    })

    this.resizeObserver.observe(
      this.trackElement
    )

    this.update()
  }

  getVisibleSlides() {
    return Number(
      getComputedStyle(this.rootElement)
        .getPropertyValue('--slides')
    )
  }

  getGap() {
    return parseFloat(
      getComputedStyle(this.rootElement)
        .getPropertyValue('--gap')
    )
  }

  nextSlide = () => {
    const visibleSlides = this.getVisibleSlides()
    if (this.currentIndex <
      this.slides.length - visibleSlides) {
      this.currentIndex++
      this.update()
    }
  }

  prevSlide = () => {
    if (this.currentIndex > 0) {
      this.currentIndex--
      this.update()
    }
  }

  update() {

    const visibleSlides = this.getVisibleSlides()

    if (
      this.currentIndex > this.slides.length - visibleSlides
    ) {
      this.currentIndex = this.slides.length - visibleSlides
    }

    const slideWidth = this.slides[0]?.offsetWidth
    const gap = this.getGap()
    const offset = this.currentIndex * (slideWidth + gap)

    this.trackElement.style.transform = `translateX(-${offset}px)`
  }

  bindEvents() {
    this.prevButtons.forEach(button => {
      button.addEventListener('click', this.prevSlide);
    });

    this.nextButtons.forEach(button => {
      button.addEventListener('click', this.nextSlide);
    });
  }
}

class sliderContentCollection {
  constructor() {
    this.init()
  }

  init() {

    document.querySelectorAll(rootSelector).forEach((element) => {
      new SliderContent( element )
    })
  }
}

export default sliderContentCollection