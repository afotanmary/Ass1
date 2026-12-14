import "./css/Header1.css";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoIosSearch } from "react-icons/io";
import { RiArrowDropDownLine } from "react-icons/ri";
import { RiAccountCircleLine } from "react-icons/ri";
import { BsMinecartLoaded } from "react-icons/bs";
import { IoMdClose } from "react-icons/io";
import { useEffect, useState } from "react";
import MenuDropdown from "./MenuDropdown";

const Header1 = () => {
  const [toggle, setToggle] = useState(false);
  const [category, setCategory] = useState([]);
  const [product, setProduct] = useState([]);
  const showCategories = () => {
    setToggle(!toggle);
  };

  const getCat = async () => {
    const url1 = "https://fakestoreapi.com/products/categories";
    const res = await fetch(url1, {
      method: "GET",
    });

    const data1 = await res.json();
    setCategory(data1);
  };

  const getProduct = async () => {
    const url2 = "https://fakestoreapi.com/products";
    const res = await fetch(url2, {
      method: "GET",
    });

    const data2 = await res.json();
    setProduct(data2);
    // console.log(data);
  };

  useEffect(() => {
    getProduct();
    getCat();
  }, []);

  console.log(toggle);
  return (
    <section className="Header_Holder">
      <div className="Header_Nav">
        <div className="First_Nav">
          <div className="Ham_Div">
            {toggle ? (
              <IoMdClose onClick={showCategories} />
            ) : (
              <RxHamburgerMenu
                style={{ fontSize: "25px" }}
                onClick={showCategories}
              />
            )}

            <div className="Image_Container">
              <img
                src="https://boblogisticsworldwide.com/cdn/shop/files/Boblogostics_6f0b981d-2742-47ad-a242-a0c25d0df5f2.png?v=1787283154&width=90"
                alt=""
              />
              {toggle ? (
                <div className="Show_Categories">
                  <MenuDropdown category={category} product={product} />
                </div>
              ) : null}
            </div>
          </div>

          <div className="Search_Holder">
            <input
              type="search"
              placeholder="Search"
              style={{ fontSize: "15px" }}
            />
            <div className="Search_IconHolder">
              <IoIosSearch style={{ color: "white", fontSize: "22px" }} />
            </div>
          </div>
          <article className="Second_Search">
            <div className="Img_Holder">
              <img
                src="data:image/png;base64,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"
                alt=""
              />
            </div>
            <p>Sending to:</p>
            <b>United State</b>
            <div>
              <RiArrowDropDownLine
                style={{
                  display: "flex",
                  alignItems: "center",
                  fontSize: "30px",
                }}
              />
            </div>
          </article>
        </div>
        <div className="Second_Nav">
          <RiAccountCircleLine style={{ fontSize: "30px" }} />
          <BsMinecartLoaded style={{ fontSize: "30px" }} />
        </div>
      </div>
    </section>
  );
};

export default Header1;
