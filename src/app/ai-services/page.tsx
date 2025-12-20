import LayoutV1 from '@/components/layouts/LayoutV1';
import ThemeDark from '@/components/switcher/ThemeDark';
import DarkClass from '@/components/classes/DarkClass';
import AIHeroSection from '@/components/ai-services/AIHeroSection';
import AICapabilities from '@/components/ai-services/AICapabilities';
import AIUseCases from '@/components/ai-services/AIUseCases';
import AITechStack from '@/components/ai-services/AITechStack';
import AIProcess from '@/components/ai-services/AIProcess';
import AICTA from '@/components/ai-services/AICTA';

export const metadata = {
    title: "AI Services - Artificial Intelligence Solutions | Creative Line",
    description: "Transform your business with cutting-edge AI solutions. We develop and implement machine learning, NLP, computer vision, and intelligent automation systems."
};

const AIServicesPage = () => {
    return (
        <LayoutV1>
            <AIHeroSection />
            <AICapabilities />
            <AIUseCases />
            <AITechStack />
            <AIProcess />
            <AICTA />
            <DarkClass />
            <ThemeDark />
        </LayoutV1>
    );
};

export default AIServicesPage;
