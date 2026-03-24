
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Temples.css';

const templesList = [
    { name: "Somnath", location: "Gujarat", img: "https://saishishirtours.in/wp-content/uploads/2022/12/Somnath-Jyotirlinga.webp" },
    { name: "Mallikarjuna", location: "Andhra Pradesh", img: "https://saishishirtours.in/wp-content/uploads/2022/12/Mallikarjuna-Jyotirlinga.webp" },
    { name: "Mahakaleshwar", location: "Madhya Pradesh", img: "https://saishishirtours.in/wp-content/uploads/2022/12/Mahakaleshwar-Jyotirlinga.webp" },
    { name: "Omkareshwar", location: "Madhya Pradesh", img: "https://saishishirtours.in/wp-content/uploads/2022/12/Omkareshwar-Jyotirlinga.webp" },
    { name: "Kedarnath", location: "Uttarakhand", img: "https://saishishirtours.in/wp-content/uploads/2022/12/Kedarnath-Jyotirlinga.webp" },
    { name: "Bhimashankar", location: "Maharashtra", img: "https://saishishirtours.in/wp-content/uploads/2022/12/Bhimashankar-Jyotirlinga.webp" },
    { name: "Kashi Vishwanath", location: "Uttar Pradesh", img: "https://www.ahospitalityclub.com/wp-content/uploads/2022/07/e1aa1956-5b74-11ec-91cd-14ffdfd43e4d_1639334942727-2-1024x576.jpg" },
    { name: "Trimbakeshwar", location: "Maharashtra", img: "https://dharohar.hargharpuja.com/wp-content/uploads/2024/09/trimbakeshwar-temple-nashik-scaled.jpg" },
    { name: "Vaidyanath", location: "Jharkhand", img: "https://holaciti.com/assets/Articles/1766544982_s3TuC0aZSf.webp" },
    { name: "Nageshwar", location: "Gujarat", img: "https://hblimg.mmtcdn.com/content/hubble/img/dwarka/mmt/activities/m_activities_dwarka_nageshwar_jyotirlinga_l_501_751.jpg" },
    { name: "Rameshwaram", location: "Tamil Nadu", img: "https://apnayatra.com/wp-content/uploads/2023/07/Rameshwaram-Jyotirlinga-Shivam-Temple0.jpg" },
    { name: "Grishneshwar", location: "Maharashtra", img: "https://tirupatitirumalainfo.com/wp-content/uploads/2018/11/grishneshwar-temple.jpeg" }
];

const Temples = () => {
    const navigate = useNavigate();

    const handleTempleClick = (temple) => {
        navigate('/temple-history', {
            state: {
                temple: {
                    ...temple,
                    image: temple.img 
                }
            }
        });
    };

    const handleMapClick = (e, temple) => {
        e.stopPropagation(); 
        const query = `${temple.name} Jyotirlinga ${temple.location}`;
        const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
        window.open(mapUrl, '_blank');
    };

    return (
        <div className="temples-container">
            <h1>12 Jyotirlingas</h1>
            <div className="temples-grid">
                {templesList.map((temple, index) => (
                    <div
                        className="temple-card"
                        key={index}
                        onClick={() => handleTempleClick(temple)}
                        style={{ cursor: 'pointer' }}
                    >
                        <img src={temple.img} alt={temple.name} />
                        <h3>{temple.name}</h3>
                        <p>{temple.location}</p>
                        <div className="card-buttons">
                            <button className="history-btn">View History</button>
                            <button
                                className="map-btn"
                                onClick={(e) => handleMapClick(e, temple)}
                            >
                                View Map
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Temples;

