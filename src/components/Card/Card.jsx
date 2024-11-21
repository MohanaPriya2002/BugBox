import React from "react";
import "./Card.css";
import { colors } from "@mui/material";
const Card = ({ img, title, content, grade }) => {
  return (
    <div
      style={{ backgroundImage: `url(${img})` }}
      className="card bg-cover flex"
    >
      <div className="p-4 flex  gap-4 flex-col">
        <p style={{ color: "MenuText", fontWeight: 700 }}>{content}</p>
        <div className="mt-auto border-green-800">
          <p className="author" style={{ color: "#e45f14" }}>
            {title}
          </p>
          <p style={{ color: "HighlightText" }}>{grade}</p>
        </div>
      </div>
    </div>
  );
};

export default Card;
