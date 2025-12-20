"use client";

import Image from 'next/image';

interface UseCase {
    title: string;
    description: string;
    benefits: string[];
    image: string;
    industry: string;
}

const useCases: UseCase[] = [
    {
        title: "Intelligent Customer Service",
        description: "AI-powered chatbots and virtual assistants that provide 24/7 customer support, reducing response times and improving satisfaction.",
        benefits: ["80% reduction in response time", "24/7 availability", "Multilingual support"],
        image: "/assets/img/ai-services/automation.png",
        industry: "Retail & E-commerce"
    },
    {
        title: "Predictive Maintenance",
        description: "Machine learning models that predict equipment failures before they occur, minimizing downtime and maintenance costs.",
        benefits: ["40% reduction in downtime", "30% cost savings", "Extended equipment life"],
        image: "/assets/img/ai-services/analytics.png",
        industry: "Manufacturing"
    },
    {
        title: "Document Intelligence",
        description: "Automated document processing and data extraction using NLP and computer vision for faster, error-free operations.",
        benefits: ["90% faster processing", "99% accuracy", "Reduced manual work"],
        image: "/assets/img/ai-services/brain.png",
        industry: "Finance & Legal"
    }
];

const AIUseCases = () => {
    return (
        <div className="ai-use-cases-area default-padding">
            <div className="container">
                <div className="row">
                    <div className="col-lg-8 offset-lg-2">
                        <div className="site-heading text-center mb-5">
                            <h4 className="sub-title">Real-World Applications</h4>
                            <h2 className="title">AI Use Cases</h2>
                            <p className="lead">
                                Discover how AI is transforming businesses across industries
                            </p>
                        </div>
                    </div>
                </div>

                <div className="row g-5">
                    {useCases.map((useCase, index) => (
                        <div key={index} className="col-lg-12">
                            <div className={`use-case-card row align-items-center ${index % 2 === 1 ? 'flex-row-reverse' : ''}`}>
                                <div className="col-lg-6">
                                    <div className="use-case-content p-4">
                                        <span className="badge bg-primary mb-3 px-3 py-2">
                                            {useCase.industry}
                                        </span>
                                        <h3 className="mb-3">{useCase.title}</h3>
                                        <p className="text-muted mb-4">{useCase.description}</p>

                                        <h5 className="mb-3">Key Benefits:</h5>
                                        <ul className="list-unstyled">
                                            {useCase.benefits.map((benefit, idx) => (
                                                <li key={idx} className="mb-2">
                                                    <i className="fas fa-check-circle me-2" style={{ color: '#667eea' }}></i>
                                                    {benefit}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div className="use-case-image p-4">
                                        <div className="rounded-3 overflow-hidden" style={{
                                            background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                                            padding: '2rem'
                                        }}>
                                            <Image
                                                src={useCase.image}
                                                alt={useCase.title}
                                                width={500}
                                                height={400}
                                                className="img-fluid"
                                                style={{ objectFit: 'contain' }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AIUseCases;
