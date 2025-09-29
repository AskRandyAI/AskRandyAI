import React, { useMemo } from 'react';
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base';
import {
    PhantomWalletAdapter,
    SolflareWalletAdapter,
} from '@solana/wallet-adapter-wallets';
import {
    WalletModalProvider,
    WalletMultiButton
} from '@solana/wallet-adapter-react-ui';
import { clusterApiUrl } from '@solana/web3.js';
import './App.css';

require('@solana/wallet-adapter-react-ui/styles.css');

const App: React.FC = () => {
    const network = WalletAdapterNetwork.Devnet;
    const endpoint = useMemo(() => clusterApiUrl(network), [network]);

    const wallets = useMemo(
        () => [
            new PhantomWalletAdapter(),
            new SolflareWalletAdapter(),
        ],
        []
    );

    return (
        <ConnectionProvider endpoint={endpoint}>
            <WalletProvider wallets={wallets} autoConnect>
                <WalletModalProvider>
                    <div className="App">
                        {/* Top Banner */}
                        <div className="top-banner">
                            🦝 Randy.AI is coming to the App Store and Google Play! Sign up below to be a tester! 🦝
                        </div>

                        {/* Navigation Header */}
                        <header className="app-header">
                            <nav className="navbar">
                                <div className="nav-brand">
                                    <h1>RANDY AI</h1>
                                </div>
                                <div className="nav-menu">
                                    <a href="#how-randy-works">HOW RANDY WORKS</a>
                                    <a href="#randy">RANDY</a>
                                    <a href="#randycoin">RANDYCOIN</a>
                                    <a href="#app">APP DOWNLOAD</a>
                                    <WalletMultiButton />
                                </div>
                            </nav>
                        </header>

                        <main>
                            {/* Hero Section */}
                            <section id="home" className="hero">
                                <div className="hero-content">
                                    <h1 className="hero-title">
                                        <span className="mint-text">Your Web3 Companion</span>
                                        <span className="orange-text">Randy.AI</span>
                                    </h1>
                                    <p className="hero-subtitle">
                                        Helping Crypto Enthusiasts and Web3 Explorers
                                        <br />
                                        One Question at a Time
                                    </p>
                                </div>
                                <div className="hero-badge">
                                    <div className="circular-badge">
                                        <p>Chat Smart.</p>
                                        <p>Trade with</p>
                                        <p>Randy.</p>
                                    </div>
                                </div>
                            </section>

                            {/* How Randy Works Section */}
                            <section id="how-randy-works" className="section dark-section">
                                <h2>HOW RANDY WORKS</h2>
                                <div className="features-grid">
                                    <div className="feature-box">
                                        <div className="feature-icon">💬</div>
                                        <h3>Ask Randy Anything</h3>
                                        <p>Get instant answers about crypto, DeFi, NFTs, and blockchain technology from Randy's advanced AI.</p>
                                    </div>
                                    <div className="feature-box">
                                        <div className="feature-icon">⚡</div>
                                        <h3>Lightning Fast Responses</h3>
                                        <p>Powered by Solana's high-speed blockchain, Randy responds instantly to your questions.</p>
                                    </div>
                                    <div className="feature-box">
                                        <div className="feature-icon">🎯</div>
                                        <h3>Personalized Insights</h3>
                                        <p>Connect your wallet and Randy provides customized advice based on your portfolio.</p>
                                    </div>
                                </div>
                            </section>

                            {/* Randy Section */}
                            <section id="randy" className="section light-section">
                                <h2>MEET RANDY</h2>
                                <div className="randy-intro-grid">
                                    <div className="randy-image">
                                        <div className="raccoon-placeholder">🦝</div>
                                        <p className="image-note">Add your Randy raccoon photo here!</p>
                                    </div>
                                    <div className="randy-description">
                                        <h3>Your AI-Powered Crypto Companion</h3>
                                        <p>
                                            Randy is an advanced AI assistant trained specifically for the Web3 ecosystem. 
                                            Currently available on Chatbase, Randy helps users navigate the complex world 
                                            of cryptocurrency with ease and confidence.
                                        </p>
                                        <p>
                                            With deep knowledge of Solana, DeFi protocols, NFT markets, and trading strategies, 
                                            Randy is here to answer your questions 24/7.
                                        </p>
                                        <button className="cta-button">Chat with Randy on Chatbase</button>
                                    </div>
                                </div>
                            </section>

                            {/* RandyCoin Section */}
                            <section id="randycoin" className="section dark-section">
                                <h2>🪙 RANDYCOIN (RANDY)</h2>
                                <p className="section-subtitle">The official token of the Randy AI ecosystem</p>
                                
                                <div className="coin-stats-grid">
                                    <div className="stat-box">
                                        <h3>$0.0245</h3>
                                        <p>Current Price</p>
                                        <span className="change-positive">+12.5%</span>
                                    </div>
                                    <div className="stat-box">
                                        <h3>1,000,000,000</h3>
                                        <p>Total Supply</p>
                                    </div>
                                    <div className="stat-box">
                                        <h3>$1.25M</h3>
                                        <p>Market Cap</p>
                                        <span className="change-positive">+8.3%</span>
                                    </div>
                                </div>

                                <div className="token-utilities">
                                    <h3>Token Utilities</h3>
                                    <div className="utilities-grid">
                                        <div className="utility-item">
                                            <span>⭐</span>
                                            <p>Access premium AI features</p>
                                        </div>
                                        <div className="utility-item">
                                            <span>💝</span>
                                            <p>Tip Randy for helpful answers</p>
                                        </div>
                                        <div className="utility-item">
                                            <span>🗳️</span>
                                            <p>Vote on platform governance</p>
                                        </div>
                                        <div className="utility-item">
                                            <span>🎁</span>
                                            <p>Earn rewards for engagement</p>
                                        </div>
                                    </div>
                                </div>

                                <button className="cta-button">Buy RandyCoin</button>
                            </section>

                            {/* App Download Section */}
                            <section id="app" className="section light-section">
                                <h2>📱 DOWNLOAD RANDY.AI APP</h2>
                                <p className="section-subtitle">Coming soon to iOS and Android!</p>
                                
                                <div className="app-features">
                                    <div className="app-feature">
                                        <span className="check-icon">✓</span>
                                        <p>24/7 AI assistance on the go</p>
                                    </div>
                                    <div className="app-feature">
                                        <span className="check-icon">✓</span>
                                        <p>Integrated wallet management</p>
                                    </div>
                                    <div className="app-feature">
                                        <span className="check-icon">✓</span>
                                        <p>Real-time portfolio tracking</p>
                                    </div>
                                    <div className="app-feature">
                                        <span className="check-icon">✓</span>
                                        <p>Push notifications for market alerts</p>
                                    </div>
                                </div>

                                <div className="signup-form">
                                    <input 
                                        type="email" 
                                        placeholder="Enter your email to get notified" 
                                        className="email-input" 
                                    />
                                    <button className="notify-button">Notify Me at Launch</button>
                                </div>

                                <div className="platform-badges">
                                    <div className="badge">📱 iOS App Store</div>
                                    <div className="badge">🤖 Google Play</div>
                                </div>
                            </section>
                        </main>

                        <footer>
                            <div className="footer-content">
                                <div className="footer-section">
                                    <h4>RANDY AI</h4>
                                    <p>Your intelligent Web3 companion</p>
                                </div>
                                <div className="footer-section">
                                    <h4>CONNECT</h4>
                                    <div className="social-links">
                                        <a href="#">Twitter</a>
                                        <a href="#">Discord</a>
                                        <a href="#">Telegram</a>
                                    </div>
                                </div>
                                <div className="footer-section">
                                    <h4>RESOURCES</h4>
                                    <a href="#">Whitepaper</a>
                                    <a href="#">Chatbase</a>
                                    <a href="#">Documentation</a>
                                </div>
                            </div>
                            <div className="footer-bottom">
                                <p>© 2024 Randy AI • Built on Solana</p>
                            </div>
                        </footer>
                    </div>
                </WalletModalProvider>
            </WalletProvider>
        </ConnectionProvider>
    );
};

export default App;