import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPage() {
    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto bg-white shadow-sm rounded-lg p-8">
                <div className="mb-8">
                    <Link href="/" className="text-gray-500 hover:text-gray-700 flex items-center gap-2 mb-4">
                        <ArrowLeft className="h-4 w-4" /> Back to Home
                    </Link>
                    <h1 className="text-3xl font-bold text-gray-900">Privacy Policy</h1>
                    <p className="text-gray-500 mt-2">Last updated: {new Date().toLocaleDateString()}</p>
                </div>

                <div className="prose prose-blue max-w-none space-y-6 text-gray-700">
                    <section>
                        <h2 className="text-xl font-semibold text-gray-900 mb-2">1. Introduction</h2>
                        <p>
                            Welcome to WPSENDERX ("we," "our," or "us"). We are committed to protecting your personal information and your right to privacy.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-gray-900 mb-2">2. Information We Collect</h2>
                        <p>
                            We collect personal information that you voluntarily provide to us when you register on the website or express an interest in obtaining information about us or our products and services.
                        </p>
                        <ul className="list-disc pl-5 mt-2 space-y-1">
                            <li><strong>Personal Information:</strong> Names, email addresses, phone numbers.</li>
                            <li><strong>Account Data:</strong> Login credentials and account settings.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-gray-900 mb-2">3. How We Use Your Information</h2>
                        <ul className="list-disc pl-5 mt-2 space-y-1">
                            <li>To facilitate account creation and logon process.</li>
                            <li>To send you administrative information.</li>
                            <li>To fulfill and manage your orders.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-gray-900 mb-2">4. WhatsApp Data</h2>
                        <p>
                            Our application connects to the WhatsApp Business API. By using our service, you acknowledge that:
                        </p>
                        <ul className="list-disc pl-5 mt-2 space-y-1">
                            <li>You comply with WhatsApp's Business Terms of Service and Commerce Policy.</li>
                            <li>We facilitate the transmission of messages but do not claim ownership of content.</li>
                            <li>Data processed through the WhatsApp API is subject to Meta's data practices.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-gray-900 mb-2">5. Contact Us</h2>
                        <p>
                            If you have questions or comments about this policy, you may email us at support@wpsenderx.com.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
