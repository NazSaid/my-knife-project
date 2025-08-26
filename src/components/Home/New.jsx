import React from "react";
import { Link } from "react-router-dom";
import RightYellowArrow from "../../svg/RightArrowYellow";
import Swiper from "swiper";
import { SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
// import fox_knife from "/images/fox-knife.png";
// import Star from "../../svg/Star";
// import Scales from "../../svg/Scales";
// import Cart from "../../svg/Cart";
// import Favourites from "../../svg/Favourites";
// import { BestsCards } from "../../data/data";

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
            <div className="news__left-more">
              <Link className="news__left-more__link">
                Больше новинок
                <RightYellowArrow />
              </Link>
            </div>
          </div>
          <div className="news__right">
            
          </div>
        </div>
      </div>
    </section>
  );
}

export default New;
