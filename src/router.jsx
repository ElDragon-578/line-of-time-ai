import { lazy, Suspense } from "react"
import { Routes, Route } from "react-router-dom"

const Main = lazy(() => import("./main/welcomePage"))

export function Router() {
    return (
        <Suspense
            fallback={
                <div className="w-full h-screen flex items-center justify-center text-gray-400">
                    Cargando...
                </div>
            }
        >
            <Routes>
                <Route path={"/"} element={<Main />} />
            </Routes>

        </Suspense>
    )
}