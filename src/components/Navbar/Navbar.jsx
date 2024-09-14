import { Outlet,Link } from "react-router-dom"
import "./Navbar.css"
function Navigation()
{
 return(<div className="Navbar">
 
   <Link to= '/'>
   <p className="link">Home</p>
   </Link>
   <Link to= '/about' className="link" >
   <p>About</p>
   </Link>
   <Link to= '/contact' className="link" >
   <p>Contact</p>
   </Link>
   <Link to= '/login' className="link" >
   <p>Login</p>
   </Link>
   {/* Used to specify where in the document will index element be represented */}
   <Outlet />
 
 </div>)

}
export default Navigation