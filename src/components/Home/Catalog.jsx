import React from 'react'
import { CatalogCards } from '../../data/data'
import knife from '/images/first-knife.png'
function Catalog() {
  return (
    <section className='catalog'>
      <div className="container">
        <div className="catalog__wrap">
            <div className="catalog__cards">
                {
                  CatalogCards.map(item => (
                    <div className="catalog__cards-item" key={item.id}>
                    <div className="catalog__cards-item-left">
                        <h2 className="catalog__cards-items-title">{item.title}</h2>
                    <div className="catalog__cards-item-border"></div>
                    <div className="catalog__cards-item-group">
                      <div className="catalog__cards-item-texts">
                        <div className="catalog__cards-texts__circle"></div>
                        <div className="catalog__cards-texts__subtitle">{item.subtitle}</div>
                    </div>
                     <div className="catalog__cards-item-texts">
                        <div className="catalog__cards-texts__circle"></div>
                        <div className="catalog__cards-texts__subtitle">Туристические</div>
                    </div>
                     <div className="catalog__cards-item-texts">
                        <div className="catalog__cards-texts__circle"></div>
                        <div className="catalog__cards-texts__subtitle">Охотничьи</div>
                    </div>
                    </div>
                    </div>
                    <div className="catalog__cards-item-right">
                        <img src={knife} alt="" className="catalog__cards-item-right-img" />
                    </div>
                    
                </div>
                  ))
                }
            </div>
        </div>
      </div>
    </section>
  )
}

export default Catalog
