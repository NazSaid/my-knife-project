
import { Link } from 'react-router-dom'
import "../assets/main.scss"
import group from "/icons/Group.svg"
import logo from "/icons/logo.svg"
import search from "/icons/search.svg"
import location from "/icons/location.svg"
import favorites from "/icons/favorites.svg"
import cart from "/icons/cart.svg" 
function Header() {
  
  return (
    <header className="header">
      <div className="header__top">
        <div className="container">
          <div className="header__top-wrap">
    <div className="header__navbar">
          <Link href="/about" className='header__nav-item'>О нас</Link>
          <Link href="/" className='header__nav-item'>Оплата и доставка</Link>
          <Link href="#" className='header__nav-item'>Новости</Link>
          <Link href="#" className='header__nav-item'>Контакты</Link>
        </div>
        <div className="header__account">
          <button>
            <img src={group} alt="admin" />
          </button>
          
          <Link href="#" className='header__acc-link'>Личный кабинет</Link>
        </div>
        </div>
        </div>
      </div>
      <div className="header__bottom-container">
    <div className="container">
      <div className="header__bottom">
        <Link to="/" className="header__logo">
          <img src={logo} alt="logo" className="header__logo-item" />
        </Link>
        <label htmlFor="search" className="header__search">
          <img src={search} alt="search" className='header__search-icon' />
          <input type="text" id='search'  placeholder='Поиск:' className='header__search-input'/>
        </label>
        <div className="header__location">
          <img src={location} alt="icon" className="header__location-icon" />
          <Link className='header__location-link'>Москва</Link>
        </div>
        <div className="header__order">
         <Link to="#" className='header__location-link'>+998 99 999 99 99</Link>
         <Link to="#" className='header__location-link-orange'>Заказать звонок</Link>
        </div>
        <div className="header__buttons">
          <button className="header__buttons-favourites">
            <img src={favorites} alt="favorites" className="header__buttons-icon-favourites" />
          </button>
          <button className="header__buttons-favourites">
            <img src={cart} alt="cart" className="header__buttons-icon-favourites" />
            <span>0</span>
          </button>
        </div>
      </div>
      </div>
      </div>
      
    </header>
    
  )
}

export default Header