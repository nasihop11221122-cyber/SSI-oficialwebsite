// import React from 'react';
// import { XCircle } from 'lucide-react';

// function Modal({ isOpen, onClose, title, children }) {

//     if (!isOpen) return null;

//     return (
//         <div className="fixed inset-0 z-50 flex items-center justify-center px-4">

//             <div className="w-full max-w-2xl bg-white border border-cyan-300 shadow-xl rounded-xl overflow-hidden">

//                 {/* Header */}
//                 <div className="bg-cyan-600 px-5 py-3 flex justify-between items-center">
//                     <h2 className="text-lg font-bold text-white">{title}</h2>
//                     <button onClick={onClose} className="text-white hover:text-cyan-200 transition">
//                         <XCircle size={20} />
//                     </button>
//                 </div>

//                 {/* Children rendered directly — no scroll, no extra wrapper height */}
//                 <div className="px-5 py-4">
//                     {children}
//                 </div>

//             </div>

//         </div>
//     );
// }

// export default Modal;










import React from 'react';
import { X } from 'lucide-react'; // Changed to 'X' for a sharper, cleaner look

const font = 'Instrument Sans, sans-serif';

function Modal({ isOpen, onClose, children }) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ fontFamily: font }}>

            {/* Backdrop / Overlay */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
                onClick={onClose}
            />

            {/* Modal Container */}
            <div
                className="relative w-full max-w-lg bg-white border border-[#D1D1D1] shadow-2xl rounded-xl overflow-hidden"
                style={{
                    animation: 'modalAppear 0.2s ease-out forwards',
                }}
            >
                {/* Close Button - Positioned top-right without a header bar */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-1 rounded-md transition-colors hover:bg-[#F8F8FA] group"
                    style={{ zIndex: 10 }}
                >
                    <X size={18} className="text-[#B0B0B0] group-hover:text-[#171717]" />
                </button>

                {/* Content Area */}
                <div className="px-6 py-8">
                    {children}
                </div>

            </div>

            <style>{`
                @keyframes modalAppear {
                    from { opacity: 0; transform: scale(0.95) translateY(10px); }
                    to { opacity: 1; transform: scale(1) translateY(0); }
                }
            `}</style>
        </div>
    );
}

export default Modal;