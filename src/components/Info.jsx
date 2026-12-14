import "./css/Info.css";

const Info = (props) => {
  return (
    <div className="Card_Design">
      <article className="Card_Holder" key={props.id}>
        <h3>{props.user}</h3>
      </article>
      <div className="Card_Description">
        <h3>{props.email}</h3>
      </div>
      <div className="Price_Tag">
        <p>{props.number}</p>
      </div>
      <div className="House_Address">
        <p>{props.address}</p>
      </div>
    </div>
  );
};

export default Info;
