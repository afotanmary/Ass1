import React, { useState, useEffect } from "react";
import Card from "./Card";

const Api = () => {
  const [allProduct, setAllProduct] = useState([]);
  const Url1 = "https://fakestoreapi.com/products";
  const getData1 = async () => {
    const res = await fetch(Url1, {
      method: "GET",
    });
    const Data1 = await res.json();
    setAllProduct(Data1);
  };

  console.log(allProduct);
  useEffect(() => {
    getData1();
  }, []);
  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        flexWrap: "wrap",
        justifyContent: "center",
      }}
    >
      {allProduct.map((item) => (
        <Card
          item={item.id}
          image={item.image}
          title={item.title}
          price={item.price}
        />
      ))}
    </div>
  );
};

export default Api;
