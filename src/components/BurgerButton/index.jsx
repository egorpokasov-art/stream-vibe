import './BurgerButton.scss'
import classNames from 'classnames'

export default (props) => {
  const {
    className,
    extraAttrs,
  } = props

  const title = 'Open navigation menu'
  
  return (
    <button
      className={classNames(className, 'burger-button')}
      type="button"
      title={title}
      aria-label={title}
      aria-expanded="false"
      {...extraAttrs}
    >
      <span className="burger-button__line"></span>
    </button>
  )
}
