import React, { useState, useEffect } from 'react';
import { MONTHS } from '../constants/calendarData';

// 1. DYNAMIC THEMES: Each month gets a unique color palette
export const THEMES = {
    0: { img: 'https://images.unsplash.com/photo-1453306458620-5bbef13a5bca?auto=format&w=1200&q=60', color: '#2c3e50' }, // Jan - Winter
    1: { img: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&w=1200&q=60', color: '#e91e63' }, // Feb - Love
    2: { img: 'https://images.unsplash.com/photo-1522748906645-95d8adfd52c7?auto=format&w=1200&q=60', color: '#27ae60' }, // Mar - Spring
    3: { img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&w=1200&q=60', color: '#1a7a9a' }, // Apr - Mountains
    4: { img: 'https://images.unsplash.com/photo-1467043153537-a4fba2cd39ef?auto=format&w=1200&q=60', color: '#f39c12' }, // May - Bloom
    5: { img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&w=1200&q=60', color: '#00bcd4' }, // Jun - Summer
    6: { img: 'https://images.unsplash.com/photo-1533130061792-64b345e4a833?auto=format&w=1200&q=60', color: '#ff5722' }, // Jul - Heat
    7: { img: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&w=1200&q=60', color: '#607d8b' }, // Aug - Starry
    8: { img: 'https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?auto=format&w=1200&q=60', color: '#8d6e63' }, // Sep - Autumn
    9: { img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&w=1200&q=60', color: '#d35400' }, // Oct - Fall
    10: { img: 'https://images.unsplash.com/photo-1477601263568-184e1c6344d1?auto=format&w=1200&q=60', color: '#7f8c8d' }, // Nov - Fog
    11: { img: 'https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?auto=format&w=1200&q=60', color: '#34495e' }, // Dec - Snow
};

const CalendarHero = ({ year, month, onPrev, onNext }) => {
    const [activeImg, setActiveImg] = useState(THEMES[month]?.img);
    const [isChanging, setIsChanging] = useState(false);

    // 2. SWAP LOGIC: Keep the old image until the new one is ready
    useEffect(() => {
        setIsChanging(true);
        const nextImg = THEMES[month]?.img || THEMES[3].img;

        const img = new Image();
        img.src = nextImg;
        img.onload = () => {
            setActiveImg(nextImg);
            setIsChanging(false);
        };
    }, [month]);

    return (
        <div
            className={`cal-hero ${isChanging ? 'img-loading' : ''}`}
            style={{
                backgroundImage: `url(${activeImg})`,
                '--current-accent': THEMES[month]?.color || '#1a7a9a' // Pass color to CSS
            }}
        >
            {/* 3. CREATIVE ELEMENT: The Swaying Climber */}
            {/*<div className="hero-climber">🧗‍♂️</div>*/}

            <div className="hero-content">
                <div className="hero-text-block">
                    <div className="hero-year">{year}</div>
                    <div className="hero-month">{MONTHS[month]}</div>
                </div>

                <div className="hero-nav">
                    <button onClick={onPrev} className="nav-btn" aria-label="Previous Month">←</button>
                    <button onClick={onNext} className="nav-btn" aria-label="Next Month">→</button>
                </div>
            </div>
        </div>
    );
};

export default CalendarHero;