import { Link } from "react-router-dom"
// import banner from "/images/banner.svg" 
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import './style/styles.css';

// import required modules
import { Pagination } from 'swiper/modules';


function Banner() {
    return (
        <section className="banner">
            <div className="banner__catalog">
                <div className="container">
                    <div className="banner__catalog__wrap">
                        <div className="banner__catalog-wrap-item">
                            <Link className="banner__catalog__wrap-item-text">Каталог-ножей <span className="span"></span>
                            </Link>
                            <div className="banner__catalog-hidden">
                                <div className="banner__catalog-hidden-header">
                                    <Link className="banner__catalog-hidden-header__item">Категория ножей</Link>
                                    <Link className="banner__catalog-hidden-header__item">Производство ножей</Link>
                                    <Link className="banner__catalog-hidden-header__item">Сувенирные изделия</Link>
                                    <Link className="banner__catalog-hidden-header__item">Ножи по маркам стали</Link>
                                    <Link className="banner__catalog-hidden-header__item">Сопуствуещие товары</Link>
                                </div>
                            </div>
                        </div>
                        <div className="banner__catalog-wrap-item">
                            <Link className="banner__catalog__wrap-item-text">Клинковое оружие <span className="span"></span>
                            </Link>
                            <div className="banner__catalog-hidden">
                                <div className="banner__catalog-hidden-header">
                                    <Link className="banner__catalog-hidden-header__item">Категория ножей</Link>
                                    <Link className="banner__catalog-hidden-header__item">Производство ножей</Link>
                                    <Link className="banner__catalog-hidden-header__item">Ножи по маркам стали</Link>
                                    <Link className="banner__catalog-hidden-header__item">Заточка и полмровка ножей</Link>
                                    <Link className="banner__catalog-hidden-header__item">Ножевая мастерская</Link>
                                </div>
                            </div>
                        </div>
                        <div className="banner__catalog-wrap-item">
                            <Link className="banner__catalog__wrap-item-text">Сувенирные изделия <span className="span"></span>
                            </Link>
                            <div className="banner__catalog-hidden">
                                <div className="banner__catalog-hidden-header">
                                    <Link className="banner__catalog-hidden-header__item">Категория ножей</Link>
                                    <Link className="banner__catalog-hidden-header__item">Производство ножей</Link>
                                    <Link className="banner__catalog-hidden-header__item">Ножи по маркам стали</Link>
                                    <Link className="banner__catalog-hidden-header__item">Заточка и полмровка ножей</Link>
                                    <Link className="banner__catalog-hidden-header__item">Ножевая мастерская</Link>
                                </div>
                            </div>
                        </div>
                        <div className="banner__catalog-wrap-item">
                            <Link className="banner__catalog__wrap-item-text">Фонари ARMYTEK <span className="span"></span>
                            </Link>
                            <div className="banner__catalog-hidden">
                                <div className="banner__catalog-hidden-header">
                                    <Link className="banner__catalog-hidden-header__item">Категория ножей</Link>
                                    <Link className="banner__catalog-hidden-header__item">Производство ножей</Link>
                                    <Link className="banner__catalog-hidden-header__item">Ножи по маркам стали</Link>
                                    <Link className="banner__catalog-hidden-header__item">Заточка и полмровка ножей</Link>
                                    <Link className="banner__catalog-hidden-header__item">Ножевая мастерская</Link>
                                </div>
                            </div>
                        </div>
                        <div className="banner__catalog-wrap-item">
                            <Link className="banner__catalog__wrap-item-text">Сопуствуещие товары <span className="span"></span>
                            </Link>
                            <div className="banner__catalog-hidden">
                                <div className="banner__catalog-hidden-header">
                                    <Link className="banner__catalog-hidden-header__item">Категория ножей</Link>
                                    <Link className="banner__catalog-hidden-header__item">Производство ножей</Link>
                                    <Link className="banner__catalog-hidden-header__item">Ножи по маркам стали</Link>
                                    <Link className="banner__catalog-hidden-header__item">Заточка и полмровка ножей</Link>
                                    <Link className="banner__catalog-hidden-header__item">Ножевая мастерская</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
                <div className="banner__wrap">
                    
                    <Swiper pagination={true} modules={[Pagination]} className="mySwiper">
        <SwiperSlide><div className="banner__opacity-bg">
                        <h1 className="banner__title">Интернет магазин сертифицированных</h1>
                        <h3 className="banner__text">златоустовских ножей</h3>
                        <p className="banner__desc">Добро пожаловать на официальный сайт «ЗЛАТМАКС»! В нашем магазине
                            представлен наиболее широкий выбор Златоустовских ножей от Златоустовских
                            Оружейных Фабрик и компаний, мы являемся официальными поставщиками.</p>
                            <button className="banner__button">Подробнее</button>
                    </div></SwiperSlide>
        <SwiperSlide>Slide 2</SwiperSlide>
        <SwiperSlide>Slide 3</SwiperSlide>
        <SwiperSlide>Slide 4</SwiperSlide>
        <SwiperSlide>Slide 5</SwiperSlide>
        <SwiperSlide>Slide 6</SwiperSlide>
        <SwiperSlide>Slide 7</SwiperSlide>
        <SwiperSlide>Slide 8</SwiperSlide>
        <SwiperSlide>Slide 9</SwiperSlide>
      </Swiper>
                </div>
    
        </section>
    )
}

export default Banner
