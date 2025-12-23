import { TestimonialCard } from '@/components/ui/TestimonialCard';

export function Reviews() {
    return (
        <section id="reviews" className="py-24 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h3 className="text-3xl font-bold text-gray-900">What Our Patients Say</h3>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    <TestimonialCard
                        name="Alexander Wright"
                        role="Dental Implant Patient"
                        text="The implants changed my life. Dr. Mitchell was so professional and the procedure was much smoother than I expected."
                        rating={5}
                    />
                    <TestimonialCard
                        name="Emma Rodriguez"
                        role="Cleaning & Checkup"
                        text="I love how clear they are about pricing. No surprises! Plus, the office is incredibly clean and modern."
                        rating={5}
                    />
                    <TestimonialCard
                        name="James Thompson"
                        role="Orthodontic Patient"
                        text="Best orthodontist in the city. My Invisalign journey has been perfect so far. Highly recommended for adults!"
                        rating={5}
                    />
                </div>
            </div>
        </section>
    );
}
