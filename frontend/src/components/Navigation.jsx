import { Button } from "react-bootstrap"
import { Link } from "react-router-dom";

const Navigation = () => {
    return(
        <div className="bg-light shadow-lg d-flex flex-row jusstify-content-evenly align-item-center py-4 px-2">
            <h2 className="fw-bolder"> Kolhapur Tourist Places 🌼</h2>
            <Button variant="outline-success m-2"><Link style={{textDecoration:'none',color:'black',fontFmaily:'cursive'}} to={'/'} >View List 🌷</Link></Button>
            <Button variant="outline-info m-2"><Link state={{textDecoration:'none',color:'black',fontFmaily:'cursive'}} to={'/create'} > Create List 🎀</Link></Button>
        </div>
    )
}

export default Navigation;