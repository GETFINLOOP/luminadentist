import { CreditCard, CheckCircle2, Info } from 'lucide-react';

export function Pricing() {
    return (
        <section id="pricing" className="py-24 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-1 space-y-6">
                        <h2 className="text-blue-600 font-bold uppercase text-sm">Transparency</h2>
                        <h3 className="text-4xl font-bold text-gray-900 leading-tight">Simple Pricing & Insurance Support</h3>
                        <p className="text-gray-600">We believe in honest pricing. No hidden fees, just clear communication about your investment in your health.</p>

                        <div className="bg-blue-600 p-8 rounded-3xl text-white">
                            <CreditCard className="mb-4" size={32} />
                            <h4 className="text-xl font-bold mb-2">We Accept All Insurance</h4>
                            <p className="text-blue-100 text-sm mb-4">We handle the paperwork! Our team will verify your benefits before your appointment.</p>
                            <div className="flex flex-wrap gap-2">
                                {['MetLife', 'Cigna', 'Aetna', 'Delta'].map(ins => (
                                    <span key={ins} className="px-3 py-1 bg-white/20 rounded-full text-xs font-bold">{ins}</span>
                                ))}
                                <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-bold">+ 20 More</span>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-2 bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 border-b border-gray-100">
                                <tr>
                                    <th className="px-8 py-5 font-bold text-gray-900">Treatment</th>
                                    <th className="px-8 py-5 font-bold text-gray-900">Starting From</th>
                                    <th className="px-8 py-5 font-bold text-gray-900">Insurance Cover</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {[
                                    { name: 'Initial Consultation', price: '$49', cover: '100% Covered' },
                                    { name: 'Routine Cleaning', price: '$85', cover: '100% Covered' },
                                    { name: 'Root Canal Therapy', price: '$650', cover: '50-80% Covered' },
                                    { name: 'Porcelain Veneers', price: '$900', cover: 'Elective' },
                                    { name: 'Dental Implants', price: '$1,500', cover: 'Check Plan' },
                                    { name: 'Clear Braces (Invisalign)', price: '$3,200', cover: 'Up to $2k' },
                                ].map((row, i) => (
                                    <tr key={i} className="hover:bg-blue-50/30 transition-colors">
                                        <td className="px-8 py-5 font-medium text-gray-900">{row.name}</td>
                                        <td className="px-8 py-5 font-bold text-blue-600">{row.price}</td>
                                        <td className="px-8 py-5">
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-bold">
                                                <CheckCircle2 size={12} /> {row.cover}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <div className="p-6 bg-blue-50 flex items-start gap-3">
                            <Info size={18} className="text-blue-600 shrink-0 mt-0.5" />
                            <p className="text-xs text-blue-800 font-medium">Prices are estimated. Final cost depends on specific clinical needs and diagnostic results during the consultation.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
