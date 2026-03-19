import { getProviderDevice } from "@/app/actions/providers";
import DeleteProviderDeviceButton from "@/components/DeleteProviderDeviceButton";
import { ArrowLeft, Monitor, Calendar, MapPin, Tag, Edit2, Package } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ViewProviderDevicePage({
    params,
}: {
    params: { id: string };
}) {
    const { data: device, error } = await getProviderDevice(parseInt(params.id));

    if (error || !device) {
        notFound();
    }

    const infoBlocks = [
        {
            title: "Hardware & Os",
            items: [
                { label: "OS", value: device.os },
                { label: "OS Manufacturer", value: device.os_manufacturer },
                { label: "OS Name", value: device.os_name },
                { label: "System Manufacturer", value: device.system_manufacturer },
                { label: "System Model", value: device.system_model },
            ]
        },
        {
            title: "Identity & Provider",
            items: [
                { label: "Provider", value: device.provider },
                { label: "Serial Number", value: device.serial_number },
                { label: "System Name", value: device.system_name },
                { label: "Display Name", value: device.display_name },
            ]
        }
    ];

    return (
        <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <Link href="/providers" className="inline-flex items-center gap-2 text-sm text-primary-400 hover:text-primary-900 transition-colors mb-4">
                        <ArrowLeft className="h-4 w-4" />
                        Back to Providers
                    </Link>
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-primary-100 rounded-xl text-primary-600">
                            <Monitor className="h-8 w-8" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight text-primary-900">{device.display_name || device.system_name}</h1>
                            <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-primary-500">
                                <span className="flex items-center gap-1.5 font-mono">
                                    <Tag className="h-4 w-4" />
                                    {device.serial_number}
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <MapPin className="h-4 w-4" />
                                    {device.location || 'No location set'}
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <Calendar className="h-4 w-4" />
                                    Added {device.created ? new Date(device.created).toLocaleDateString() : 'N/A'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <Link href={`/providers/${device.provider_id}`} className="btn btn-secondary flex items-center gap-2">
                        <Edit2 className="h-4 w-4" />
                        Edit
                    </Link>
                    <DeleteProviderDeviceButton id={device.provider_id} />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {infoBlocks.map((block) => (
                    <div key={block.title} className="bg-white rounded-2xl border border-primary-100 shadow-sm overflow-hidden">
                        <div className="px-6 py-4 bg-primary-50/50 border-b border-primary-100">
                            <h2 className="text-sm font-bold uppercase tracking-wider text-primary-900">{block.title}</h2>
                        </div>
                        <div className="p-6 space-y-4">
                            {block.items.map((item) => (
                                <div key={item.label} className="flex justify-between items-center py-2 border-b border-primary-50 last:border-0">
                                    <span className="text-sm font-medium text-primary-400">{item.label}</span>
                                    <span className="text-sm font-semibold text-primary-900">{item.value || '—'}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}

                <div className="md:col-span-2 bg-white rounded-2xl border border-primary-100 shadow-sm overflow-hidden">
                    <div className="px-6 py-4 bg-primary-50/50 border-b border-primary-100 flex items-center gap-2">
                        <Package className="h-4 w-4 text-primary-600" />
                        <h2 className="text-sm font-bold uppercase tracking-wider text-primary-900">Installed Applications</h2>
                    </div>
                    <div className="p-6">
                        {device.installed_apps ? (
                            <div className="text-primary-600 bg-primary-50/50 p-4 rounded-xl whitespace-pre-wrap font-mono text-sm">
                                {device.installed_apps}
                            </div>
                        ) : (
                            <p className="text-sm text-primary-400 italic text-center py-8">No applications recorded for this device.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
