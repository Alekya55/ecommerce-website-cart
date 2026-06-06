import { Link } from "react-router-dom";

import "../App.css"
export default function Layout(){

    return(
        <>
        <nav className="mini-nav">
            <div className="min-layout">
                <Link to="/home">Home</Link>
                <Link to="/sales">Sales</Link>
                <Link to="/customerservices">Customer Service</Link>
                
            </div>
          
           

        </nav>
        </>
    )
}
