import * as React from "react";
import ImageList from "@mui/material/ImageList";
import ImageListItem from "@mui/material/ImageListItem";
import image1 from "../../images/Image1.jpg";
import image2 from "../../images/Image2.jpg";
import image3 from "../../images/Image3.jpg";
import image4 from "../../images/Image4.jpg";
import "./Imagelist.css";
export default function StandardImageList() {
  return (
    <div className="grid grid-cols-2 gap-4 my-8">
      <img className="lg:max-w-[500px] rounded-lg aspect-video" src={image1} />
      <img className="lg:max-w-[500px] rounded-lg aspect-video" src={image2} />
      <img className="lg:max-w-[500px] rounded-lg aspect-video" src={image3} />
      <img className="lg:max-w-[500px] rounded-lg aspect-video" src={image4} />
    </div>
  );
}
