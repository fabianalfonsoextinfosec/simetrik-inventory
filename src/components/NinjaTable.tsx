'use client'

import { useState, useMemo } from 'react'
import {
    ArrowUpDown,
    Laptop,
    Shield,
    Activity,
    Calendar,
    User,
    Mail,
    Phone,
    MapPin,
    Briefcase,
    X
} from 'lucide-react'
import { clsx } from 'clsx'

export default function NinjaTable({ devices }: { devices: any[] }) {
    const [sortKey, setSortKey] = useState('last_contact')
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')
    const [selectedEmployee, setSelectedEmployee] = useState<any | null>(null)

    const sortedDevices = useMemo(() => {
        return [...devices].sort((a, b) => {
            const valA = a[sortKey] ?? ''
            const valB = b[sortKey] ?? ''
            if (valA < valB) return sortOrder === 'asc' ? -1 : 1
            if (valA > valB) return sortOrder === 'asc' ? 1 : -1
            return 0
        })
    }, [devices, sortKey, sortOrder])

    const toggleSort = (key: string) => {
        if (sortKey === key) {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
        } else {
            setSortKey(key)
            setSortOrder('asc')
        }
    }

    const SortHeader = ({ label, sortKey: key }: { label: string, sortKey: string }) => (
        <th
            className="px-6 py-4 text-left text-xs font-semibold text-primary-500 uppercase tracking-wider cursor-pointer hover:text-primary-900 group"
            onClick={() => toggleSort(key)}
        >
            <div className="flex items-center gap-1">
                {label}
                <ArrowUpDown className={clsx("h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity", sortKey === key && "opacity-100")} />
            </div>
        </th>
    )

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-sm">
                <thead>
                    <tr className="bg-primary-50/50">
                        <SortHeader label="Device" sortKey="display_name" />
                        <SortHeader label="Technical Info" sortKey="system_name" />
                        <SortHeader label="Employee" sortKey="bamboo_employee_id" />
                        <SortHeader label="Status" sortKey="offline" />
                        <SortHeader label="Last Contact" sortKey="last_contact" />
                    </tr>
                </thead>
                <tbody className="divide-y divide-primary-50 bg-white">
                    {sortedDevices.map((device) => (
                        <tr key={String(device.ninja_id)} className="group hover:bg-primary-50/30 transition-colors">
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                                        <Laptop className="h-5 w-5" />
                                    </div>
                                    <div className="space-y-0.5">
                                        <div className="text-xs text-primary-400">Name: <span className="font-semibold text-primary-900 text-sm">{device.display_name}</span></div>
                                        <div className="text-xs text-primary-400">Serial: <span className="font-mono text-primary-600">{device.serial_number}</span></div>
                                    </div>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <div className="text-xs space-y-1">
                                    <div className="text-primary-600 font-medium">{device.system_name}</div>
                                    <div className="text-primary-400">{device.os_name}</div>
                                    {device.security_tools_installed && (
                                        <div className="flex items-center gap-1 text-emerald-600">
                                            <Shield className="h-3 w-3" />
                                            Secured
                                        </div>
                                    )}
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                {device.employee ? (
                                    <button
                                        onClick={() => setSelectedEmployee(device.employee)}
                                        className="flex items-center gap-2 hover:bg-primary-50 px-2 py-1.5 rounded-lg transition-colors text-left w-full group/btn"
                                    >
                                        <div className="h-6 w-6 rounded-full bg-primary-100 flex items-center justify-center text-[10px] text-primary-600 font-bold group-hover/btn:bg-primary-200 transition-colors">
                                            {device.employee.display_name?.[0]}
                                        </div>
                                        <span className="text-primary-700 group-hover/btn:text-primary-900 font-medium">{device.employee.display_name}</span>
                                    </button>
                                ) : (
                                    <span className="text-primary-300 italic text-xs px-2">Unassigned</span>
                                )}
                            </td>
                            <td className="px-6 py-4">
                                <span className={clsx(
                                    "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border",
                                    device.offline
                                        ? "bg-red-50 text-red-700 border-red-100"
                                        : "bg-emerald-50 text-emerald-700 border-emerald-100"
                                )}>
                                    <Activity className="h-3 w-3" />
                                    {device.offline ? 'Offline' : 'Online'}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-primary-400 text-xs">
                                <div className="flex items-center gap-1">
                                    <Calendar className="h-3 w-3" />
                                    {device.last_contact ? new Date(device.last_contact).toLocaleString() : 'Never'}
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {selectedEmployee && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden border border-primary-100 animate-in zoom-in-95 duration-200">
                        <div className="p-4 border-b border-primary-50 flex justify-between items-center bg-primary-50/50">
                            <h3 className="text-lg font-semibold text-primary-900 flex items-center gap-2">
                                <div className="p-1.5 bg-primary-100 text-primary-600 rounded-md">
                                    <User className="h-4 w-4" />
                                </div>
                                Employee Information
                            </h3>
                            <button onClick={() => setSelectedEmployee(null)} className="text-primary-400 hover:text-primary-600 transition-colors p-1 rounded-full hover:bg-primary-50">
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <div className="p-6">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="h-16 w-16 rounded-full bg-primary-100 flex items-center justify-center text-2xl text-primary-600 font-bold shadow-sm">
                                    {selectedEmployee.display_name?.[0]}
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-primary-900">{selectedEmployee.display_name}</h4>
                                    <p className="text-primary-500 font-medium flex items-center gap-1.5 mt-1 text-sm">
                                        <Briefcase className="h-3.5 w-3.5" />
                                        {selectedEmployee.job_title || 'No Title'}
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-y-6 gap-x-4 text-sm mt-6 border-t border-primary-50 pt-6">
                                <div>
                                    <span className="block text-primary-400 text-xs uppercase tracking-wider mb-1">Department</span>
                                    <span className="font-medium text-primary-800">{selectedEmployee.department || 'N/A'}</span>
                                </div>
                                <div>
                                    <span className="block text-primary-400 text-xs uppercase tracking-wider mb-1">Email</span>
                                    <a href={`mailto:${selectedEmployee.work_email}`} className="font-medium text-indigo-600 hover:underline flex items-center gap-1">
                                        <Mail className="h-3 w-3" />
                                        {selectedEmployee.work_email || 'N/A'}
                                    </a>
                                </div>
                                <div>
                                    <span className="block text-primary-400 text-xs uppercase tracking-wider mb-1">Location</span>
                                    <span className="font-medium text-primary-800 flex items-center gap-1">
                                        <MapPin className="h-3 w-3 text-primary-400" />
                                        {selectedEmployee.location || 'N/A'}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="p-4 bg-primary-50/50 text-right border-t border-primary-50">
                            <button
                                onClick={() => setSelectedEmployee(null)}
                                className="px-4 py-2 bg-white border border-primary-200 text-primary-700 rounded-lg hover:bg-primary-50 transition-colors font-medium text-sm shadow-sm"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
