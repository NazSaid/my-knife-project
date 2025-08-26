import { Link } from "react-router-dom"
// import banner from "/images/banner.svg" 
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import './style/styles.css';
import { Autoplay, Pagination } from 'swiper/modules';

import banner_right from "/images/knife-img.png"
import { BannerItems } from "../../data/data.jsx";
import ok_banner from  '/images/ok-banner.png'
import { useEffect, useRef } from "react";
 


function Banner() {
    let BannerRef = useRef([])
    let HiddenRef = useRef([])
    useEffect(()=>{
   
    },[])

    
 
    return (
        <section className="banner">
            <div className="banner__catalog">
                <div className="container">
                    <div className="banner__catalog__wrap">
                        <div className="banner__catalog-wrap-item">
                            <Link className="banner__catalog__wrap-item-text" ref={BannerRef}>Каталог-ножей <span className="span"></span>
                            </Link>
                            <div className="banner__catalog-hidden" ref={HiddenRef}>
                                <div className="banner__catalog-hidden-header" >
                                    <Link className="banner__catalog-hidden-header__item">Категория ножей</Link>
                                    <Link className="banner__catalog-hidden-header__item">Производство ножей</Link>
                                    <Link className="banner__catalog-hidden-header__item">Сувенирные изделия</Link>
                                    <Link className="banner__catalog-hidden-header__item">Ножи по маркам стали</Link>
                                    <Link className="banner__catalog-hidden-header__item">Сопуствуещие товары</Link>
                                </div>
                            </div>
                        </div>
                        <div className="banner__catalog-wrap-item">
                            <Link className="banner__catalog__wrap-item-text" ref={BannerRef}>Клинковое оружие <span className="span"></span>
                            </Link>
                            <div className="banner__catalog-hidden" ref={HiddenRef}>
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
                            <Link className="banner__catalog__wrap-item-text" ref={BannerRef}>Сувенирные изделия <span className="span"></span>
                            </Link>
                            <div className="banner__catalog-hidden" ref={HiddenRef}>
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
                            <Link className="banner__catalog__wrap-item-text" ref={BannerRef}>Фонари ARMYTEK <span className="span"></span>
                            </Link>
                            <div className="banner__catalog-hidden" ref={HiddenRef}>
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
                            <Link className="banner__catalog__wrap-item-text" ref={BannerRef}>Сопуствуещие товары <span className="span"></span>
                            </Link>
                            <div className="banner__catalog-hidden" ref={HiddenRef}>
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

                <Swiper loop={true} slidesPerView={1} pagination={true} modules={[Pagination, Autoplay]} autoplay={{
                    delay:4000,
                    disableOnInteraction:false,

                }}
                
                className="mySwiper">
                    <SwiperSlide>
                        <div className="banner__bg-opac"></div>
                        <div className="container">
                            <div className="banner__wrapper">
                                <div className="banner__left">
                                    <h1 className="banner__title">Интернет магазин сертифицированных</h1>
                                    <h3 className="banner__text">златоустовских ножей</h3>
                                    <p className="banner__desc">Добро пожаловать на официальный сайт «ЗЛАТМАКС»! В нашем магазине
                                        <span className="span-1">представлен наиболее широкий выбор Златоустовских ножей от Златоустовских</span>
                                        <span>Оружейных Фабрик и компаний, мы являемся официальными поставщиками.</span></p>
                                    <button className="banner__button">Подробнее</button>
                                </div>
                                <div className="banner__right">
                                    <img src={banner_right} alt="banner-right-knife" className="banner-right__img" />
                                </div>
                            </div>
                            <div className="banner__bottom">
                                {
                                    BannerItems.map(item => (
                                        <div className="banner-bottom__item" key={item.id}>
                                            {item.img}
                                            <p className="banner-bottom-item__text">{item.text}</p>
                                        </div>
                                    ))
                                }

                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide><div className="banner__bg-opac"></div>
                        <div className="container">
                            <div className="banner__wrapper">
                                <div className="banner__left">
                                    <h1 className="banner__title">Интернет магазин сертифицированных</h1>
                                    <h3 className="banner__text">златоустовских ножей</h3>
                                    <p className="banner__desc">Добро пожаловать на официальный сайт «ЗЛАТМАКС»! В нашем магазине
                                        <span className="span-1">представлен наиболее широкий выбор Златоустовских ножей от Златоустовских</span>
                                        <span>Оружейных Фабрик и компаний, мы являемся официальными поставщиками.</span></p>
                                    <button className="banner__button">Подробнее</button>
                                </div>
                                <div className="banner__right">
                                    <img src={banner_right} alt="banner-right-knife" className="banner-right__img" />
                                </div>
                            </div>
                            <div className="banner__bottom">
                                 {
                                    BannerItems.map(item => (
                                        <div className="banner-bottom__item" key={item.id}>
                                            {item.img}
                                            <p className="banner-bottom-item__text">{item.text}</p>
                                        </div>
                                    ))
                                }

                            </div>
                        </div></SwiperSlide>
                    <SwiperSlide><div className="banner__bg-opac"></div>
                        <div className="container">
                            <div className="banner__wrapper">
                                <div className="banner__left">
                                    <h1 className="banner__title">Интернет магазин сертифицированных</h1>
                                    <h3 className="banner__text">златоустовских ножей</h3>
                                    <p className="banner__desc">Добро пожаловать на официальный сайт «ЗЛАТМАКС»! В нашем магазине
                                        <span className="span-1">представлен наиболее широкий выбор Златоустовских ножей от Златоустовских</span>
                                        <span>Оружейных Фабрик и компаний, мы являемся официальными поставщиками.</span></p>
                                    <button className="banner__button">Подробнее</button>
                                </div>
                                <div className="banner__right">
                                    <img src={banner_right} alt="banner-right-knife" className="banner-right__img" />
                                </div>
                            </div>
                            <div className="banner__bottom" >
                                {
                                    BannerItems.map(item => (
                                        <div className="banner-bottom__item" key={item.id}>
                                            {item.img}
                                            <p className="banner-bottom-item__text">{item.text}</p>
                                        </div>
                                    ))
                                }
                            </div>
                        </div></SwiperSlide>
                </Swiper>
            </div>

        </section>
    )
}

export default Banner
