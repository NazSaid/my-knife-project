import React from "react";
import { Link } from "react-router-dom";
import RightYellowArrow from "../../svg/RightArrowYellow";
import { SwiperSlide,Swiper  } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import fox_knife from "/images/fox-knife.png";
import Star from "../../svg/Star";
import Scales from "../../svg/Scales";
import Cart from "../../svg/Cart";
import Favourites from "../../svg/Favourites";
import { BestsCards } from "../../data/data";

function New() {
  return (
    <section className="news">
      <div className="news__bg-opacity"></div>
      <div className="container">
        <div className="news__wrap">
          <div className="news__left">
            <h2 className="news__left-title">Новинки</h2>
            <div className="news__left-desc">
              Добро пожаловать на официальный сайт «ЗЛАТМАКС»! В нашем магазине
              представлен наиболее широкий выбор Златоустовских ножей от
              Златоустовских Оружейных Фабрик и компаний, мы являемся
              официальными поставщиками.
            </div>
            
              <Link className="news__left-more__link">
                Больше новинок
                <RightYellowArrow />
              </Link>
          
          </div>
          <div className="news__right">
            <Swiper
        slidesPerView={3}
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
      </div>
    </section>
  );
}

export default New;
