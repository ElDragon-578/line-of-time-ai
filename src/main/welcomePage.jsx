import { useState } from "react";
import Footer from "../components/footer";
import Content from "./content";
import dates from "./dates"

export default function Main() {
    const [showModal, setShowModal] = useState(false);
    const [data, setData] = useState(null);

    const handleClickEvent = (data) => {
        setData(data);
        setShowModal(true);
    };

    const colorVariants = {
        blue: "from-blue-600 to-blue-800 hover:from-blue-500 hover:to-blue-700",
        purple: "from-purple-600 to-purple-800 hover:from-purple-500 hover:to-purple-700",
        green: "from-green-600 to-green-800 hover:from-green-500 hover:to-green-700",
        cyan: "from-cyan-600 to-cyan-800 hover:from-cyan-500 hover:to-cyan-700",
        red: "from-red-600 to-red-800 hover:from-red-500 hover:to-red-700",
        emerald: "from-emerald-600 to-emerald-800 hover:from-emerald-500 hover:to-emerald-700"
    };

    return (
        <div className="min-h-screen flex flex-col bg-gray-700">
            {/* Header */}
            <header className="bg-linear-to-r from-slate-800 to-slate-900 text-white py-8 px-6 shadow-lg">
                <div className="max-w-7xl mx-auto">
                    <h1 className="text-4xl font-bold mb-2">Historia de la Inteligencia Artificial</h1>
                    <p className="text-slate-300">Explora los hitos más importantes en el desarrollo de la IA</p>
                </div>
            </header>

            {/* Timeline Container */}
            <main className="grow py-12 px-6">
                <div className="max-w-7xl mx-auto">
                    {/* Scroll hint */}
                    <div className="mb-6 text-center">
                        <p className="text-slate-300 text-sm">← Desliza para ver toda la línea de tiempo →</p>
                    </div>

                    {/* Scrollable timeline */}
                    <div className="relative">
                        <div className="overflow-x-auto pb-8 scrollbar-thin scrollbar-thumb-slate-400 scrollbar-track-slate-200">
                            <div className="flex gap-6 min-w-max px-4">
                                {dates.map((date, index) => (
                                    <div key={index} className="relative flex flex-col items-center">

                                        {/* Card */}
                                        <div
                                            className={`w-64 cursor-pointer p-5 rounded-2xl text-white bg-linear-to-br ${colorVariants[date.color]} shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 mb-8`}
                                            onClick={() => handleClickEvent(date)}
                                        >
                                            <div className="flex flex-col gap-2">
                                                <h2 className="text-xl font-bold leading-tight">{date.title}</h2>
                                                <span className="text-sm opacity-90 font-medium">{date.date}</span>
                                                <p className="text-sm opacity-95 leading-relaxed mt-1">{date.resume}</p>
                                            </div>
                                            <div className="mt-4 text-right">
                                                <span className="text-xs opacity-75 hover:opacity-100 transition-opacity">
                                                    Ver más →
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Legend */}
                    <div className="mt-8 text-center text-sm text-slate-300">
                        <p>Haz clic en cualquier evento para ver más detalles</p>
                    </div>
                </div>
            </main>

            {showModal && data && (
                <Content
                    data={data}
                    onClose={() => setShowModal(false)}
                />
            )}

            <Footer />
        </div>
    );
}