import { Link } from "react-router-dom";
import PrimaryMenu from "./burgerMenu/primaryMenu";
import Navigation from "./nav";
import "../scss/components/header.scss";
import logo from "../Logo/Logo_white.svg";


function Header() {
    return (  
        <>
            <header className="header">
                <h1>BØRNELEJREN PÅ LANGELAND</h1>
                <Link to="/"><img src={logo} alt="Børnelejren logo" /></Link>
                <Navigation />
                <PrimaryMenu />
            </header>
        </>
    );
}

export default Header;