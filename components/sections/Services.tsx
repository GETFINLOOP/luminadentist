import { Sparkles, ShieldCheck, Users, Award, Heart, Phone } from 'lucide-react';
import { ServiceCard } from '@/components/ui/ServiceCard';

export function Services() {
    return (
        <section id="services" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm">Our Expertise</h2>
                    <h3 className="text-4xl font-extrabold text-gray-900">Specialized Dental Services</h3>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <ServiceCard
                        icon={Sparkles}
                        title="Teeth Cleaning"
                        description="Professional scaling and polishing to prevent plaque buildup and keep gums healthy."
                    />
                    <ServiceCard
                        icon={ShieldCheck}
                        title="Root Canal Therapy"
                        description="Painless endodontic procedures to save damaged teeth and eliminate infection."
                    />
                    <ServiceCard
                        icon={Users}
                        title="Braces & Orthodontics"
                        description="Traditional and clear aligner options to straighten teeth and fix bite issues."
                    />
                    <ServiceCard
                        icon={Award}
                        title="Dental Implants"
                        description="Permanent, high-quality replacements for missing teeth that look and feel natural."
                    />
                    <ServiceCard
                        icon={Heart}
                        title="Cosmetic Dentistry"
                        description="Veneers, whitening, and full smile makeovers to boost your confidence."
                    />
                    <ServiceCard
                        icon={Phone}
                        title="Emergency Care"
                        description="Immediate relief for toothaches, broken teeth, or dental trauma 24/7."
                    />
                </div>
            </div>
        </section>
    );
}
