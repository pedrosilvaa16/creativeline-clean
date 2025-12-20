"use client";

import Image from 'next/image';

interface Capability {
    icon: string;
    title: string;
    description: string;
    image: string;
}

const capabilities: Capability[] = [
    {
        icon: "fas fa-brain",
        title: "Machine Learning",
        description: "Build intelligent systems that learn from data and improve over time. From predictive models to recommendation engines.",
        image: "/assets/img/ai-services/brain.png"
    },
    {
        icon: "fas fa-comments",
        title: "Natural Language Processing",
        description: "Enable machines to understand, interpret, and generate human language for chatbots, sentiment analysis, and more.",
        image: "/assets/img/ai-services/analytics.png"
    },
    {
        icon: "fas fa-eye",
        title: "Computer Vision",
        description: "Extract insights from images and videos with object detection, facial recognition, and visual quality control.",
        image: "/assets/img/ai-services/automation.png"
    },
    {
        icon: "fas fa-chart-line",
        title: "Predictive Analytics",
        description: "Forecast trends, identify patterns, and make data-driven decisions with advanced statistical models and AI.",
        image: "/assets/img/ai-services/analytics.png"
    },
    {
        icon: "fas fa-robot",
        title: "Intelligent Automation",
        description: "Automate complex workflows and business processes with AI-powered RPA and decision-making systems.",
        image: "/assets/img/ai-services/automation.png"
    },
    {
        icon: "fas fa-network-wired",
        title: "AI Integration",
        description: "Seamlessly integrate AI capabilities into your existing systems and workflows with custom APIs and solutions.",
        image: "/assets/img/ai-services/integration.png"
    }
];

const AICapabilities = () => {
    return (
        <div id="capabilities" className="ai-capabilities-area default-padding bg-gray">
            <div className="container">
                <div className="row">
                    <div className="col-lg-8 offset-lg-2">
                        <div className="site-heading text-center mb-5">
                            <h4 className="sub-title">Our Expertise</h4>
                            <h2 className="title">AI Capabilities</h2>
                            <p className="lead">
                                Comprehensive artificial intelligence solutions tailored to your business needs
                            </p>
                        </div>
                    </div>
                </div>

                <div className="row g-4">
                    {capabilities.map((capability, index) => (
                        <div key={index} className="col-lg-4 col-md-6">
                            <div className="ai-capability-card h-100 p-4 bg-white rounded-3 shadow-sm" style={{
                                transition: 'all 0.3s ease',
                                cursor: 'pointer',
                                border: '2px solid transparent'
                            }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-10px)';
                                    e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.1)';
                                    e.currentTarget.style.borderColor = '#667eea';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
                                    e.currentTarget.style.borderColor = 'transparent';
                                }}>
                                <div className="icon mb-3" style={{
                                    width: '70px',
                                    height: '70px',
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    borderRadius: '15px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '2rem',
                                    color: 'white'
                                }}>
                                    <i className={capability.icon}></i>
                                </div>
                                <h4 className="mb-3">{capability.title}</h4>
                                <p className="text-muted mb-0">{capability.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AICapabilities;
