'use strict';
import { useState } from 'react';
import { MapPin, Phone, Clock } from 'lucide-react';

export function Contact() {
    const [bookingStatus, setBookingStatus] = useState<null | 'sending' | 'success'>(null);

    const handleBooking = (e: React.FormEvent) => {
        e.preventDefault();
        setBookingStatus('sending');
        setTimeout(() => {
            setBookingStatus('success');
            (e.target as HTMLFormElement).reset();
            setTimeout(() => setBookingStatus(null), 5000);
        }, 1500);
    };

    return (
        <section id="contact" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4">
                <div id="booking" className="bg-blue-900 rounded-[40px] overflow-hidden text-white flex flex-col lg:flex-row shadow-2xl">
                    <div className="lg:w-1/2 p-12 lg:p-20 space-y-8">
                        <h2 className="text-4xl font-bold">Book Your Visit Today</h2>
                        <p className="text-blue-100">Request an appointment online and our coordinator will reach out to confirm your slot within 1 hour during business hours.</p>

                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <MapPin className="text-blue-400" />
                                <div>
                                    <h5 className="font-bold">Lumina Dental Clinic</h5>
                                    <p className="text-sm text-blue-200">123 Wellness Way, Suite 400, NY 10001</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <Phone className="text-blue-400" />
                                <div>
                                    <h5 className="font-bold">Contact Us</h5>
                                    <p className="text-sm text-blue-200">+1 (555) 000-DENT | hello@luminadental.com</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <Clock className="text-blue-400" />
                                <div>
                                    <h5 className="font-bold">Working Hours</h5>
                                    <p className="text-sm text-blue-200">Mon - Fri: 8am - 6pm | Sat: 9am - 2pm</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="lg:w-1/2 bg-white p-12 lg:p-20">
                        <form onSubmit={handleBooking} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Full Name</label>
                                <input required type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none" />
                            </div>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">Phone</label>
                                    <input required type="tel" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">Service</label>
                                    <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none">
                                        <option>Teeth Cleaning</option>
                                        <option>Root Canal</option>
                                        <option>Braces / Invisalign</option>
                                        <option>Implants</option>
                                        <option>Emergency</option>
                                    </select>
                                </div>
                            </div>
                            <button
                                disabled={bookingStatus === 'sending'}
                                className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all ${bookingStatus === 'success' ? 'bg-green-500' : 'bg-blue-600 hover:bg-blue-700 active:scale-95'
                                    }`}
                            >
                                {bookingStatus === 'sending' ? 'Sending Request...' : bookingStatus === 'success' ? 'Appointment Requested!' : 'Confirm Booking'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
