"use client";

interface ProcessStep {
    number: string;
    title: string;
    description: string;
    icon: string;
}

const processSteps: ProcessStep[] = [
    {
        number: "01",
        title: "Discovery & Analysis",
        description: "We analyze your business needs, data infrastructure, and identify AI opportunities that deliver maximum value.",
        icon: "fas fa-search"
    },
    {
        number: "02",
        title: "Strategy & Design",
        description: "Design a comprehensive AI strategy with clear objectives, KPIs, and a roadmap for implementation.",
        icon: "fas fa-drafting-compass"
    },
    {
        number: "03",
        title: "Development & Training",
        description: "Build and train AI models using your data, ensuring accuracy, performance, and ethical considerations.",
        icon: "fas fa-code"
    },
    {
        number: "04",
        title: "Integration & Deployment",
        description: "Seamlessly integrate AI solutions into your existing systems with minimal disruption and maximum efficiency.",
        icon: "fas fa-rocket"
    },
    {
        number: "05",
        title: "Monitoring & Optimization",
        description: "Continuously monitor performance, retrain models, and optimize for better results and ROI.",
        icon: "fas fa-chart-line"
    }
];

const AIProcess = () => {
    return (
        <div className="ai-process-area default-padding bg-gray">
            <div className="container">
                <div className="row">
                    <div className="col-lg-8 offset-lg-2">
                        <div className="site-heading text-center mb-5">
                            <h4 className="sub-title">Our Methodology</h4>
                            <h2 className="title">AI Implementation Process</h2>
                            <p className="lead">
                                A proven, systematic approach to delivering successful AI projects
                            </p>
                        </div>
                    </div>
                </div>

                <div className="row g-4">
                    {processSteps.map((step, index) => (
                        <div key={index} className="col-lg-12">
                            <div className="process-step-card d-flex align-items-start p-4 bg-white rounded-3 shadow-sm" style={{
                                transition: 'all 0.3s ease',
                                cursor: 'pointer',
                                borderLeft: '4px solid transparent'
                            }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.borderLeftColor = '#667eea';
                                    e.currentTarget.style.transform = 'translateX(10px)';
                                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.borderLeftColor = 'transparent';
                                    e.currentTarget.style.transform = 'translateX(0)';
                                    e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
                                }}>
                                <div className="step-number me-4" style={{
                                    width: '80px',
                                    height: '80px',
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    borderRadius: '15px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '1.5rem',
                                    fontWeight: 'bold',
                                    color: 'white',
                                    flexShrink: 0
                                }}>
                                    {step.number}
                                </div>
                                <div className="step-content flex-grow-1">
                                    <div className="d-flex align-items-center mb-2">
                                        <i className={`${step.icon} me-3`} style={{
                                            fontSize: '1.5rem',
                                            color: '#667eea'
                                        }}></i>
                                        <h4 className="mb-0">{step.title}</h4>
                                    </div>
                                    <p className="text-muted mb-0">{step.description}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AIProcess;
