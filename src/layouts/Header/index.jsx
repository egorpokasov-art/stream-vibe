import './Header.scss';
import Logo from "@/components/Logo";
import classNames from "classnames";
import Button from "@/components/Button";
import BurgerButton from "@/components/BurgerButton/index.jsx";

export default (props) => {
  const { url } = props
  const menuItems = [
    {
      label: 'Home',
      href: '/',
    },
    {
      label: 'Movies & Shows',
      href: '/movies',
    },
    {
      label: 'Support',
      href: '/support',
    },
    {
      label: 'Subscriptions',
      href: '/subscriptions',
    },
  ]

  return (
    <header className="header" data-js-header="">
      <div className="header__inner container">
        <Logo className="header__logo" loading="eager"/>
        <div
          className="header__overlay"
          data-js-header-overlay=""
          id="mobile-menu"
        >
          <nav className="header__menu">
            <ul className="header__menu-list">
              {menuItems.map(({ label, href }, index) => (
                <li className="header__menu-item" key={index}>
                  <a
                    className={classNames('header__menu-link', {
                      'is-active': href === url,
                    })}
                    href={href}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="header__actions">
            <Button
              className="header__search-button"
              label="Search"
              isLabelHidden
              mode="transparent"
              iconName="search"
            />
            <Button
              className="header__notification-button"
              href="/"
              label="Notifications"
              isLabelHidden
              mode="transparent"
              iconName="notification"
            />
          </div>
        </div>
        <BurgerButton
          className="header__burger-button visible-tablet"
          extraAttrs={{
            'data-js-header-burger-button': '',
            'aria-controls': 'mobile-menu',
          }}
        />
        <div className="header__backdrop" data-js-header-backdrop=""></div>
      </div>
    </header>
  )
}