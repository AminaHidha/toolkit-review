import React from "react";
import { useSelector } from "react-redux";

const DisplayData = () => {
  const text = useSelector((state) => state.data.text);

  return (
    <div style={{textAlign:"center"}}>
      <h3>Displayed Data:</h3>
      <p>{text ? text : "Nothing yet..."}</p>
    </div>
  );
};

export default DisplayData;
