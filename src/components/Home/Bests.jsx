import React from 'react'
import fox_knife from '/images/fox-knife.png'
import Star from '../../svg/Star'
import Scales from '../../svg/Scales'
import Cart from '../../svg/Cart'
import { Link } from 'react-router-dom'
import ArrowRight from '../../svg/ArrowRight'
import Favourites from '../../svg/Favourites'
import { BestsCards } from '../../data/data'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';

import { Autoplay, Pagination } from 'swiper/modules';
function Bests() {
  return (
    <section className='bests'>
      <div className="container">
        <div className="bests__heading">
            <h2 className="bests__title">Хиты продаж</h2>
            <Link className='bests__heading-link'>Перейти в каталог <ArrowRight/></Link>
        </div>
        <div className="bests__cards">

            <Swiper
        slidesPerView={4}
        spaceBetween={30}
        loop={true}
        pagination={{
          clickable: true,
        }}
        autoplay={{
                    delay:3000,
                    disableOnInteraction:false,
                }}
        modules={[Pagination,Autoplay ]}
        className="mySwiper"
      >
                   {
                BestsCards.map(item => (
                    <SwiperSlide key={item.id}> 
                    <div className="bests__cards-item" >
                <img src={fox_knife} alt="" className="bests__cards-item__img" />
                <h3 className="bests__cards-item__title">{item.title}</h3>
                <div className="bests__cards-item-size">
                    <p className="bests__cards-item__text">{item.size}</p>
                    <p className="bests__cards-item__text">{item.condition}</p>
                </div>
                <div className="bests__cards-item__review">
                    <div className="bests__cards-item-rewiev-left">
                        <Star/>
                    <Star/>
                    <Star/>
                    <Star/>
                    <Star/>
                    </div>
                    <div className="bests__cards-item-rewiev__right">
                        <p className="bests__cards-item__text">{item.rewiev}</p>
                    </div>
                </div>
                <div className="bests__cards-item-border"></div>
                <div className="bests__cards-item__price">
                    <p className="bests__cards-item-price__numb">{item.price}</p>
                    <div className="bests__cards-item__price-right">
                        <Scales/>
                        <Favourites/>
                    </div>
                </div>
                <div className="bests__cards-item__button">В корзину <Cart/></div>
            </div>
                </SwiperSlide>
                ))
            }
      </Swiper>
        </div>
      </div>
    </section>
  )
}

export default Bests
