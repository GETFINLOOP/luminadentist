import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TestimonialCardProps {
    name: string;
    role: string;
    text: string;
    rating: number;
    className?: string;
}

export function TestimonialCard({ name, role, text, rating, className }: TestimonialCardProps) {
    return (
        <div className={cn("bg-white p-8 rounded-3xl border border-gray-50 shadow-sm relative", className)}>
            <div className="flex gap-1 mb-4">
                {[...Array(rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
            </div>
            <p className="text-gray-700 italic mb-6 leading-relaxed">"{text}"</p>
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center font-bold text-blue-600">
                    {name[0]}
                </div>
                <div>
                    <h4 className="font-bold text-gray-900">{name}</h4>
                    <p className="text-sm text-gray-500">{role}</p>
                </div>
            </div>
        </div>
    );
}
