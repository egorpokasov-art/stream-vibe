import './Button.scss'
import classNames from 'classnames'
import Icon from "@/components/Icon";

const Button = (props) => {
  const {
    className,
    type = 'button',
    href,
    target,
    label,
    isLabelHidden = false,
    iconName,
    /*
      '' (default) / 'transparent'
    */
    mode = '',
    /*
      before / after
    */
    iconPosition = 'before',
  } = props

  const isLink = href !== undefined
  const Component = isLink ? 'a' : 'button'

  const linkProps = { href, target }
  const buttonProps = { type }
  const specificProps = isLink ? linkProps : buttonProps
  const title = isLabelHidden ? label : undefined
  const iconComponent = iconName && (
    <Icon
      className="button__icon"
      iconName={iconName}
    />
  )

  return (
    <Component
      className={classNames(className, 'button', {
        [`button--${mode}`]: mode,
      })}
      {...specificProps}
      title={title}
      aria-label={title}
    >
      {iconPosition === 'before' && iconComponent}
      {!isLabelHidden && (
        <span className="button__label">{label}</span>
      )}
      {iconPosition === 'after' && iconComponent}
    </Component>
  )
}

export default Button