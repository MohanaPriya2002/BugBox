import React from 'react'
import "./Card.css"
import { colors } from '@mui/material'
const Card = ({img,title,content,grade}) => {
  return (
   <div style={{ backgroundImage: `url(${img})` }} className="card">
          <div className="card-body container">
            <p style={{color:"MenuText", fontWeight:700}}>{content}</p>
            <p className="author" style={{color:"#e45f14"}}>{title}</p>
            <p style={{color:"HighlightText"}}>{grade}</p>
          </div>
        </div>
    )
}

export default Card