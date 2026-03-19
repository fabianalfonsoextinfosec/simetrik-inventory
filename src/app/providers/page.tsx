import { getProviderDevices } from "@/app/actions/providers";
import ProviderTable from "@/components/ProviderTable";
import { Suspense } from "react";
import { Search, Server, Plus } from "lucide-react";
import Link from "next/link";

export default async function ProvidersPage({
    searchParams,
}: {
    searchParams: { q?: string };
}) {
    const query = searchParams.q || "";
    const { data: devices, error } = await getProviderDevices(query);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="flex items-center gap-2 text-primary-600 mb-1">
                        <Server className="h-5 w-5" />
                        <span className="text-sm font-semibold uppercase tracking-wider">Inventory Management</span>
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight text-primary-900">Vendors Database</h1>
                    <p className="mt-2 text-primary-500">Manage and track computer hardware from various vendors.</p>
                </div>
                <Link href="/providers/new" className="btn btn-primary flex items-center gap-2">
                    <Plus className="h-4 w-4" />
                    Add Vendor Device
                </Link>
            </div>

            <div className="rounded-xl border border-primary-100 bg-white p-1 shadow-sm">
                <div className="p-4 flex items-center gap-2 border-b border-primary-50">
                    <Search className="h-5 w-5 text-primary-400" />
                    <form action="/providers" className="flex-1">
                        <input
                            type="text"
                            name="q"
                            defaultValue={query}
                            placeholder="Filter by serial, display name or system..."
                            className="w-full bg-transparent text-sm focus:outline-none placeholder:text-primary-300"
                        />
                    </form>
                </div>

                <Suspense fallback={<div className="p-8 text-center text-primary-400">Loading vendor devices...</div>}>
                    <ProviderTable devices={devices || []} />
                </Suspense>

                {error && (
                    <div className="p-4 text-center text-red-500 bg-red-50 text-sm">
                        {error}
                    </div>
                )}

                {!error && (!devices || devices.length === 0) && (
                    <div className="p-12 text-center text-primary-400">
                        No devices found matching your search.
                    </div>
                )}
            </div>
        </div>
    );
}
