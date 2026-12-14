import React, { useEffect, useState } from "react";
import "./css/Carousel.css";
import "../App.css";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";

const UseState = () => {
  const [data, setData] = useState([
    "All things are possible.",
    "You can start all over as much as you want.",
    "Rest if you need to but never quit.",
    "Believe Again.",
    "The sky is big enough, soar!",
  ]);

  const [image, setImage] = useState([
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4r1wryJuxb1VElqIHCalWkNaSGN08UvCwL0_xVr500A&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSd3csTY67EjpjL9OGfWJ0ukx7IKQIoig-4H9Bk6eL04g&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRk8p6Sfdlz8byGrUd9QwCXd5RD4mDspjRX2ja1t1DXcA&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSw9ymPelHvvgjxVT-dV95YFmkdlhxQN3Gv4N1A48h76A&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKar9pT0ZfVcnMBK75m6XpAh7bQY8xuzpVs7C5vm6Abg&s=10",
  ]);

  const [number, setNumber] = useState(0);
  console.log(number);

  const changeImage = () => {
    setInterval(() => {
      setNumber(number + 1);
    }, 2000);
  };

  // const changeMage = () => {
  //   setTimeout(() => {
  //     setNumber(number + 1);
  //   }, 3000);
  // };

  useEffect(() => {
    changeImage();
    // changeMage();
  }, [number]);
   
  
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
    <div className="Carousel_Body">
      <div className="Carousel">
        <h2>{data[number % data.length]}</h2>
        <img src={image[number % data.length]} alt="" />

        <div className="Button_Holder">
          <button onClick={Add}>
            <IoIosArrowForward />
          </button>
          <button onClick={Sub}>
            <IoIosArrowBack />
          </button>
        </div>
      </div>
    </div>
  );
};

export default UseState;
