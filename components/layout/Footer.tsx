import { Sparkles, Facebook, Instagram, Linkedin } from 'lucide-react';

export function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-400 py-12 text-center text-sm">
            <div className="max-w-7xl mx-auto px-4 space-y-6">
                <div className="flex items-center justify-center gap-2">
                    <Sparkles className="text-blue-500" size={24} />
                    <span className="text-2xl font-bold text-white">LuminaDental</span>
                </div>
                <div className="flex justify-center gap-8">
                    <Facebook className="hover:text-white cursor-pointer" />
                    <Instagram className="hover:text-white cursor-pointer" />
                    <Linkedin className="hover:text-white cursor-pointer" />
                </div>
                <p>© 2024 Lumina Dental Care. Full Documentation Compliant. Mobile Friendly.</p>
            </div>
        </footer>
    );
}
