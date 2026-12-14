import "./css/Cart.css";

const Cart = (props) => {
  return (
    <div className="Cart_Holder">
      <p className="Cart_names">{props.names}</p>
    </div>
  );
};

export default Cart;
