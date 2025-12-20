"use client";

import Image from 'next/image';
import Link from 'next/link';

const AIHeroSection = () => {
    return (
        <div className="ai-hero-section default-padding bg-gradient" style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            position: 'relative',
            overflow: 'hidden'
        }}>
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6">
                        <div className="ai-hero-content text-light">
                            <span className="badge bg-light text-dark mb-3 px-3 py-2">
                                <i className="fas fa-brain me-2"></i>
                                Artificial Intelligence Solutions
                            </span>
                            <h1 className="display-3 fw-bold mb-4" style={{ fontSize: '3.5rem' }}>
                                Transform Your Business with AI
                            </h1>
                            <p className="lead mb-4" style={{ fontSize: '1.25rem', opacity: 0.95 }}>
                                We develop and implement cutting-edge artificial intelligence solutions that drive innovation, automate processes, and unlock new opportunities for your business.
                            </p>
                            <div className="d-flex gap-3 flex-wrap">
                                <Link href="#capabilities" className="btn btn-light btn-lg px-4 py-3">
                                    <i className="fas fa-rocket me-2"></i>
                                    Explore Capabilities
                                </Link>
                                <Link href="/contact-us" className="btn btn-outline-light btn-lg px-4 py-3">
                                    <i className="fas fa-comments me-2"></i>
                                    Get Started
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="ai-hero-image position-relative" style={{
                            animation: 'float 6s ease-in-out infinite'
                        }}>
                            <Image
                                src="/assets/img/ai-services/hero.png"
                                alt="AI Neural Network"
                                width={600}
                                height={600}
                                className="img-fluid"
                                style={{ filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.3))' }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Animated background elements */}
            <div className="ai-particles" style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                opacity: 0.1,
                pointerEvents: 'none'
            }}>
                <div style={{
                    position: 'absolute',
                    width: '300px',
                    height: '300px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)',
                    top: '10%',
                    right: '10%',
                    animation: 'pulse 4s ease-in-out infinite'
                }}></div>
                <div style={{
                    position: 'absolute',
                    width: '200px',
                    height: '200px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%)',
                    bottom: '20%',
                    left: '5%',
                    animation: 'pulse 6s ease-in-out infinite'
                }}></div>
            </div>

            <style jsx>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-20px); }
                }
                @keyframes pulse {
                    0%, 100% { transform: scale(1); opacity: 0.1; }
                    50% { transform: scale(1.1); opacity: 0.2; }
                }
            `}</style>
        </div>
    );
};

export default AIHeroSection;
