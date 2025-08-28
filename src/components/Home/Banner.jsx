import { Link } from "react-router-dom"
// import banner from "/images/banner.svg" 
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import './style/styles.css';
import { Autoplay, Pagination } from 'swiper/modules';

import banner_right from "/images/knife-img.png"
import { BannerCatalogItems, BannerItems } from "../../data/data.jsx";
import { useEffect } from "react";
 


function Banner() {
    useEffect(()=>{ 
        const CatalogItemTexts = document.querySelectorAll(".banner__catalog__wrap-item-text") 
        const CatalogHiddens = document.querySelectorAll(".banner__catalog-hidden")

        CatalogItemTexts.forEach(el=>{
            el.addEventListener('click', function(){
                
                CatalogHiddens.forEach((item) => {
                    if(item.classList.contains('active')){
                        item.classList.remove('active')
                    }
                    else{
           
                    for(let i = 0;  i<CatalogItemTexts.length; i++){
                       CatalogItemTexts[i].classList.contains('active') ? CatalogItemTexts[i].classList.remove('active') : CatalogItemTexts[i].classList.add('active')
                    }
                    item.classList.add('active')
                }    
        }) 
            })
        })
    },[])



    
 
    return (
        <section className="banner">
            <div className="banner__catalog">
                <div className="container">
                    <div className="banner__catalog__wrap">
                        {
                            BannerCatalogItems.map(item => (
                                <div className="banner__catalog-wrap-item" key={item.id}>
                            <Link className="banner__catalog__wrap-item-text">{item.title}<span className="span"></span>
                            </Link>
                            <div className="banner__catalog-hidden">
                                <div className="container">
                                    <div className="banner__catalog-hidden-header" >
                                    <Link className="banner__catalog-hidden-header__item">{item.text_1}</Link>
                                    <Link className="banner__catalog-hidden-header__item">{item.text_1}</Link>
                                    <Link className="banner__catalog-hidden-header__item">{item.text_1}</Link>
                                    <Link className="banner__catalog-hidden-header__item">{item.text_1}</Link>
                                    <Link className="banner__catalog-hidden-header__item">{item.text_1}</Link>
                                </div>
                                <div className="banner__header-item-border"></div>
                                <div className="banner__catalog-hidden-main">
                                    <div className="banner__catalog-hidden-menu__item">
                                        <Link className="banner__catalog-hidden-item__text">Разделочные ножи</Link>
                                        <Link className="banner__catalog-hidden-item__text">Туристические ножи</Link>
                                        <Link className="banner__catalog-hidden-item__text">Ножи охотничьиБулатные ножи</Link>
                                        <Link className="banner__catalog-hidden-item__text">Булатные ножи</Link>
                                        <Link className="banner__catalog-hidden-item__text">Ножи из дамаска</Link>
                                        <Link className="banner__catalog-hidden-item__text">Тактического назначения</Link>
                                        <Link className="banner__catalog-hidden-item__text">Метательные ножи</Link>
                                        <Link className="banner__catalog-hidden-item__text">Мачете и кукри</Link>
                                        <Link className="banner__catalog-hidden-item__text">Ножи кухонные</Link>
                                    </div>
                                    <div className="banner__catalog-hidden-menu__item">
                                        <Link className="banner__catalog-hidden-item__text">Ножи АИР</Link>
                                        <Link className="banner__catalog-hidden-item__text">Ножи ЗИК</Link>
                                        <Link className="banner__catalog-hidden-item__text">Ножи ЗЗОСС</Link>
                                        <Link className="banner__catalog-hidden-item__text">Ножи РОСоружие</Link>
                                        <Link className="banner__catalog-hidden-item__text">Ножи Оружейник</Link>
                                        <Link className="banner__catalog-hidden-item__text">Булат Сергея Баранова</Link>
                                        <Link className="banner__catalog-hidden-item__text">Булат Андрея Умерова</Link>
                                        <Link className="banner__catalog-hidden-item__text">Ножи Златко</Link>
                                        <Link className="banner__catalog-hidden-item__text">Ножи Стиль-М</Link>
                                        <Link className="banner__catalog-hidden-item__text">Оружейная компания</Link>
                                    </div>
                                    <div className="banner__catalog-hidden-menu__item">
                                        <Link className="banner__catalog-hidden-item__text">Ножи из стали 40х102С2М</Link>
                                        <Link className="banner__catalog-hidden-item__text">Ножи из стали 95х18</Link>
                                        <Link className="banner__catalog-hidden-item__text">Ножи из стали 100х13м</Link>
                                        <Link className="banner__catalog-hidden-item__text">Ножи из стали 110х18м-ШД</Link>
                                        <Link className="banner__catalog-hidden-item__text">Ножи из стали ЭИ-107 ТЦ</Link>
                                        <Link className="banner__catalog-hidden-item__text">Ножи из стали 50х14МФ</Link>
                                        <Link className="banner__catalog-hidden-item__text">Ножи из стали AUS-8</Link>
                                        <Link className="banner__catalog-hidden-item__text">Ножи из стали К340</Link>
                                        <Link className="banner__catalog-hidden-item__text">Ножи из стали M390</Link>
                                        <Link className="banner__catalog-hidden-item__text">Ножи из стали ЭП-766</Link>
                                    </div>
                                    <div className="banner__catalog-hidden-menu__item">
                                        <Link className="banner__catalog-hidden-item__text">Паста ГОИ</Link>
                                        <Link className="banner__catalog-hidden-item__text">Алмазная паста</Link>
                                        <Link className="banner__catalog-hidden-item__text">Бруски и камни для заточки</Link>
                                        <Link className="banner__catalog-hidden-item__text">Заточные системы</Link>
                                    </div>
                                    <div className="banner__catalog-hidden-menu__item">
                                        <Link className="banner__catalog-hidden-item__text">Ножевые клинки</Link>
                                        <Link className="banner__catalog-hidden-item__text">Заготовки для ножей</Link>
                                        <Link className="banner__catalog-hidden-item__text">Литье для ножей</Link>
                                        <Link className="banner__catalog-hidden-item__text">Материалы для рукоятей</Link>
                                        <Link className="banner__catalog-hidden-item__text">Уход за рукоятиями ножей</Link>
                                    </div>
                                </div>
                                <div className="banner__header-item-border"></div>
                                <div className="banner__catalog-hidden__all">
                                    <Link className="banner__catalog-hidden-all__item">Смотреть все</Link>
                                </div>
                                </div>
                                
                            </div>
                        </div>
                            ))
                        }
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
