import { MessageCircle } from 'lucide-react';

export function FloatingAction() {
    return (
        <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end gap-3 pointer-events-none">
            <div className="bg-white px-4 py-2 rounded-2xl shadow-xl border border-gray-100 text-sm font-medium animate-bounce pointer-events-auto">
                Need help? Chat with us!
            </div>
            <button className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all pointer-events-auto">
                <MessageCircle size={32} />
            </button>
        </div>
    );
}
