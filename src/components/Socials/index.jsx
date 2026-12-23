import './Socials.scss'
import classNames from "classnames";
import Icon from "@/components/Icon/index.jsx";
import Button from "@/components/Button/index.jsx";

export default (props) => {
  const {
    className,
    links = []
  } = props

  return (
    <div className={classNames(className, 'soc1als')}>
      {links.map(({ label, iconName }) => (
        <Button
          className="soc1als__link"
          mode="black-10"
          href="/"
          target="_blank"
          iconName={iconName}
          label={label}
          isLabelHidden
        />
      ))}
    </div>
  )
}