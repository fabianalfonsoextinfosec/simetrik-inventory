import { Loader2 } from 'lucide-react'

export default function Loading() {
    return (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white/70 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white p-6 rounded-3xl shadow-2xl flex flex-col items-center gap-4 border border-primary-100 relative overflow-hidden">
                {/* Decoration */}
                <div className="absolute top-0 right-0 -mr-4 -mt-4 w-16 h-16 bg-primary-100 rounded-full blur-xl opacity-50" />
                <div className="absolute bottom-0 left-0 -ml-4 -mb-4 w-16 h-16 bg-indigo-100 rounded-full blur-xl opacity-50" />

                <Loader2 className="h-10 w-10 text-primary-600 animate-spin relative z-10" />
                <div className="relative z-10 text-center">
                    <h3 className="text-lg font-bold text-primary-900 tracking-tight">Cargando datos</h3>
                    <p className="text-sm text-primary-500 font-medium mt-0.5">Por favor, espera un momento...</p>
                </div>
            </div>
        </div>
    )
}
