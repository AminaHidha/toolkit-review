import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setText } from "./dataslice";
import { useNavigate } from "react-router-dom";

const InputBox = () => {
    const nav = useNavigate()
  const [inputValue, setInputValue] = useState("");
  const dispatch = useDispatch();

  const handleClick = () => {
    if (inputValue.trim()) {
      dispatch(setText(inputValue)); 
      setInputValue(""); 
    }
  };

  return (
    <div style={{ textAlign:"center" }}>
      <input
        type="text"
        placeholder="Enter here"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
       
      />
     <button
  onClick={() => {
    handleClick();
    nav("/displaydata"); }}>
        Submit
      </button>
    </div>
  );
};

export default InputBox;
