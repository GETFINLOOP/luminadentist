import { ShieldCheck, Calendar, Clock } from 'lucide-react';

interface HeroProps {
    scrollTo: (id: string) => void;
}

export function Hero({ scrollTo }: HeroProps) {
    return (
        <section id="home" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
            <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-l from-blue-50 to-transparent rounded-bl-[100px]" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold border border-blue-100">
                            <ShieldCheck size={16} />
                            Certified Medical Excellence
                        </div>
                        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-[1.1]">
                            Gentle Care for <span className="text-blue-600">Every</span> Smile.
                        </h1>
                        <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                            Personalized dental treatments with cutting-edge technology. Experience the comfort of modern dentistry.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <button
                                onClick={() => scrollTo('booking')}
                                className="bg-blue-600 text-white px-8 py-4 rounded-2xl text-lg font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center justify-center gap-2"
                            >
                                Book Appointment <Calendar size={20} />
                            </button>
                            <button
                                onClick={() => scrollTo('pricing')}
                                className="bg-white text-gray-900 border border-gray-200 px-8 py-4 rounded-2xl text-lg font-bold hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
                            >
                                Pricing & Insurance
                            </button>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="aspect-[4/5] bg-blue-100 rounded-[60px] overflow-hidden shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800"
                                alt="Professional Dentist Sarah Mitchell"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl border border-gray-50 max-w-[240px]">
                            <div className="flex items-center gap-2 mb-2">
                                <Clock className="text-blue-600" size={18} />
                                <span className="font-bold text-gray-900">Today's Hours</span>
                            </div>
                            <p className="text-sm text-gray-500 font-medium">08:00 AM — 06:00 PM</p>
                            <div className="mt-3 flex items-center gap-2 text-green-600 font-bold text-xs uppercase tracking-wider">
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                Currently Open
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
