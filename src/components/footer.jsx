import { Github, Linkedin } from "lucide-react"

export default function Footer() {
    return (
        <footer className="w-full bg-linear-to-br from-slate-900 to-slate-800 text-slate-200 mt-auto ">
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                    {/* Redes Sociales */}
                    <div className="flex flex-col space-y-4">
                        <h2 className="text-xl font-bold text-white mb-2">Redes Sociales</h2>
                        <div className="flex flex-col space-y-3">
                            <a 
                                href="https://github.com/ElDragon-578"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors duration-200 group"
                            >
                                <Github className="w-5 h-5 group-hover:scale-110 transition-transform" />
                                <span className="text-sm">GitHub</span>
                            </a>
                            <a 
                                href="https://www.linkedin.com/in/jhon-deivid-ramirez-nuñez-softwaredeveloper578"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors duration-200 group"
                            >
                                <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
                                <span className="text-sm">LinkedIn</span>
                            </a>
                        </div>
                    </div>

                    {/* Acerca de */}
                    <div className="flex flex-col space-y-3">
                        <h2 className="text-xl font-bold text-white mb-2">Acerca de</h2>
                        <p className="text-sm text-slate-300 leading-relaxed">
                            Este proyecto se creó con el propósito de explicar todos los hitos históricos que impactaron a la inteligencia artificial.
                        </p>
                    </div>

                    {/* Copyright */}
                    <div className="flex flex-col space-y-3">
                        <h2 className="text-xl font-bold text-white mb-2">Copyright</h2>
                        <p className="text-sm text-slate-300">
                            &copy; 2025 Jhon Deivid Ramírez Núñez
                        </p>
                        <p className="text-xs text-slate-400">
                            Todos los derechos reservados
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}