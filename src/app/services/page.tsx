import Breadcrumb from '@/components/breadcrumb/Breadcrumb';
import DarkClass from '@/components/classes/DarkClass';
import ClientsV1 from '@/components/clients/ClientsV1';
import FunFactV1 from '@/components/fact/FunFactV1';
import LayoutV1 from '@/components/layouts/LayoutV1';
import ServicesV2 from '@/components/services/ServicesV2';
import ThemeDark from '@/components/switcher/ThemeDark';
import TestimonialV2 from '@/components/testimonial/TestimonialV2';
import FactServicesData from '@/assets/jsonData/fact/FactServicesData.json';

export const metadata = {
    title: "Dixor - Services 2"
};

const Services2Page = () => {
    return (
        <>
            <LayoutV1>
                <Breadcrumb title='Our Services' breadCrumb='services' />
                <ServicesV2 sectionClass='bg-gray' />
                <FunFactV1 sectionClass='default-padding' data={FactServicesData} />
                <ClientsV1 sectionClass='bg-gray' />
                <TestimonialV2 />
                <DarkClass />
                <ThemeDark />
            </LayoutV1>
        </>
    );
};

export default Services2Page;
