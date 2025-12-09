import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/Header';
import '../../styles/post-property.css';

const PostProperty = () => {
    const [formData, setFormData] = useState({
        ownerName: 'የአሁኑ ተጠቃሚ ስም', // Should be auto-filled
        phone: '0911234567', // Should be auto-filled
        place: '',
        price: '',
        serviceFee: '',
        description: '',
        images: null
    });
    const [previewImages, setPreviewImages] = useState([]);
    const navigate = useNavigate();

    const handleChange = (e) => {
        if (e.target.name === 'images') {
            const files = Array.from(e.target.files);
            setFormData({ ...formData, images: files });

            // Create preview URLs
            const newPreviews = files.map(file => URL.createObjectURL(file));
            setPreviewImages(newPreviews);
        } else {
            setFormData({ ...formData, [e.target.name]: e.target.value });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Property Data:', formData);
        alert('ንብረት ተለጥፏል! ሁኔታ፡ በመጠባበቅ ላይ። በቅርቡ እንደውልልዎታለን።');
        navigate('/');
    };

    return (
        <div>
            <Header />
            <div className="post-property-container">
                <div className="post-property-header">
                    <h2>ንብረት ይለጥፉ</h2>
                    <p>የንብረትዎን ዝርዝር መረጃ እዚህ ያስገቡ</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-section">
                        <h3>የባለቤት መረጃ</h3>
                        <div className="form-row">
                            <div className="form-group">
                                <label>ሙሉ ስም</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    name="ownerName"
                                    value={formData.ownerName}
                                    readOnly
                                    style={{ background: '#f0f0f0', cursor: 'not-allowed' }}
                                />
                            </div>
                            <div className="form-group">
                                <label>ስልክ ቁጥር</label>
                                <input
                                    type="tel"
                                    className="form-input"
                                    name="phone"
                                    value={formData.phone}
                                    readOnly
                                    style={{ background: '#f0f0f0', cursor: 'not-allowed' }}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="form-section">
                        <h3>የንብረት ዝርዝር</h3>
                        <div className="form-group">
                            <label>ቦታ / አድራሻ</label>
                            <input
                                type="text"
                                className="form-input"
                                name="place"
                                placeholder="ምሳሌ፡ ፒያሳ፣ ኤሊሊ ሞል 3ኛ ፎቅ"
                                value={formData.place}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>ዋጋ (በወር/በሽያጭ)</label>
                                <input
                                    type="number"
                                    className="form-input"
                                    name="price"
                                    placeholder="ምሳሌ፡ 5000"
                                    value={formData.price}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>የአገልግሎት ክፍያ (ኮሚሽን)</label>
                                <input
                                    type="number"
                                    className="form-input"
                                    name="serviceFee"
                                    placeholder="ምሳሌ፡ 500"
                                    value={formData.serviceFee}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>ተጨማሪ መግለጫ</label>
                            <textarea
                                className="form-textarea"
                                name="description"
                                placeholder="ስለ ንብረቱ ተጨማሪ መረጃ ይፃፉ..."
                                value={formData.description}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="form-section">
                        <h3>ፎቶዎች</h3>
                        <div className="file-upload-area">
                            <input
                                type="file"
                                name="images"
                                className="file-input"
                                multiple
                                accept="image/*"
                                onChange={handleChange}
                            />
                            <span className="file-upload-icon">📸</span>
                            <p className="file-upload-text">ፎቶዎችን ለመምረጥ እዚህ ይጫኑ</p>
                            <p className="file-upload-subtext">ወይም ፎቶዎችን ወደዚህ ይጎትቱ</p>
                        </div>

                        {previewImages.length > 0 && (
                            <div style={{ display: 'flex', gap: '10px', marginTop: '20px', overflowX: 'auto', paddingBottom: '10px' }}>
                                {previewImages.map((src, index) => (
                                    <img
                                        key={index}
                                        src={src}
                                        alt={`Preview ${index}`}
                                        style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '10px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}
                                    />
                                ))}
                            </div>
                        )}
                    </div>

                    <button type="submit" className="submit-btn">ንብረቱን ይለጥፉ</button>
                </form>
            </div>
        </div>
    );
};

export default PostProperty;
