class OverlayMenu {
  selectors = {
    root: '[data-js-header=""]',
    overlay: '[data-js-header-overlay=""]',
    button: '[data-js-header-burger-button=""]',
    backdrop: '[data-js-header-backdrop=""]',
  }

  stateClasses = {
    isActive: 'is-active',
    isLock: 'is-lock',
  }

  stateAttributes = {
    ariaExpanded: 'aria-expanded',
    ariaLabel: 'aria-label',
    title: 'title',
  }

  constructor() {
    this.rootElement = document.querySelector(this.selectors.root)
    this.overlayElement = this.rootElement.querySelector(this.selectors.overlay)
    this.buttonElement = this.rootElement.querySelector(this.selectors.button)
    this.backdropElement = this.rootElement.querySelector(this.selectors.backdrop)
    this.bindEvents()
  }

  toggleClasses(isExpanded) {
    this.buttonElement.classList.toggle(this.stateClasses.isActive, !isExpanded)
    this.overlayElement.classList.toggle(this.stateClasses.isActive, !isExpanded)
    document.documentElement.classList.toggle(this.stateClasses.isLock, !isExpanded)
  }

  toggleAttributes(isExpanded) {
    this.buttonElement.setAttribute(this.stateAttributes.ariaExpanded, !isExpanded)

    const label = !isExpanded ? 'Close navigation menu' : 'Open navigation menu'

    this.buttonElement.setAttribute(this.stateAttributes.ariaLabel, label)
    this.buttonElement.setAttribute(this.stateAttributes.title, label)
  }

  onButtonClick = () => {
    const isExpanded = this.buttonElement.classList.contains(this.stateClasses.isActive)

    this.toggleClasses(isExpanded)
    this.toggleAttributes(isExpanded)
  }

  bindEvents() {
    this.buttonElement.addEventListener('click', this.onButtonClick)
    this.backdropElement.addEventListener('click', this.onButtonClick)
  }
}

export default OverlayMenu