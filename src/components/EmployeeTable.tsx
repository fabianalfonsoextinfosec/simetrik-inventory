'use client'

import { useState, useMemo } from 'react'
import {
    ArrowUpDown,
    User,
    Mail,
    Phone,
    MapPin,
    Briefcase,
    Laptop,
    Activity,
    Calendar,
    X
} from 'lucide-react'
import { clsx } from 'clsx'

export default function EmployeeTable({ employees }: { employees: any[] }) {
    const [sortKey, setSortKey] = useState('display_name')
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc')
    const [selectedDevice, setSelectedDevice] = useState<any | null>(null)

    const sortedEmployees = useMemo(() => {
        return [...employees].sort((a, b) => {
            const valA = String(a[sortKey] || '').toLowerCase()
            const valB = String(b[sortKey] || '').toLowerCase()
            if (valA < valB) return sortOrder === 'asc' ? -1 : 1
            if (valA > valB) return sortOrder === 'asc' ? 1 : -1
            return 0
        })
    }, [employees, sortKey, sortOrder])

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
                        <SortHeader label="Employee" sortKey="display_name" />
                        <SortHeader label="Job Title" sortKey="job_title" />
                        <SortHeader label="Department" sortKey="department" />
                        <SortHeader label="Location" sortKey="location" />
                        <SortHeader label="Ninja Serials" sortKey="ninja_serials" />
                        <SortHeader label="Contact" sortKey="work_email" />
                    </tr>
                </thead>
                <tbody className="divide-y divide-primary-50 bg-white">
                    {sortedEmployees.map((employee) => (
                        <tr key={employee.id} className="group hover:bg-primary-50/30 transition-colors">
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-primary-100 rounded-lg text-primary-600">
                                        <User className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <div className="font-semibold text-primary-900">{employee.display_name}</div>
                                        <div className="text-xs text-primary-400">ID: {employee.id}</div>
                                    </div>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-primary-600 italic flex items-center gap-1">
                                <Briefcase className="h-3 w-3 text-primary-400" />
                                {employee.job_title || 'N/A'}
                            </td>
                            <td className="px-6 py-4 text-primary-500">{employee.department || 'N/A'}</td>
                            <td className="px-6 py-4 text-primary-500">
                                <div className="flex items-center gap-1">
                                    <MapPin className="h-3 w-3 text-primary-400" />
                                    {employee.location || 'N/A'}
                                </div>
                            </td>
                            <td className="px-6 py-4 text-primary-500">
                                {employee.ninja_devices && employee.ninja_devices.length > 0 ? (
                                    <div className="flex flex-wrap gap-2">
                                        {employee.ninja_devices.map((device: any) => (
                                            <button
                                                key={device.ninja_id}
                                                onClick={() => setSelectedDevice(device)}
                                                className="hover:underline text-indigo-600 bg-indigo-50 px-2 py-1 rounded text-xs font-mono font-medium transition-colors hover:bg-indigo-100"
                                            >
                                                {device.serial_number || 'Unknown'}
                                            </button>
                                        ))}
                                    </div>
                                ) : 'N/A'}
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex flex-col gap-1">
                                    <div className="flex items-center gap-1 text-primary-500">
                                        <Mail className="h-3 w-3" />
                                        {employee.work_email || 'N/A'}
                                    </div>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {selectedDevice && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden border border-primary-100 animate-in zoom-in-95 duration-200">
                        <div className="p-4 border-b border-primary-50 flex justify-between items-center bg-indigo-50/30">
                            <h3 className="text-lg font-semibold text-primary-900 flex items-center gap-2">
                                <div className="p-1.5 bg-indigo-100 text-indigo-600 rounded-md">
                                    <Laptop className="h-4 w-4" />
                                </div>
                                Ninja Device Details
                            </h3>
                            <button onClick={() => setSelectedDevice(null)} className="text-primary-400 hover:text-primary-600 transition-colors p-1 rounded-full hover:bg-primary-50">
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <div className="p-6">
                            <div className="grid grid-cols-2 gap-y-6 gap-x-4 text-sm">
                                <div>
                                    <span className="block text-primary-400 text-xs uppercase tracking-wider mb-1">Device Name</span>
                                    <span className="font-medium text-primary-900">{selectedDevice.display_name || 'N/A'}</span>
                                </div>
                                <div>
                                    <span className="block text-primary-400 text-xs uppercase tracking-wider mb-1">Serial Number</span>
                                    <span className="font-mono font-medium text-primary-900 bg-primary-50 px-1.5 py-0.5 rounded">{selectedDevice.serial_number || 'N/A'}</span>
                                </div>
                                <div>
                                    <span className="block text-primary-400 text-xs uppercase tracking-wider mb-1">System Name</span>
                                    <span className="font-medium text-primary-700">{selectedDevice.system_name || 'N/A'}</span>
                                </div>
                                <div>
                                    <span className="block text-primary-400 text-xs uppercase tracking-wider mb-1">Operating System</span>
                                    <span className="font-medium text-primary-700">{selectedDevice.os_name || 'N/A'}</span>
                                </div>
                                <div>
                                    <span className="block text-primary-400 text-xs uppercase tracking-wider mb-1">Status</span>
                                    <span className={clsx(
                                        "inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium",
                                        selectedDevice.offline ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-700"
                                    )}>
                                        <Activity className="h-3 w-3" />
                                        {selectedDevice.offline ? 'Offline' : 'Online'}
                                    </span>
                                </div>
                                <div>
                                    <span className="block text-primary-400 text-xs uppercase tracking-wider mb-1">Last Contact</span>
                                    <div className="flex items-center gap-1 text-primary-700 font-medium whitespace-nowrap">
                                        <Calendar className="h-3 w-3 text-primary-400" />
                                        {selectedDevice.last_contact ? new Date(selectedDevice.last_contact).toLocaleString() : 'N/A'}
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="p-4 bg-primary-50/50 text-right border-t border-primary-50">
                            <button
                                onClick={() => setSelectedDevice(null)}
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
