import React from "react";
import { ArticlesCards } from "../../data/data";
function Articles() {
  return <section className="articles">
    <div className="container">
      <div className="articles__wrap">
        <div className="articles__text">
          <div className="articles__text__title">Наши статьи</div>
        </div>
        <div className="articles__cards" >
          {
            ArticlesCards.map(item=> (
            <div className="articles__cards-item"key={item.id}>
              <img src={item.img} alt="" className="articles__cards-item__img" />
              <h4 className="articles__cards-item__title">{item.title}</h4>
              <p className="articles__cards-item__text">24.07.2019</p>
            </div>
            ))
          }
          </div>
      </div>
    </div>
  </section>;
}

export default Articles;
