import './Icon.scss'
import classNames from 'classnames'
import { Sprite } from "minista/assets";
// import { Icon as MinistaIcon } from 'minista'

const Icon = (props) => {
  const {
    className,
    iconName,
  } = props

  return (
    <span
      className={classNames(className, 'icon')}
    >
      <Sprite
        src={`/src/assets/icons/${iconName}.svg`}
      />
    </span>
  )
}

export default Icon