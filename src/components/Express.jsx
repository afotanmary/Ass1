import "./css/Express.css";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";

const Express = () => {
  return (
    <div className="Express_Holder">
      <div className="Express_Best">
        <article className="Express_Sellers">
          <h2>Best Sellers</h2>
          <button className="Btn_Holder">View all</button>
        </article>
      </div>

      <div className="Card_Wrapper">
        <div className="Arrow_Wrapper">
          <IoIosArrowBack />
        </div>
        <div className="Cards_Design">
          <article className="Cards_Holder">
            <img
              src="https://boblogisticsworldwide.com/cdn/shop/files/IMG-4439.jpg?v=1789227086&width=300"
              alt=""
            />
            <span className="Express_Delivery">Express Delivery</span>
          </article>
          <div className="Cards_Description">
            <p>Mixed pink peonies flower</p>
            <span>
              {" "}
              <p>(Standard Delivery)</p>
            </span>
          </div>
          <div className="Price_Tags">
            <p>₦55,000.00</p>
          </div>
          <div className="Deliveries">
            <small>Express delivery, date shown at checkout.</small>
          </div>
          <div className="Btn_Container">
            <button className="Btn_Holder1">Add to cart</button>
            <button className="Btn_Holder2">Buy now</button>
          </div>
        </div>
        <div className="Cards_Design">
          <article className="Cards_Holder">
            <img
              src="https://boblogisticsworldwide.com/cdn/shop/files/IMG_3238.jpg?v=1790760358&width=300"
              alt=""
            />
            <span className="Express_Delivery">Express Delivery</span>
          </article>
          <div className="Cards_Description">
            <p>
              Eternal Light glass Flower Rose Gift with love card( Usa Express
              Delivery)
            </p>
          </div>
          <div className="Price_Tags">
            <p>₦70,000.00</p>
          </div>
          <div className="Deliveries">
            <small>Delivered in 5-7 days.</small>
          </div>
          <div className="Btn_Container">
            <button className="Btn_Holder1">Add to cart</button>
            <button className="Btn_Holder2">Buy now</button>
          </div>
        </div>
        <div className="Cards_Design">
          <article className="Cards_Holder">
            <img
              src="https://boblogisticsworldwide.com/cdn/shop/files/FullSizeRender_455538ac-501f-4011-9627-788f8b12d917.jpg?v=1792073229&width=300"
              alt=""
            />
            <span className="Express_Delivery">Express Delivery</span>
          </article>
          <div className="Cards_Description">
            <p>
              Eternal Light Flower Rose Gift - Ideal Gift for her LR ( Usa
              Express )
            </p>
          </div>
          <div className="Price_Tags">
            <p>₦60,000.00</p>
          </div>
          <div className="Deliveries">
            <small>Express delivery, date shown at checkout.</small>
          </div>
          <div className="Btn_Container">
            <button className="Btn_Holder1">Add to cart</button>
            <button className="Btn_Holder2">Buy now</button>
          </div>
        </div>
        <div className="Cards_Design">
          <article className="Cards_Holder">
            <img
              src="https://boblogisticsworldwide.com/cdn/shop/files/FullSizeRender_d0e1bbc0-00ba-4697-a0a4-2ee5f9604ab5.jpg?v=1792050168&width=300"
              alt=""
            />
            <span className="Express_Delivery">Express Delivery</span>
          </article>
          <div className="Cards_Description">
            <p>4 in 1 Luxury Perfume H (Standard Shipping)</p>
          </div>
          <div className="Price_Tags">
            <p>₦70,000.00</p>
          </div>
          <div className="Deliveries">
            <small>Delivered in 3-5 days.</small>
          </div>
          <div className="Btn_Container">
            <button className="Btn_Holder1">Add to cart</button>
            <button className="Btn_Holder2">Buy now</button>
          </div>
        </div>
        <div className="Cards_Design">
          <article className="Cards_Holder">
            <img
              src="https://boblogisticsworldwide.com/cdn/shop/files/E5390950-5996-475E-A2E0-6707AC8FBF6F.jpg?v=1791670429&width=300"
              alt=""
            />
            <span className="Express_Delivery">Express Delivery</span>
          </article>
          <div className="Cards_Description">
            <p>Lovely Men gift set (Standard Delivery)</p>
          </div>
          <div className="Price_Tags">
            <p>₦80,000.00</p>
          </div>
          <div className="Deliveries">
            <small>Standard delivery, date shown at checkout.</small>
          </div>
          <div className="Btn_Container">
            <button className="Btn_Holder1">Add to cart</button>
            <button className="Btn_Holder2">Buy now</button>
          </div>
        </div>
        <div className="Cards_Design">
          <article className="Cards_Holder">
            <img
              src="https://boblogisticsworldwide.com/cdn/shop/files/FullSizeRender_0e96fa7e-b417-4581-94a2-bc2c4f652e18.jpg?v=1788548973&width=300"
              alt=""
            />
            <span className="Express_Delivery">Express Delivery</span>
          </article>
          <div className="Cards_Description">
            <p>
              Teddy Bear Stuffed Animal 47 Inch Red Plush Gift (USA Express
              Delivery)
            </p>
          </div>
          <div className="Price_Tags">
            <p>₦80,000.00</p>
          </div>
          <div className="Deliveries">
            <small>Standard delivery, date shown at checkout.</small>
          </div>
          <div className="Btn_Container">
            <button className="Btn_Holder1">Add to cart</button>
            <button className="Btn_Holder2">Buy now</button>
          </div>
        </div>
        <div className="Arrow_Wrapper">
          <IoIosArrowForward style={{ fontSize: "20px" }} />
        </div>
      </div>
    </div>
  );
};

export default Express;
