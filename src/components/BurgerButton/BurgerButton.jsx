
import './BurgerButton.scss'
import classNames from 'classnames'

const BurgerButton = (props) => {
  const {
    className,
  } = props
  
  return (
    <div
      className={classNames(className, 'burger-button')}
    >
      BurgerButton
    </div>
  )
}

export default BurgerButton