import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function TermsPage() {
    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto bg-white shadow-sm rounded-lg p-8">
                <div className="mb-8">
                    <Link href="/" className="text-gray-500 hover:text-gray-700 flex items-center gap-2 mb-4">
                        <ArrowLeft className="h-4 w-4" /> Back to Home
                    </Link>
                    <h1 className="text-3xl font-bold text-gray-900">Terms of Service</h1>
                    <p className="text-gray-500 mt-2">Last updated: {new Date().toLocaleDateString()}</p>
                </div>

                <div className="prose prose-blue max-w-none space-y-6 text-gray-700">
                    <section>
                        <h2 className="text-xl font-semibold text-gray-900 mb-2">1. Agreement to Terms</h2>
                        <p>
                            These Terms of Use constitute a legally binding agreement made between you and WPSENDERX regarding your use of our platform.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-gray-900 mb-2">2. Intellectual Property Rights</h2>
                        <p>
                            The Site is our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site are owned or controlled by us.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-gray-900 mb-2">3. WhatsApp Business API Usage</h2>
                        <p>
                            Our services facilitate access to the WhatsApp Business API. You agree to strictly adhere to:
                        </p>
                        <ul className="list-disc pl-5 mt-2 space-y-1">
                            <li>WhatsApp Business Messaging Policy.</li>
                            <li>WhatsApp Commerce Policy.</li>
                        </ul>
                        <p className="mt-2">
                            We reserve the right to suspend or terminate your account if you violate these policies.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-gray-900 mb-2">4. Contact Us</h2>
                        <p>
                            In order to resolve a complaint regarding the Site or to receive further information regarding use of the Site, please contact us at support@wpsenderx.com.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
