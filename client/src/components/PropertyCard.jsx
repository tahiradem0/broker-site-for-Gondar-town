import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/home.css';

const PropertyCard = ({ property }) => {
    return (
        <div className="property-card">
            <div className="property-image-container">
                <img
                    src={property.image || 'https://via.placeholder.com/300x200?text=No+Image'}
                    alt={property.place}
                    className="property-thumbnail"
                />
                <div className={`status-badge ${property.status === 'Verified' ? 'verified' : 'pending'}`}>
                    {property.status === 'Verified' ? 'ተረጋግጧል' : 'በመጠባበቅ ላይ'}
                </div>
            </div>

            <div className="property-info">
                <h3>{property.place}</h3>
                <div className="property-price">{property.price} ብር</div>
                <div className="service-fee">አገልግሎት ክፍያ: {property.serviceFee} ብር</div>

                <Link to={`/property/${property.id}`} className="view-details-btn">
                    ዝርዝር ይመልከቱ
                </Link>
            </div>
        </div>
    );
};

export default PropertyCard;
