import "./css/Card.css";

const Card = (props) => {
  return (
    <div className="Card_Design1">
      <article className="Card_Holder1" key={props.id}>
        <img src={props.image} alt="" />
      </article>
      <div className="Card_Description1">
        <h3>{props.title}</h3>
      </div>
      <div className="Price_Tag1">
        <p>${props.price}</p>
      </div>
    </div>
  );
};

export default Card;
