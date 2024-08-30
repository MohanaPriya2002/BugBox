import * as React from 'react';
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import image1 from '../../images/Image1.jpg'
import image2 from '../../images/Image2.jpg'
import image3 from '../../images/Image3.jpg'
import image4 from '../../images/Image4.jpg'
import './Imagelist.css'
export default function StandardImageList() {
  return (
<div className='collage' >
  <div className='image-column'>
    <img src={image1} />
    <img src={image2} />
  </div>
  <div className='image-column'>
    <img src={image3}  />
    <img id="picture" src={image4}/>
  </div>
</div>
  );
}
