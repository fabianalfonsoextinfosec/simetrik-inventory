'use client'

import { useState } from 'react'
import { getKPIDetails } from '@/app/actions/kpis'
import {
    BarChart3,
    Users,
    Laptop,
    ShieldAlert,
    UserCheck,
    UserX,
    Users2,
    Truck,
    Link2,
    Building2,
    Monitor,
    X,
    Loader2,
    Download
} from 'lucide-react'
import { clsx } from 'clsx'
import EmployeeTable from '@/components/EmployeeTable'
import NinjaTable from '@/components/NinjaTable'

export default function KPIsClient({ kpis }: { kpis: any }) {
    const [selectedKpi, setSelectedKpi] = useState<{ title: string, key: string, description: string } | null>(null)
    const [detailData, setDetailData] = useState<{ data: any[], type: 'employees' | 'devices' } | null>(null)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const handleKpiClick = async (title: string, key: string, description: string) => {
        setSelectedKpi({ title, key, description })
        setIsLoading(true)
        setError(null)
        setDetailData(null)

        const res = await getKPIDetails(key)
        if (res.error) {
            setError(res.error)
        } else if (res.data) {
            setDetailData({ data: res.data, type: res.type as 'employees' | 'devices' })
        }
        setIsLoading(false)
    }

    const exportToCSV = () => {
        if (!detailData || detailData.data.length === 0) return;

        let csvContent = "data:text/csv;charset=utf-8,";
        let headers: string[] = [];
        let rows: string[][] = [];

        if (detailData.type === 'employees') {
            headers = ["ID", "Display Name", "Job Title", "Department", "Location", "Status", "Ninja Serials"];
            rows = detailData.data.map(emp => [
                emp.id,
                `"${(emp.display_name || '').replace(/"/g, '""')}"`,
                `"${(emp.job_title || '').replace(/"/g, '""')}"`,
                `"${(emp.department || '').replace(/"/g, '""')}"`,
                `"${(emp.location || '').replace(/"/g, '""')}"`,
                emp.status,
                `"${(emp.ninja_serials || '').replace(/"/g, '""')}"`
            ]);
        } else {
            headers = ["ID", "Display Name", "System Name", "Serial Number", "Provider", "Status", "Assigned Employee"];
            rows = detailData.data.map(dev => [
                dev.ninja_id,
                `"${(dev.display_name || '').replace(/"/g, '""')}"`,
                `"${(dev.system_name || '').replace(/"/g, '""')}"`,
                `"${(dev.serial_number || '').replace(/"/g, '""')}"`,
                `"${(dev.provider_id || '').replace(/"/g, '""')}"`,
                dev.status,
                `"${(dev.employee ? dev.employee.display_name : 'Unassigned').replace(/"/g, '""')}"`
            ]);
        }

        csvContent += headers.join(",") + "\n";
        rows.forEach(rowArray => {
            csvContent += rowArray.join(",") + "\n";
        });

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `kpi_export_${selectedKpi?.key}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const employeeKpis = [
        {
            title: "Empleados con equipo",
            key: "empleados_con_equipo",
            pct: kpis.pct_empleados_con_equipo,
            value: kpis.empleados_con_equipo,
            description: "Empleados que tienen al menos un equipo asignado.",
            icon: UserCheck,
            color: "text-emerald-600",
            bg: "bg-emerald-50"
        },
        {
            title: "Empleados >1 equipo",
            key: "empleados_con_mas_de_un_equipo",
            pct: kpis.pct_empleados_con_mas_de_un_equipo,
            value: kpis.empleados_con_mas_de_un_equipo,
            description: "Empleados que tienen más de un equipo asignado.",
            icon: Users2,
            color: "text-amber-600",
            bg: "bg-amber-50"
        },
        {
            title: "Empleados sin equipo",
            key: "empleados_sin_equipo",
            pct: kpis.pct_empleados_sin_equipo,
            value: kpis.empleados_sin_equipo,
            description: "Empleados que no tienen ningún equipo asignado.",
            icon: UserX,
            color: "text-red-600",
            bg: "bg-red-50"
        }
    ]

    const deviceKpis = [
        {
            title: "Equipos con usuario",
            key: "equipos_con_usuario",
            pct: kpis.pct_equipos_con_usuario,
            value: kpis.equipos_con_usuario,
            description: "Equipos de Ninja que tienen un empleado asignado.",
            icon: Laptop,
            color: "text-emerald-600",
            bg: "bg-emerald-50"
        },
        {
            title: "Equipos sin usuario asociados a BambooHR",
            key: "equipos_sin_usuario",
            pct: kpis.pct_equipos_sin_usuario,
            value: kpis.equipos_sin_usuario,
            description: "Equipos asociados a usuarios que no existen en BambooHR",
            icon: ShieldAlert,
            color: "text-red-600",
            bg: "bg-red-50"
        },
        {
            title: "Equipos de Providers",
            key: "equipos_con_ext",
            pct: kpis.pct_equipos_con_ext,
            value: kpis.equipos_con_ext,
            description: "Equipos que tienen el sufijo '_ext' en su nombre.",
            icon: Truck,
            color: "text-indigo-600",
            bg: "bg-indigo-50"
        },
        {
            title: "Equipos de vendors",
            key: "equipos_con_match_serial",
            pct: kpis.pct_equipos_con_match_serial,
            value: kpis.equipos_con_match_serial,
            description: "Equipos que hacen match de serial con provider devices.",
            icon: Link2,
            color: "text-cyan-600",
            bg: "bg-cyan-50"
        },
        {
            title: "Equipos de Simetrik",
            key: "equipos_sin_ext_y_sin_provider",
            pct: kpis.pct_equipos_sin_ext_y_sin_provider,
            value: kpis.equipos_sin_ext_y_sin_provider,
            description: "Equipos propios (sin sufijo '_ext' y sin vendor).",
            icon: Building2,
            color: "text-violet-600",
            bg: "bg-violet-50"
        }
    ]

    const KpiCard = ({ item, index }: { item: any; index: number }) => (
        <button
            onClick={() => handleKpiClick(item.title, item.key, item.description)}
            className="group block text-left w-full bg-white p-5 lg:p-6 rounded-3xl border border-primary-100 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            style={{ animationDelay: `${index * 50}ms` }}
        >
            <div className="flex justify-between items-start mb-4">
                <div className={clsx("p-3 rounded-2xl transition-transform group-hover:scale-110", item.bg, item.color)}>
                    <item.icon className="h-6 w-6" />
                </div>
                <div className={clsx("text-3xl lg:text-4xl font-black tracking-tight", item.color)}>
                    {item.pct}%
                </div>
            </div>
            <h3 className="text-sm font-bold text-primary-900 mb-1">{item.title}</h3>
            <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold text-primary-700 bg-primary-50 px-2.5 py-1 rounded-md">
                    Total: {item.value}
                </span>
            </div>
            <p className="text-xs text-primary-400 leading-relaxed">{item.description}</p>
        </button>
    )

    return (
        <div className="space-y-8 animate-in fade-in duration-700 pb-12">
            <div>
                <div className="flex items-center gap-2 text-primary-600 mb-1">
                    <BarChart3 className="h-5 w-5" />
                    <span className="text-sm font-semibold uppercase tracking-wider">Analytics</span>
                </div>
                <h1 className="text-4xl font-black tracking-tight text-primary-900">Key Performance Indicators</h1>
                <p className="mt-2 text-primary-500 max-w-2xl">
                    Consolidated view of IT inventory health, tailored for organization oversight. Click on any metric to see the detailed list.
                </p>
            </div>

            {/* Totales Arriba */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-primary-900 rounded-3xl p-8 text-white relative overflow-hidden flex items-center justify-between shadow-lg">
                    <div className="relative z-10">
                        <h2 className="text-lg font-bold text-primary-200 mb-1">Total Empleados</h2>
                        <p className="text-5xl font-black">{kpis.total_empleados}</p>
                    </div>
                    <Users className="h-16 w-16 text-primary-700 relative z-10" />
                    <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-primary-800 rounded-full blur-2xl opacity-50" />
                </div>
                <div className="bg-indigo-900 rounded-3xl p-8 text-white relative overflow-hidden flex items-center justify-between shadow-lg">
                    <div className="relative z-10">
                        <h2 className="text-lg font-bold text-indigo-200 mb-1">Total Equipos Ninja</h2>
                        <p className="text-5xl font-black">{kpis.total_equipos}</p>
                    </div>
                    <Monitor className="h-16 w-16 text-indigo-700 relative z-10" />
                    <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-indigo-800 rounded-full blur-2xl opacity-50" />
                </div>
            </div>

            <div className="space-y-8">
                <div>
                    <h2 className="text-xl font-bold text-primary-900 mb-4 px-1 flex items-center gap-2">
                        <Users className="h-5 w-5 text-primary-500" />
                        KPIs de Empleados
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {employeeKpis.map((card, i) => (
                            <KpiCard key={card.key} item={card} index={i} />
                        ))}
                    </div>
                </div>

                <div>
                    <h2 className="text-xl font-bold text-primary-900 mb-4 px-1 flex items-center gap-2">
                        <Laptop className="h-5 w-5 text-primary-500" />
                        KPIs de Equipos
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
                        {deviceKpis.map((card, i) => (
                            <KpiCard key={card.key} item={card} index={i} />
                        ))}
                    </div>
                </div>
            </div>

            {/* Detail Modal */}
            {selectedKpi && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 border border-primary-100">
                        <div className="p-4 sm:p-6 border-b border-primary-100 flex justify-between items-start bg-primary-50/30">
                            <div>
                                <h3 className="text-xl sm:text-2xl font-bold text-primary-900 mb-1">
                                    {selectedKpi.title}
                                </h3>
                                <p className="text-sm text-primary-500">{selectedKpi.description}</p>
                            </div>
                            <button
                                onClick={() => setSelectedKpi(null)}
                                className="p-2 text-primary-400 hover:text-primary-700 hover:bg-primary-100 rounded-full transition-colors flex-shrink-0"
                            >
                                <X className="h-6 w-6" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-auto bg-gray-50/50 p-4 sm:p-6 relative">
                            {isLoading && (
                                <div className="absolute inset-0 z-10 bg-white/50 backdrop-blur-sm flex items-center justify-center flex-col gap-3">
                                    <Loader2 className="h-8 w-8 text-primary-600 animate-spin" />
                                    <span className="text-sm font-medium text-primary-600">Loading details...</span>
                                </div>
                            )}

                            {error && (
                                <div className="p-4 text-center text-red-600 bg-red-50 rounded-lg">
                                    {error}
                                </div>
                            )}

                            {detailData && !isLoading && (
                                <div className="bg-white rounded-xl shadow-sm border border-primary-100 overflow-hidden">
                                    {detailData.type === 'employees' ? (
                                        <div className="p-2 sm:p-0">
                                            <EmployeeTable employees={detailData.data} />
                                        </div>
                                    ) : (
                                        <div className="p-2 sm:p-0">
                                            <NinjaTable devices={detailData.data} />
                                        </div>
                                    )}
                                    {detailData.data.length === 0 && (
                                        <div className="p-12 text-center text-primary-400 font-medium">
                                            No records found for this KPI.
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        <div className="p-4 border-t border-primary-100 bg-white flex justify-end gap-3">
                            {detailData && detailData.data.length > 0 && (
                                <button
                                    onClick={exportToCSV}
                                    className="px-4 py-2.5 bg-emerald-50 text-emerald-700 font-medium rounded-xl hover:bg-emerald-100 transition-colors shadow-sm flex items-center gap-2 border border-emerald-200"
                                >
                                    <Download className="h-4 w-4" />
                                    Export Excel / CSV
                                </button>
                            )}
                            <button
                                onClick={() => setSelectedKpi(null)}
                                className="px-5 py-2.5 bg-primary-900 text-white font-medium rounded-xl hover:bg-primary-800 transition-colors shadow-sm"
                            >
                                Close View
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
