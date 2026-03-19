'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import {
    ChevronRight,
    ArrowUpDown,
    Monitor,
    Edit2,
} from 'lucide-react'
import { clsx } from 'clsx'

export default function ProviderTable({ devices }: { devices: any[] }) {
    const [sortKey, setSortKey] = useState('created')
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')

    const sortedDevices = useMemo(() => {
        return [...devices].sort((a, b) => {
            const valA = a[sortKey] || ''
            const valB = b[sortKey] || ''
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
                        <SortHeader label="Serial Number" sortKey="serial_number" />
                        <SortHeader label="Provider" sortKey="provider" />
                        <SortHeader label="OS" sortKey="os" />
                        <SortHeader label="Location" sortKey="location" />
                        <th className="px-6 py-4 text-right"></th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-primary-50 bg-white">
                    {sortedDevices.map((device) => {
                        return (
                            <tr key={device.provider_id} className="group hover:bg-primary-50/30 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-primary-50 rounded-lg text-primary-600">
                                            <Monitor className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <div className="font-semibold text-primary-900">{device.display_name || device.system_name}</div>
                                            <div className="text-xs text-primary-400">{device.system_model || 'Unknown Model'}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-primary-600 font-mono text-xs">{device.serial_number}</td>
                                <td className="px-6 py-4 text-primary-500">{device.provider || 'N/A'}</td>
                                <td className="px-6 py-4 text-primary-500">
                                    <div className="text-xs">
                                        <div>{device.os}</div>
                                        <div className="text-primary-300">{device.os_name}</div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-primary-500">{device.location || 'N/A'}</td>
                                <td className="px-6 py-4 text-right space-x-2">
                                    <Link
                                        href={`/providers/${device.provider_id}`}
                                        className="inline-flex items-center gap-1 text-primary-400 hover:text-primary-600 font-medium whitespace-nowrap"
                                    >
                                        <Edit2 className="h-4 w-4" />
                                        Edit
                                    </Link>
                                    <Link
                                        href={`/providers/${device.provider_id}/view`}
                                        className="inline-flex items-center gap-1 text-primary-400 hover:text-primary-900 font-medium whitespace-nowrap"
                                    >
                                        Details
                                        <ChevronRight className="h-4 w-4" />
                                    </Link>
                                </td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    )
}
