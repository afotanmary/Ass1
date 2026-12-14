import "./css/Hero.css";
import React, { useEffect, useState } from "react";

const Hero = () => {
  const [image, setImage] = useState([
    "https://boblogisticsworldwide.com/cdn/shop/files/BOB_2.png?v=1787284040&width=1600",
    "https://boblogisticsworldwide.com/cdn/shop/files/BOB1.png?v=1787284040&width=1600",
    "https://boblogisticsworldwide.com/cdn/shop/files/BOB_3.png?v=1787284040&width=1600",
  ]);

  const [number, setNumber] = useState(0);

  const changeImage = () => {
    setInterval(() => {
      setNumber(number + 1);
    }, 10000);
    return () => clearInterval(changeImage);
  };

  useEffect(() => {
    changeImage();
    Add();
  }, []);

  const Add = () => {
    setNumber(number + 1);
  };

  const Sub = () => {
    if (number > 0) {
      setNumber(number - 1);
    } else {
      setNumber(0);
    }
  };
  return (
    <div className="Hero_Holder">
      <img src={image[number % image.length]} alt="" />
    </div>
  );
};

export default Hero;
