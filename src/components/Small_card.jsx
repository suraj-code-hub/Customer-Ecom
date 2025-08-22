import React from 'react'
import { IoMdAdd } from "react-icons/io";
// import img_1 from "../../public/card1.jpg";

const Small_card = (Props) => {
  return (
    <>
      <div className="smail-card-head">
        {/* <h3 className="smail-card-title">Products with "Gokhru" as primary ingredient</h3> */}
        <div className="small-card-main">
          <div className="small-card-img">
            <img 
            src={Props.img}  
            alt="img" 
            className="small-card-imagee"/>
          </div>
          <div className="small-card-text">
            <h2>{Props.title}</h2>
            <h2>{Props.tittle}</h2>
            <h2>{Props.title_h}</h2>
            <div className="iomd"><IoMdAdd /></div>
          </div>
        </div>
        
      </div>
    </>
  )
}

export default Small_card
