import React from "react";
import "./css/Menudropdown.css";
import { TbCurrencyNaira } from "react-icons/tb";

const Productdropdown = ({ product, category, indexHolder }) => {
  return (
    <div className="productCard">
      <img src={product.image} alt="" />
      <p className="proTitle">{product.title}</p>
      <p className="proPrice">
        <TbCurrencyNaira style={{ fontSize: "15px" }} />
        {product.price}
      </p>
    </div>
  );
};

export default Productdropdown;
