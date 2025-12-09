import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import '../../styles/admin.css';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('users');

    // Mock Data for Graphs
    const visitorData = [
        { name: 'ሰኞ', visits: 4000 },
        { name: 'ማክሰኞ', visits: 3000 },
        { name: 'ረቡዕ', visits: 2000 },
        { name: 'ሐሙስ', visits: 2780 },
        { name: 'አርብ', visits: 1890 },
        { name: 'ቅዳሜ', visits: 2390 },
        { name: 'እሁድ', visits: 3490 },
    ];

    const transactionData = [
        { name: 'Jan', amount: 2400 },
        { name: 'Feb', amount: 1398 },
        { name: 'Mar', amount: 9800 },
        { name: 'Apr', amount: 3908 },
        { name: 'May', amount: 4800 },
        { name: 'Jun', amount: 3800 },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'users':
                return (
                    <div>
                        <h2>ተጠቃሚዎችን ያስተዳድሩ</h2>
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>ስም</th>
                                    <th>ስልክ</th>
                                    <th>ሁኔታ</th>
                                    <th>እርምጃዎች</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>አበበ ከበደ</td>
                                    <td><a href="tel:0911234567" style={{ color: '#007bff' }}>0911234567</a></td>
                                    <td><span className="badge pending">በመጠባበቅ ላይ</span></td>
                                    <td>
                                        <button className="action-btn approve-btn">አጽድቅ</button>
                                        <button className="action-btn reject-btn">አትቀበል</button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                );
            case 'properties':
                return (
                    <div>
                        <h2>ንብረቶችን ያስተዳድሩ</h2>
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>ቦታ</th>
                                    <th>ባለቤት</th>
                                    <th>ዋጋ</th>
                                    <th>ሁኔታ</th>
                                    <th>እርምጃዎች</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>ቦሌ፣ ፍሬንድሺፕ</td>
                                    <td>አበበ ከበደ</td>
                                    <td>12000</td>
                                    <td><span className="badge pending">በመጠባበቅ ላይ</span></td>
                                    <td>
                                        <button className="action-btn approve-btn">አጽድቅ</button>
                                        <button className="action-btn reject-btn">አትቀበል</button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                );
            case 'reports':
                return (
                    <div>
                        <h2>ሪፖርቶች እና ስታቲስቲክስ</h2>

                        <div style={{ display: 'flex', gap: '20px', marginBottom: '40px' }}>
                            <div className="stat-card">
                                <h3>ጠቅላላ ተጠቃሚዎች</h3>
                                <p>150</p>
                            </div>
                            <div className="stat-card">
                                <h3>ጠቅላላ ልጥፎች</h3>
                                <p>45</p>
                            </div>
                            <div className="stat-card">
                                <h3>ንቁ ዝርዝሮች</h3>
                                <p>32</p>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
                            <div className="chart-container">
                                <h3>የጎብኚዎች ብዛት (ሳምንታዊ)</h3>
                                <ResponsiveContainer width="100%" height={300}>
                                    <LineChart data={visitorData}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="name" />
                                        <YAxis />
                                        <Tooltip />
                                        <Legend />
                                        <Line type="monotone" dataKey="visits" stroke="#8884d8" activeDot={{ r: 8 }} />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>

                            <div className="chart-container">
                                <h3>የግብይት መጠን (ወርሃዊ)</h3>
                                <ResponsiveContainer width="100%" height={300}>
                                    <BarChart data={transactionData}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="name" />
                                        <YAxis />
                                        <Tooltip />
                                        <Legend />
                                        <Bar dataKey="amount" fill="#82ca9d" />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                );
            case 'settings':
                return (
                    <div>
                        <h2>ቅንብሮች</h2>
                        <div style={{ background: 'white', padding: '30px', borderRadius: '24px', boxShadow: 'var(--shadow-soft)' }}>
                            <label style={{ display: 'block', marginBottom: '10px' }}>የአገልግሎት ክፍያ መቶኛ</label>
                            <input type="number" defaultValue="10" style={{ padding: '12px', marginBottom: '20px', width: '100%', borderRadius: '50px', border: '1px solid #ddd' }} />

                            <label style={{ display: 'block', marginBottom: '10px' }}>የእውቂያ ቁጥር</label>
                            <input type="tel" defaultValue="0911000000" style={{ padding: '12px', marginBottom: '20px', width: '100%', borderRadius: '50px', border: '1px solid #ddd' }} />

                            <button className="btn-primary">ቅንብሮችን አስቀምጥ</button>
                        </div>
                    </div>
                );
            default:
                return <div>ትር ይምረጡ</div>;
        }
    };

    return (
        <div className="admin-dashboard">
            <div className="admin-sidebar">
                <h3>አድሚን ፓነል</h3>
                <ul>
                    <li onClick={() => setActiveTab('users')} className={activeTab === 'users' ? 'active' : ''}>ተጠቃሚዎች</li>
                    <li onClick={() => setActiveTab('properties')} className={activeTab === 'properties' ? 'active' : ''}>ንብረቶች</li>
                    <li onClick={() => setActiveTab('reports')} className={activeTab === 'reports' ? 'active' : ''}>ሪፖርቶች</li>
                    <li onClick={() => setActiveTab('settings')} className={activeTab === 'settings' ? 'active' : ''}>ቅንብሮች</li>
                </ul>
            </div>
            <div className="admin-content">
                {renderContent()}
            </div>
        </div>
    );
};

export default AdminDashboard;
