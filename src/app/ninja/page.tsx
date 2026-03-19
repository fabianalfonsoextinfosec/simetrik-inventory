import { getNinjaDevices } from "@/app/actions/ninja";
import NinjaTable from "@/components/NinjaTable";
import { Suspense } from "react";
import { Search, ShieldCheck } from "lucide-react";

export default async function NinjaPage({
    searchParams,
}: {
    searchParams: { q?: string };
}) {
    const query = searchParams.q || "";
    const { data: devices, error } = await getNinjaDevices(query);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="flex items-center gap-2 text-indigo-600 mb-1">
                        <ShieldCheck className="h-5 w-5" />
                        <span className="text-sm font-semibold uppercase tracking-wider">Device Management</span>
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight text-primary-900">Total inventory by Ninja</h1>
                    <p className="mt-2 text-primary-500">Inventory of devices managed via NinjaOne RMM.</p>
                </div>
            </div>

            <div className="rounded-xl border border-primary-100 bg-white p-1 shadow-sm">
                <div className="p-4 flex items-center gap-2 border-b border-primary-50">
                    <Search className="h-5 w-5 text-primary-400" />
                    <form action="/ninja" className="flex-1">
                        <input
                            type="text"
                            name="q"
                            defaultValue={query}
                            placeholder="Search by name, serial or system..."
                            className="w-full bg-transparent text-sm focus:outline-none placeholder:text-primary-300"
                        />
                    </form>
                </div>

                <Suspense fallback={<div className="p-8 text-center text-primary-400">Loading ninja devices...</div>}>
                    <NinjaTable devices={devices || []} />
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
