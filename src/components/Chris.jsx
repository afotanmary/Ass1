import React, { useEffect, useState } from "react";
import "../styles/product-container.css";
import ProductCard from "./ProductCard";
import axios from "axios";

const ProductContainer = () => {
  const [products, setProducts] = useState([]);
  console.log(products);

  //   async function fetchRoyal() {
  //     try {
  //       const API_URL = "https://fakestoreapi.com";
  //       const response = await fetch("https://fakestoreapi.com/pro", {method: "GET", headers: {
  //         // "Authorization": `bearer ${}`
  //       }});
  //       const data = await response.json();
  //       console.log(response);
  //       console.log(data);
  //     } catch (error) {
  //       console.error("error fetching data", error);
  //     }
  //   }

  async function fetchDataWithAxios() {
    try {
      const response = await axios.get("https://fakestoreapi.com/products");
      //   console.log(response);
      setProducts(response.data);
    } catch (error) {
      console.error("Error from axios:", error);
    }
  }

  useEffect(() => {
    fetchDataWithAxios();
  }, []);

  return (
    <div className="product_container">
      <div className="product_wrapper">
        <h4>Our Products</h4>
        <div className="product_holder"></div>
      </div>
    </div>
  );
};

export default ProductContainer;
