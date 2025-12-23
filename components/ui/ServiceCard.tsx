import { LucideIcon, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ServiceCardProps {
    icon: LucideIcon;
    title: string;
    description: string;
    className?: string;
}

export function ServiceCard({ icon: Icon, title, description, className }: ServiceCardProps) {
    return (
        <div className={cn("group p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300", className)}>
            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Icon size={28} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
            <p className="text-gray-600 leading-relaxed mb-6 h-12 overflow-hidden text-sm">{description}</p>
            <button className="text-blue-600 text-sm font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                View Details <ChevronRight size={16} />
            </button>
        </div>
    );
}
