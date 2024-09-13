import logo from './../logo.svg';
import button from '../Button.jsx'
import ButtonUsage from '../Button.jsx'
import Hero from './../components/Header/Header.jsx';
import Navbar from '../../src/components/Navbar/Navbar.jsx'
import "./../components/Imagelist/Imagelist.css"
import "./../components/Organisations/Organizations.css"
import Organizations from './../components/Organisations/Organizations.jsx';
import Card from './../components/Card/Card.jsx';
import Comments from './../components/Comments/Comments.jsx';
import { Accordion } from '@mui/material';
import AccordionUsage from './../../src/components/Accordian/Accordian.jsx';
function LandingPage() {
  return (
    <div className="App">
     <Navbar/>
     <Hero/>
     <Organizations/>
     <Comments/>
     <h2 className='mt-6' id="faq">Frequently asked questions</h2>
     <AccordionUsage/>

    </div>
  );
}

export default LandingPage;
