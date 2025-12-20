
import Breadcrumb from '@/components/breadcrumb/Breadcrumb';
import LayoutV1 from '@/components/layouts/LayoutV1';
import ThemeDark from '@/components/switcher/ThemeDark';

export const metadata = {
    title: "Privacy Policy - Pedro, Jorge, Paulo & Rogério, Lda",
    description: "Privacy Policy for Pedro, Jorge, Paulo & Rogério, Lda web services."
};

const PrivacyPolicyPage = () => {
    return (
        <LayoutV1>
            <Breadcrumb title='Privacy Policy' breadCrumb='privacy-policy' />

            <div className="privacy-policy-area default-padding">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8 offset-lg-2">
                            <div className="content">
                                <h2>Privacy Policy</h2>
                                <p><strong>Effective Date:</strong> January 1, 2025</p>

                                <p>
                                    <strong>Pedro, Jorge, Paulo & Rogério, Lda</strong> (hereinafter "We", "Our", or "Company"), with NIF PT516657151, is committed to protecting the privacy and personal data of the users (hereinafter "User") of our website.
                                </p>
                                <p>
                                    This Privacy Policy explains how we collect, use, disclose, and safeguard your information, in compliance with the General Data Protection Regulation (GDPR) of the European Union and applicable privacy laws in the United States of America.
                                </p>

                                <h3>1. Information We Collect</h3>
                                <p>We collect the following types of personal information when you interact with our site:</p>
                                <ul>
                                    <li><strong>Identification Information:</strong> Name, email address, and phone number.</li>
                                    <li><strong>Technical Data:</strong> IP address and cookies.</li>
                                </ul>

                                <h3>2. Purpose of Data Collection</h3>
                                <p>We use the collected data for the following purposes:</p>
                                <ul>
                                    <li><strong>Marketing:</strong> To send promotional communications, newsletters, and news about our services (subject to your consent).</li>
                                    <li><strong>Analytics:</strong> To analyze site traffic, understand user behavior, and improve our platform.</li>
                                </ul>

                                <h3>3. Sharing Data with Third Parties</h3>
                                <p>We may share your information with the following third-party service providers who assist us in the operations described above:</p>
                                <ul>
                                    <li><strong>Google Analytics:</strong> For traffic analysis and user behavior.</li>
                                    <li><strong>Mailchimp:</strong> For email list management and sending marketing campaigns.</li>
                                </ul>
                                <p>These third parties process data in accordance with their own privacy policies and in compliance with applicable international data transfer laws.</p>

                                <h3>4. Your Rights (GDPR - Europe)</h3>
                                <p>If you reside in the European Union, you have the following rights regarding your personal data:</p>
                                <ul>
                                    <li><strong>Access:</strong> The right to request a copy of the data we hold about you.</li>
                                    <li><strong>Rectification:</strong> The right to correct inaccurate or incomplete data.</li>
                                    <li><strong>Erasure:</strong> The right to request the deletion of your data ("right to be forgotten").</li>
                                    <li><strong>Objection and Restriction:</strong> The right to object to or restrict the processing of your data.</li>
                                    <li><strong>Portability:</strong> The right to receive your data in a structured format.</li>
                                </ul>

                                <h3>5. Your Rights (United States)</h3>
                                <p>If you reside in the United States, depending on your state of residence (such as California, under the CCPA/CPRA), you may have additional rights, including:</p>
                                <ul>
                                    <li>The right to know what personal information is collected, disclosed, or sold.</li>
                                    <li>The right to request the deletion of personal information.</li>
                                    <li>The right to opt-out of the sale or sharing of your personal information (Note: We do not sell your personal data).</li>
                                    <li>The right to non-discrimination for exercising your privacy rights.</li>
                                </ul>

                                <h3>6. Cookies</h3>
                                <p>We use cookies to improve the browsing experience and for analysis purposes. You can manage your cookie preferences through your browser settings.</p>

                                <h3>7. International Data Transfers</h3>
                                <p>As we have offices in Portugal and the United States, your information may be transferred to and processed in both countries. We take the necessary measures to ensure that these transfers comply with applicable data protection laws.</p>

                                <h3>8. Contact</h3>
                                <p>To exercise your rights or if you have questions about this Privacy Policy, please contact us at:</p>
                                <p><strong>Email:</strong> <a href="mailto:geral@creativeline.studio">geral@creativeline.studio</a></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <ThemeDark />
        </LayoutV1>
    );
};

export default PrivacyPolicyPage;
