import "../scss/components/hero.scss";
import heroImage from "../Fotos/home2.jpg";

function Hero({heading = "Text"}) {
    return (  
        <>
        <section className="hero">
            <div className="hero__imageContainer">
                <img src={heroImage} alt="" />
            </div>
            <h2>{heading}</h2>
        </section>
        </>
    );
}

export default Hero;