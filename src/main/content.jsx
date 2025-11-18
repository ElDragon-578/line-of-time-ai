import { X, Calendar, BookOpen } from "lucide-react";

export default function Content({ data, onClose }) {
    const colorVariants = {
        blue: "from-blue-600 to-blue-800",
        purple: "from-purple-600 to-purple-800",
        green: "from-green-600 to-green-800",
        cyan: "from-cyan-600 to-cyan-800",
        red: "from-red-600 to-red-800",
        emerald: "from-emerald-600 to-emerald-800"
    };

    return (
        <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50 p-4 animate-fadeIn"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-2xl w-full max-w-3xl shadow-2xl max-h-[90vh] overflow-hidden flex flex-col animate-slideUp"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header con color del evento */}
                <div className={`bg-linear-to-r ${colorVariants[data.color] || 'from-slate-600 to-slate-800'} text-white p-6 relative`}>
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-full transition-all duration-200 group"
                        aria-label="Cerrar modal"
                    >
                        <X className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
                    </button>
                    
                    <div className="pr-12">
                        <h1 className="text-3xl font-bold mb-3 leading-tight">{data.title}</h1>
                        <div className="flex items-center gap-2 text-white/90">
                            <Calendar className="w-4 h-4" />
                            <span className="text-sm font-medium">{data.date}</span>
                        </div>
                    </div>
                </div>

                {/* Contenido */}
                <div className="p-6 overflow-y-auto grow">
                    {/* Resumen destacado */}
                    <div className="bg-slate-50 border-l-4 border-slate-400 p-4 rounded-r-lg mb-6">
                        <div className="flex items-start gap-2">
                            <BookOpen className="w-5 h-5 text-slate-600 mt-0.5 shrink-0" />
                            <div>
                                <h2 className="font-semibold text-slate-800 mb-1">Resumen</h2>
                                <p className="text-slate-700 leading-relaxed">{data.resume}</p>
                            </div>
                        </div>
                    </div>

                    {/* Contenido principal */}
                    <div className="prose max-w-none">
                        <h3 className="text-lg font-semibold text-slate-800 mb-3">Descripción Detallada</h3>
                        <p className="text-slate-700 leading-relaxed whitespace-pre-line">
                            {data.content}
                        </p>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                    }
                    to {
                        opacity: 1;
                    }
                }

                @keyframes slideUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .animate-fadeIn {
                    animation: fadeIn 0.2s ease-out;
                }

                .animate-slideUp {
                    animation: slideUp 0.3s ease-out;
                }
            `}</style>
        </div>
    );
}