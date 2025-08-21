import React from 'react'
import { createCookie, Link } from 'react-router-dom'
import "../assets/main.scss"
import group from "/icons/Group.svg"
function Header() {
  cookieStore.set("token")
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
          <img src={group } alt="admin" />
          <Link href="#" className='header__acc-link'>Личный кабинет</Link>
        </div>
        </div>
        </div>
      </div>
      <div className="container">
      <div className="header__bottom">
      </div>
      </div>
    </header>
    
  )
}

export default Header