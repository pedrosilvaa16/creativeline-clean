"use client";

import Link from 'next/link';

const AICTA = () => {
    return (
        <div className="ai-cta-area default-padding" style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            position: 'relative',
            overflow: 'hidden'
        }}>
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-8">
                        <div className="cta-content text-light">
                            <h2 className="display-4 fw-bold mb-3">
                                Ready to Transform Your Business with AI?
                            </h2>
                            <p className="lead mb-0" style={{ opacity: 0.95 }}>
                                Let's discuss how our AI solutions can drive innovation and growth for your organization.
                            </p>
                        </div>
                    </div>
                    <div className="col-lg-4 text-lg-end mt-4 mt-lg-0">
                        <Link href="/contact-us" className="btn btn-light btn-lg px-5 py-3">
                            <i className="fas fa-paper-plane me-2"></i>
                            Get in Touch
                        </Link>
                    </div>
                </div>
            </div>

            {/* Animated background */}
            <div style={{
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
                    width: '400px',
                    height: '400px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)',
                    top: '-100px',
                    right: '-100px',
                    animation: 'pulse 8s ease-in-out infinite'
                }}></div>
            </div>

            <style jsx>{`
                @keyframes pulse {
                    0%, 100% { transform: scale(1); opacity: 0.1; }
                    50% { transform: scale(1.2); opacity: 0.2; }
                }
            `}</style>
        </div>
    );
};

export default AICTA;
