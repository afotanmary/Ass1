import { useEffect, useState } from "react";
import Info from "./Info";

const Display = () => {
  const [info, setInfo] = useState([]);
  const Url = "https://jsonplaceholder.typicode.com/users";
  const takeData = async () => {
    const response = await fetch(Url, {
      method: "GET",
    });
    const Data = await response.json();
    setInfo(Data);
  };
  console.log(info);
  useEffect(() => {
    takeData();
  }, []);
  return (
    <>
      {info.map((element) => (
        <Info
          key={element.id}
          user={element.user}
          email={element.email}
          number={element.number}
          address={element.address}
        />
      ))}
    </>
  );
};

export default Display;
