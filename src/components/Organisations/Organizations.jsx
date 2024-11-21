import React from "react";
import image1 from "./../../images/Laverton_college.jpeg";
import image2 from "./../../images/Lawrence_school.webp";
import image3 from "./../../images/st_mary.webp";
import image4 from "./../../images/tech_school.svg";
const Organizations = () => {
  return (
    <div>
      <div className="text-heading pb-10">Partner Organizations</div>
      <div class="gallery-container py-4">
        <div class="thumbnails"></div>
        <div class="slides">
          <div>
            <img src={image1} />
          </div>
          <div>
            <img src={image2} />
          </div>
          <div>
            <img src={image3} />
          </div>
          <div>
            <img src={image4} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Organizations;
