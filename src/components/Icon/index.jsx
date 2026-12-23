import './Icon.scss'
import classNames from 'classnames'
import { Sprite } from "minista/assets";

export default (props) => {
  const {
    className,
    iconName,
    hasFill = false,
  } = props

  return (
    <span
      className={classNames(className, 'icon')}
    >
      <Sprite
        src={`/src/assets/icons/${iconName}.svg`}
        fill={hasFill ? 'currentColor' : 'none'}
        stroke={hasFill ? 'none' : 'currentColor'}
      />
    </span>
  )
}