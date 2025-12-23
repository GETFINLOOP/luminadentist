import { CheckCircle2 } from 'lucide-react';

export function About() {
    return (
        <section id="about" className="py-24 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div className="space-y-8">
                        <h2 className="text-blue-600 font-bold uppercase text-sm">Our Expert Team</h2>
                        <h3 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">Dr. Sarah Mitchell, DDS, MS</h3>
                        <p className="text-gray-600 text-lg leading-relaxed">
                            With over 15 years of clinical experience, Dr. Mitchell has dedicated her career to providing compassionate, high-tech dental solutions. She holds a Master's from NYU and is a member of the American Dental Association.
                        </p>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="p-4 bg-slate-50 rounded-2xl border border-gray-100">
                                <h4 className="font-bold text-gray-900 mb-1">Education</h4>
                                <p className="text-sm text-gray-500">NYU College of Dentistry</p>
                            </div>
                            <div className="p-4 bg-slate-50 rounded-2xl border border-gray-100">
                                <h4 className="font-bold text-gray-900 mb-1">Experience</h4>
                                <p className="text-sm text-gray-500">15+ Years Practicing</p>
                            </div>
                        </div>

                        <ul className="space-y-3">
                            {[
                                'Board Certified in Oral Surgery',
                                'Invisalign Diamond Provider',
                                'Advanced Laser Therapy Certification'
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                                    <CheckCircle2 className="text-blue-600" size={20} />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="relative">
                        <div className="aspect-square bg-blue-600 rounded-[80px] overflow-hidden shadow-2xl rotate-3 relative z-10">
                            <img
                                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=800"
                                alt="Doctor at work"
                                className="w-full h-full object-cover -rotate-3 scale-110"
                            />
                        </div>
                        <div className="absolute inset-0 bg-blue-100 rounded-[80px] translate-x-8 translate-y-8" />
                    </div>
                </div>
            </div>
        </section>
    );
}
