import { useState } from "react";
import "./css/Menudropdown.css";
import CategoryDropdown from "./CategoryDropdown";
import Productdropdown from "./Productdropdown";
import { CiUser } from "react-icons/ci";

const MenuDropdown = ({ category, product }) => {
  const [indexHolder, setIndexHolder] = useState(0);
  console.log("This is product category:", category);

  const changeIndex = (num) => {
    console.log(num);
    setIndexHolder(num);
  };
  console.log("This is indexHolder:", indexHolder);
  return (
    <section className="cat-container">
      <header className="dropDown-header">
        <h3>All Categories</h3>
      </header>

      <article className="down-container">
        <div className="cat-side">
          {category.map((category, index) => (
            <CategoryDropdown
              category={category}
              index={index}
              indexHolder={indexHolder}
              changeIndex={changeIndex}
            />
          ))}
        </div>
        <aside className="ProductCat">
          <div className="cat-wrap">
            <header className="cat-header">
              <h3>{category[indexHolder]}</h3>
              <a href="">See all</a>
            </header>
            <div className="product-wrap">
              {product.map((productItem) =>
                productItem.category === category[indexHolder] ? (
                  <Productdropdown key={productItem.id} product={productItem} />
                ) : null,
              )}
            </div>
          </div>
        </aside>
      </article>

      <article className="footer_wrapper">
        <footer>
          <a href="">Home</a>
          <a href="">Catalog</a>
          <a href="">Contact</a>
          <a href="">Track Your Order</a>
        </footer>

        <footer>
          <span></span>

          <a href="">
            {" "}
            <CiUser style={{ fontSize: "2px" }} />
            Log in
          </a>
        </footer>
      </article>
    </section>
  );
};

export default MenuDropdown;
