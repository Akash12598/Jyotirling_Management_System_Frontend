import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './TempleHistory.css';

const templeHistoryData = {
    "Somnath":
        "The The Somnath temple located in Prabhas Patan near Veraval in Saurashtra on the western coast of Gujarat, is believed to be the first among the twelve Jyotirlinga shrines of Shiva. It is an important pilgrimage and tourist spot of Gujarat. Destroyed and reconstructed several times in the past, the present temple was reconstructed in Chaulukya style of Hindu temple architecture and completed in May 1951. The construction was envisioned by Vallabhbhai Patel and was completed under K.M. Munshi, the then head of the temple trust.",
    "Mallikarjuna": "Mallikarjuna Jyotirlinga is located at Srisailam in Andhra Pradesh. It is a significant holy place for the Saivism sect of Hinduism. The presiding deity of this temple is Lord Mallikarjuna Swamy is one of the twelve Jyotirlingas and Goddess Bhramaramba Devi is one of the eighteen Mahishasura Mardini. This is the only temple in India which is revered as both a Jyotirlinga and a Shakti Peetha.",
    "Mahakaleshwar": "Mahakaleshwar Jyotirlinga is a Hindu temple dedicated to Shiva and is one of the twelve Jyotirlingas, shrines which are said to be the most sacred abodes of Shiva. It is located in the ancient city of Ujjain in the state of Madhya Pradesh, India. The temple is situated on the side of the holy river Shipra. The presiding deity, Shiva in the lingam form is believed to be Swayambhu, deriving currents of power (Shakti) from within itself as against the other images and lingams that are ritually established and invested with mantra-shakti.",
    "Omkareshwar": "Omkareshwar is a Hindu temple dedicated to God Shiva. It is one of the 12 revered Jyotirlinga shrines of Shiva. It is on an island called Mandhata or Shivapuri in the Narmada river; the shape of the island is said to be like the Hindu symbol 'Om'. There are two temples here, one to Omkareshwar (whose name means 'Lord of Omkaara' or the Lord of the Om Sound) and one to Mamleshwar (Amaleshwar) (whose name means 'Immortal Lord' or 'lord of the Immortals or Devas').",
    "Kedarnath": "Kedarnath Temple is a Hindu temple dedicated to the Hindu God Shiva. The temple is located on the Garhwal Himalayan range near the Mandakini river, in the state of Uttarakhand, India. Due to extreme weather conditions, the temple is open to the general public only between the months of April (Akshaya Tritiya) and November (Kartik Purnima, the autumn full moon). During the winters, the vigraha (deity) from Kedarnath temple is carried down to Ukhimath and where the deity is worshiped for the next six months.",
    "Bhimashankar": "Bhimashankar Temple is a Jyotirlinga shrine located 50 km northwest of Khed (alias Rajgurunagar), near Pune, in India. It is located 127 km from Shivajinagar (in Pune) in the Ghat region of the Sahyadri Hills. Bhimashankar is also the source of the river Bhima, which flows southeast and merges with the Krishna river near Raichur. The other Jyotirlinga shrines in Maharashtra are Trimbakeshwar and Grishneshwar.",
    "Kashi Vishwanath": "Kashi Vishwanath Temple is one of the most famous Hindu temples dedicated to Lord Shiva. It is located in Vishwanath Gali of Varanasi, Uttar Pradesh, India. The temple stands on the western bank of the holy river Ganga, and is one of the twelve Jyotirlingas, the holiest of Shiva temples. The main deity is known by the name Vishwanatha or Vishweshwara meaning Ruler of the Universe. Varanasi city is also called Kashi, and hence the temple is popularly called Kashi Vishwanath Temple.",
    "Trimbakeshwar": "Trimbakeshwar Shiva Temple is an ancient Hindu temple in the town of Trimbak, in the Trimbakeshwar tehsil in the Nashik District of Maharashtra, India, 28 km from the city of Nashik and 40 km from Nashik road. It is dedicated to the god Shiva and is one of the twelve Jyotirlingas, where the Hindu genealogy registers at Trimbakeshwar, Maharashtra are kept. The origin of the sacred Godavari river is near Trimbak.",
    "Vaidyanath": "Vaidyanath Jyotirlinga temple, also known as Baba Baidyanath dham and Baidyanath dham is one of the twelve Jyotirlingas, the most sacred abodes of Shiva. It is located in Deoghar in the Santhal Parganas division of the state of Jharkhand, India. It is a temple complex consisting of the main temple of Baba Baidyanath, where the Jyotirlinga is installed, and 21 other temples.",
    "Nageshwar": "Nageshwar Jyotirlinga is one of the twelve Jyotirlingas, which are notable temples associated with the worship of Shiva in India. It is located near Dwarka, Gujarat. The Nageshwar Jyotirlinga is believed to be the first of the 12 Jyotirlingas. Nageshwar was believed to be known as 'Darukavana', which is an ancient name of a forest in India.",
    "Rameshwaram": "Ramanathaswamy Temple is a Hindu temple dedicated to the god Shiva located on Rameswaram island in the state of Tamil Nadu, India. It is also one of the twelve Jyotirlinga temples. It is one of the 275 Paadal Petra Sthalams, where the three of the most revered Nayanars (Saivite saints), Appar, Sundarar and Tirugnana Sambandar, have glorified the temple with their songs. The temple was expanded during the 12th century by Pandya Dynasty, and its principal shrines sanctum were renovated by Jeyrceelani I and his successor in the 14th an 15th century.",
    "Grishneshwar": "Grishneshwar Jyotirlinga Temple, sometimes referred to as the Ghrneshwar or Ghushmeshwar Temple, is one of the shrines dedicated to Lord Shiva in the Shiva Purana. The word Ghrneshwar means 'lord of compassion'. The temple is an important pilgrimage site in the Shaiva tradition of Hinduism, which considers it as the last or twelfth Jyotirlinga (linga of light). The pilgrimage site is located in Ellora (also called Verul), less than a kilometer from Ellora Caves – a UNESCO World Heritage site."
};

const TempleHistory = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const temple = state?.temple;

    
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    if (!temple) {
        return (
            <div className="error-container">
                <h2>No Temple Selected</h2>
                <p>Please go back to the dashboard and select a temple.</p>
                <button onClick={() => navigate('/dashpage')}>Go Home</button>
            </div>
        );
    }

    const historyText = templeHistoryData[temple.name] || "History for this temple is currently being updated. Please check back later.";

    return (
        <div className="history-page">
            <header className="history-header">
                <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
                <h1>{temple.name} History</h1>
            </header>

            <div className="history-content">
                <div className="history-hero">
                    <img src={temple.image} alt={temple.name} className="history-hero-image" />
                    <div className="history-hero-overlay">
                        <h2>{temple.name} Dham</h2>
                    </div>
                </div>

                <div className="history-text-container">
                    <h3>Legend & History</h3>
                    <p>{historyText}</p>
                    <p>
                        Devotees visit {temple.name} to seek blessings and experience spiritual tranquility.
                        The architecture and the divine atmosphere make it a must-visit destination for pilgrims.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default TempleHistory;

