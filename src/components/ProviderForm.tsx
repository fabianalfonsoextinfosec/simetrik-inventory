'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { upsertProviderDevice } from '@/app/actions/providers'
import { Save, X, Plus } from 'lucide-react'

export default function ProviderForm({ initialData }: { initialData?: any }) {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    async function handleSubmit(formData: FormData) {
        setLoading(true)
        setError(null)

        const data: any = {}
        formData.forEach((value, key) => {
            data[key] = value || null
        })

        if (initialData?.provider_id) {
            data.provider_id = initialData.provider_id
        }

        const result = await upsertProviderDevice(data)

        if (result.error) {
            setError(result.error)
            setLoading(false)
        } else {
            router.push('/providers')
            router.refresh()
        }
    }

    return (
        <form action={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in slide-in-from-bottom-4 duration-500">
            {/* Basic Info */}
            <div className="space-y-4 p-6 bg-white rounded-xl border border-primary-100 shadow-sm">
                <h2 className="text-sm font-bold uppercase tracking-wider text-primary-400">Basic Information</h2>
                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-medium text-primary-600 mb-1">Vendor Name</label>
                        <input name="provider" defaultValue={initialData?.provider} placeholder="ALCOM, Lycan..." className="input-field" />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-primary-600 mb-1">Serial Number</label>
                        <input name="serial_number" defaultValue={initialData?.serial_number} placeholder="SN-XXXXXX" className="input-field" />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-primary-600 mb-1">Display Name</label>
                        <input name="display_name" defaultValue={initialData?.display_name} placeholder="Workstation-01" className="input-field" />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-primary-600 mb-1">System Name</label>
                        <input name="system_name" defaultValue={initialData?.system_name} placeholder="LAPTOP-ABC123" className="input-field" />
                    </div>
                </div>
            </div>

            {/* Hardware & OS */}
            <div className="space-y-4 p-6 bg-white rounded-xl border border-primary-100 shadow-sm">
                <h2 className="text-sm font-bold uppercase tracking-wider text-primary-400">Hardware & OS</h2>
                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-medium text-primary-600 mb-1">OS</label>
                            <input name="os" defaultValue={initialData?.os} placeholder="Windows 11" className="input-field" />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-primary-600 mb-1">OS Manufacturer</label>
                            <input name="os_manufacturer" defaultValue={initialData?.os_manufacturer} placeholder="Microsoft" className="input-field" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-primary-600 mb-1">OS Name</label>
                        <input name="os_name" defaultValue={initialData?.os_name} placeholder="Windows 11 Pro" className="input-field" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-medium text-primary-600 mb-1">System Manufacturer</label>
                            <input name="system_manufacturer" defaultValue={initialData?.system_manufacturer} placeholder="Dell Inc." className="input-field" />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-primary-600 mb-1">System Model</label>
                            <input name="system_model" defaultValue={initialData?.system_model} placeholder="Latitude 5420" className="input-field" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Location & Apps */}
            <div className="md:col-span-2 space-y-4 p-6 bg-white rounded-xl border border-primary-100 shadow-sm">
                <h2 className="text-sm font-bold uppercase tracking-wider text-primary-400">Location & Applications</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-xs font-medium text-primary-600 mb-1">Location</label>
                        <input name="location" defaultValue={initialData?.location} placeholder="Office - Room 101" className="input-field" />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-primary-600 mb-1">Installed Apps (Text)</label>
                        <textarea
                            name="installed_apps"
                            defaultValue={initialData?.installed_apps}
                            placeholder="List installed applications here..."
                            className="input-field min-h-[100px]"
                        />
                    </div>
                </div>
            </div>

            {error && (
                <div className="md:col-span-2 p-4 bg-red-50 border border-red-100 text-red-600 rounded-lg text-sm font-medium">
                    {error}
                </div>
            )}

            <div className="md:col-span-2 flex items-center justify-end gap-3 pt-4 border-t border-primary-100">
                <button type="button" onClick={() => router.back()} className="btn btn-secondary">
                    Cancel
                </button>
                <button type="submit" disabled={loading} className="btn btn-primary flex items-center gap-2 disabled:opacity-50">
                    <Save className="h-4 w-4" />
                    {loading ? 'Saving...' : 'Save Provider Device'}
                </button>
            </div>
        </form>
    )
}
