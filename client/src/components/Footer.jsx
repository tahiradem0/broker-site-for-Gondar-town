import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/global.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-section">
                    <h3>BrokerSite</h3>
                    <p>የእርስዎ ታማኝ የንብረት አጋር። ቤት፣ ቢሮ ወይም መሬት በቀላሉ ይሽጡ ወይም ይከራዩ።</p>
                </div>

                <div className="footer-section">
                    <h4>ፈጣን አገናኞች</h4>
                    <ul>
                        <li><Link to="/">መነሻ</Link></li>
                        <li><Link to="/post-property">ንብረት ይለጥፉ</Link></li>
                        <li><Link to="/login">ይግቡ</Link></li>
                        <li><Link to="/signup">ይመዝገቡ</Link></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h4>ያግኙን</h4>
                    <p>ስልክ: <a href="tel:+251911234567">0911 23 45 67</a></p>
                    <p>ኢሜይል: info@brokersite.com</p>
                    <p>አድራሻ: ቦሌ፣ አዲስ አበባ</p>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2024 BrokerSite. መብቱ በህግ የተጠበቀ ነው።</p>
            </div>
        </footer>
    );
};

export default Footer;
