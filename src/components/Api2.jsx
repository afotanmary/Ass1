import React, { useEffect, useState } from "react";
import Cart from "./Cart";

const Api2 = () => {
  const [carts, setCarts] = useState([]);
  const Url2 = "https://fakestoreapi.com/products/categories";
  const getData2 = async () => {
    const res = await fetch(Url2, {
      method: "GET",
    });
    const Data2 = await res.json();
    setCarts(Data2);
  };

  console.log(carts);
  useEffect(() => {
    getData2();
  }, []);
  return (
    <div
      className="Api2_Holder"
      //   style={{
      //     display: "flex",
      //     gap: "10px",
      //     flexWrap: "wrap",
      //     justifyContent: "center",
      //   }}
    >
      {carts.map((item, index) => (
        <Cart key={index} names={item} />
      ))}
    </div>
  );
};

export default Api2;
