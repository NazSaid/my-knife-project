import React from "react";
import light from "/images/light.png";
function Others() {
  return (
    <section className="others">
      <div className="container">
        <div className="others__wrap">
          <div className="others__card-1">
            <div className="others__item-left">
              <h3 className="others__title">Lightings</h3>
              <div className="others__border"></div>
              <p className="others__text">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </p>
              <button className="others__button">More about this</button>
            </div>
            <div className="others__item-right">
              <img src={light} alt="light" className="others__right__img" />
            </div>
          </div>
          <div className="others__card-1">
            <div className="others__item-left">
              <h3 className="others__title">Lightings</h3>
              <div className="others__border"></div>
              <p className="others__text">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </p>
              <button className="others__button">More about this</button>
            </div>
            <div className="others__item-right">
              <img src={light} alt="light" className="others__right__img" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Others;
