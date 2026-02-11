import React from "react";
import "./ButtonComponent.css";

const ButtonComponent = ({ onClick }) => {
  return (
    <button className="button" onClick={onClick}>
      Add your task
    </button>
  );
};

export default ButtonComponent;
