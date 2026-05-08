import React from 'react';
import { XCircle } from 'lucide-react';

function Modal({ isOpen, onClose, title, children }) {

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">

            <div className="w-full max-w-2xl bg-white shadow-xl rounded-xl overflow-hidden">

                {/* Header */}
                <div className="bg-cyan-600 px-5 py-3 flex justify-between items-center">
                    <h2 className="text-lg font-bold text-white">{title}</h2>

                    <button
                        onClick={onClose}
                        className="text-white hover:text-cyan-200 transition"
                    >
                        <XCircle size={20} />
                    </button>
                </div>

                {/* Content */}
                <div className="px-5 py-4 max-h-[85vh] overflow-y-auto">
                    {children}
                </div>

            </div>

        </div>
    );
}

export default Modal;