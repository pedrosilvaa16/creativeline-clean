"use client";

import Image from 'next/image';

interface TechItem {
    name: string;
    category: string;
    icon: string;
}

const techStack: TechItem[] = [
    { name: "TensorFlow", category: "Framework", icon: "🔷" },
    { name: "PyTorch", category: "Framework", icon: "🔥" },
    { name: "OpenAI GPT", category: "LLM", icon: "🤖" },
    { name: "LangChain", category: "Framework", icon: "⛓️" },
    { name: "Hugging Face", category: "Models", icon: "🤗" },
    { name: "Scikit-learn", category: "ML Library", icon: "📊" },
    { name: "Keras", category: "Framework", icon: "🧠" },
    { name: "CUDA", category: "Computing", icon: "⚡" },
    { name: "Docker", category: "Deployment", icon: "🐳" },
    { name: "Kubernetes", category: "Orchestration", icon: "☸️" },
    { name: "AWS SageMaker", category: "Cloud ML", icon: "☁️" },
    { name: "Azure AI", category: "Cloud ML", icon: "🔷" }
];

const AITechStack = () => {
    return (
        <div className="ai-tech-stack-area default-padding">
            <div className="container">
                <div className="row">
                    <div className="col-lg-8 offset-lg-2">
                        <div className="site-heading text-center mb-5">
                            <h4 className="sub-title">Technology</h4>
                            <h2 className="title">Our AI Tech Stack</h2>
                            <p className="lead">
                                We leverage cutting-edge technologies and frameworks to build robust AI solutions
                            </p>
                        </div>
                    </div>
                </div>

                <div className="row g-3">
                    {techStack.map((tech, index) => (
                        <div key={index} className="col-lg-3 col-md-4 col-sm-6">
                            <div className="tech-item p-3 rounded-3 bg-light text-center h-100" style={{
                                transition: 'all 0.3s ease',
                                cursor: 'pointer',
                                border: '2px solid transparent'
                            }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
                                    e.currentTarget.style.color = 'white';
                                    e.currentTarget.style.transform = 'scale(1.05)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = '#f8f9fa';
                                    e.currentTarget.style.color = 'inherit';
                                    e.currentTarget.style.transform = 'scale(1)';
                                }}>
                                <div className="tech-icon mb-2" style={{ fontSize: '2rem' }}>
                                    {tech.icon}
                                </div>
                                <h6 className="mb-1">{tech.name}</h6>
                                <small className="text-muted">{tech.category}</small>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="row mt-5">
                    <div className="col-lg-10 offset-lg-1">
                        <div className="tech-stack-image p-5 rounded-3" style={{
                            background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                            border: '2px solid rgba(102, 126, 234, 0.2)'
                        }}>
                            <Image
                                src="/assets/img/ai-services/integration.png"
                                alt="AI Technology Integration"
                                width={800}
                                height={400}
                                className="img-fluid mx-auto d-block"
                                style={{ maxHeight: '400px', objectFit: 'contain' }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AITechStack;
