import logo from './logo.svg';
import './App.css';
import button from './Button.jsx';
import ButtonUsage from './Button.jsx';
import Hero from './components/Header/Header.jsx';
import Navbar from './components/Navbar/Navbar.jsx'
import "./.././src/components/Imagelist/Imagelist.css"
import "./.././src/components/Organisations/Organizations.css"
import Organizations from './components/Organisations/Organizations.jsx';
function App() {
  return (
    <div className="App">
     <Navbar/>
     <Hero/>
     <Organizations/>
    </div>
  );
}

export default App;
