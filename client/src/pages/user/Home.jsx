import React, { useState, useEffect } from 'react';
import Header from '../../components/Header';
import PropertyCard from '../../components/PropertyCard';
import '../../styles/home.css';

// Import images
import apartmentImg from '../../assets/apartment.png';
import shopImg from '../../assets/shop.png';
import villaImg from '../../assets/villa.png';

const Home = () => {
    const [properties, setProperties] = useState([]);

    useEffect(() => {
        // Mock data with real images
        const mockProperties = [
            { id: 1, place: 'ፒያሳ፣ ኤሊሊ ሞል 3ኛ ፎቅ', price: '5000', serviceFee: '500', status: 'Verified', image: shopImg },
            { id: 2, place: 'ቦሌ፣ ፍሬንድሺፕ ህንፃ', price: '12000', serviceFee: '1200', status: 'Pending', image: apartmentImg },
            { id: 3, place: 'ሲኤምሲ፣ ዘመናዊ ቪላ', price: '25000', serviceFee: '2500', status: 'Verified', image: villaImg },
        ];
        setProperties(mockProperties);
    }, []);

    return (
        <div>
            <Header />

            <div className="hero-section">
                <div className="container hero-content">
                    <h1>የህልምዎን ንብረት <br /> <span style={{ color: '#666' }}>ያለ ምንም ድካም ያግኙ</span></h1>
                    <p>በአዲስ አበባ ውስጥ ቤት፣ ቢሮ ወይም መሬት ለመግዛት እና ለመከራየት ቀላሉ መንገድ። ያለ ደላላ፣ በቀጥታ ከባለቤቱ ጋር።</p>
                    <div className="hero-buttons">
                        <a href="#properties" className="btn-primary" style={{ padding: '15px 40px', fontSize: '18px' }}>ንብረቶችን ያስሱ</a>
                    </div>
                </div>
            </div>

            <div className="container" id="properties">
                <div className="section-header">
                    <h2>የቅርብ ጊዜ ንብረቶች</h2>
                    <p>ለእርስዎ የተመረጡ አዳዲስ ንብረቶች</p>
                </div>
                <div className="property-list">
                    {properties.map(p => (
                        <PropertyCard key={p.id} property={p} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Home;
