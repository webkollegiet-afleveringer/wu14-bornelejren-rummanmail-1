import { useEffect, useState } from "react";
import Footer from "../components/footer";
import Header from "../components/header";
import Hero from "../components/hero";
import takkerImage from "../Fotos/takker.jpg";
import lastThanksImage from "../Fotos/lastthanks.jpg";
import "../scss/pages/thanks.scss";

const LOCAL_SPONSORS_KEY = 'localSponsors';

function ThanksPage() {
    const [sponsors, setSponsors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchSponsors() {
            try {
                setLoading(true);
                const baseUrl = import.meta.env.VITE_URL?.trim();

                if (!baseUrl) {
                    const localSponsors = JSON.parse(localStorage.getItem(LOCAL_SPONSORS_KEY) || '[]');
                    setSponsors(localSponsors.slice(0, 1));
                    setError(null);
                    return;
                }

                const response = await fetch(`${baseUrl}/api/sponsors`);
                
                if (!response.ok) {
                    throw new Error(`Server responded with status: ${response.status}`);
                }
                
                const data = await response.json();
                setSponsors(Array.isArray(data) ? data.slice(0, 1) : []);
                setError(null);
            } catch (err) {
                console.error("Error fetching sponsors:", err);
                const message = err instanceof Error ? err.message : "Der opstod en fejl under hentning af sponsorer. Prøv igen senere.";
                setError(message);
                setSponsors([]);
            } finally {
                setLoading(false);
            }
        }
        
        fetchSponsors();
    }, []);

    const firstSponsor = sponsors[0];

    return (
        <>
            <Header />
            <main>
                <Hero heading="BØRNELEJREN TAKKER" />

                <div className="thanks">
                    <div className="thanks__top">
                        <div className="thanks__content">
                            <p>Børnelejren på Langeland takker alle, der på den ene eller anden måde, har støttet foreningens arbejde med at sende dårligt stillede børn på et ophold på Søgård Hovedgård - det være sig ved naturaliesponsorater eller økonomisk støtte fra støttemedlemmer, virksomhedssponsorer og donationer fra fonde</p>
                        </div>
                        <img src={takkerImage} alt="Børnelejren takker" className="thanks__image" />
                    </div>
                    <div className="thanks__sponsors">
                        <h3>En særlig tak ❤️ til</h3>
                        {loading ? (
                            <p>Indlæser sponsorer...</p>
                        ) : error ? (
                            <p className="error-message">{error}</p>
                        ) : firstSponsor ? (
                            <div className="thanks__sponsors__content">
                                <div className="thanks__sponsors__container">
                                    <p className="name">{firstSponsor.name}</p>
                                    <p className="helpType">{firstSponsor.støttetype}</p>
                                    <p className="company">{firstSponsor.company}</p>
                                    <p className="phone">{firstSponsor.tlf}</p>
                                    <p className="amount">{firstSponsor.amount} kr.</p>
                                </div>
                                <img src={lastThanksImage} alt="Takker" className="thanks__sponsors__image" />
                            </div>
                        ) : (
                            <p>Ingen sponsorer at vise</p>
                        )}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}

export default ThanksPage;