import React from 'react';
import { useParams } from 'react-router-dom';
import '../../styles/property.css';
import shopImg from '../../assets/shop.png'; // Mock image

const PropertyDetail = () => {
    const { id } = useParams();

    // Mock data fetch based on ID
    const property = {
        id: id,
        place: 'ፒያሳ፣ ኤሊሊ ሞል 3ኛ ፎቅ',
        price: '5000',
        serviceFee: '500',
        description: 'ለኪራይ የሚሆን ውብ የሱቅ ቦታ። ከፍተኛ የሰው እንቅስቃሴ ያለበት አካባቢ።',
        ownerName: 'አበበ ከበደ',
        ownerPhone: '0911234567',
        images: [shopImg]
    };

    return (
        <div className="property-detail-container">
            <img src={property.images[0]} alt={property.place} className="detail-image" />

            <div className="detail-info">
                <h2>{property.place}</h2>
                <h3 className="property-price">{property.price} ብር</h3>
                <p><strong>አገልግሎት ክፍያ:</strong> {property.serviceFee} ብር</p>
                <p>{property.description}</p>
            </div>

            <div className="owner-section">
                <h3>የባለቤት መረጃ</h3>
                <p><strong>ስም:</strong> {property.ownerName}</p>
                <p><strong>ስልክ:</strong> {property.ownerPhone}</p>
                <a href={`tel:${property.ownerPhone}`} className="call-owner-btn">አሁን ለባለቤቱ ይደውሉ</a>
            </div>
        </div>
    );
};

export default PropertyDetail;
