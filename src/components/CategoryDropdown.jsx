import React from "react";
import "./css/Menudropdown.css";
const CategoryDropdown = ({ category, index, indexHolder, changeIndex }) => {
  return (
    <div
      className={`category ${index === indexHolder ? "Active" : null}`}
      key={index}
      onClick={() => changeIndex(index)}
    >
      {category}
      <h3></h3>
    </div>
  );
};

export default CategoryDropdown;
