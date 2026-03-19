import { getEmployees } from "@/app/actions/bamboo";
import EmployeeTable from "@/components/EmployeeTable";
import { Suspense } from "react";
import { Search, Users } from "lucide-react";

export default async function EmployeesPage({
    searchParams,
}: {
    searchParams: { q?: string };
}) {
    const query = searchParams.q || "";
    const { data: employees, error } = await getEmployees(query);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="flex items-center gap-2 text-primary-600 mb-1">
                        <Users className="h-5 w-5" />
                        <span className="text-sm font-semibold uppercase tracking-wider">Employee Directory</span>
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight text-primary-900">Bamboo Employees</h1>
                    <p className="mt-2 text-primary-500">View and list organization employees from BambooHR.</p>
                </div>
            </div>

            <div className="rounded-xl border border-primary-100 bg-white p-1 shadow-sm">
                <div className="p-4 flex items-center gap-2 border-b border-primary-50">
                    <Search className="h-5 w-5 text-primary-400" />
                    <form action="/employees" className="flex-1">
                        <input
                            type="text"
                            name="q"
                            defaultValue={query}
                            placeholder="Search by name or email..."
                            className="w-full bg-transparent text-sm focus:outline-none placeholder:text-primary-300"
                        />
                    </form>
                </div>

                <Suspense fallback={<div className="p-8 text-center text-primary-400">Loading employees...</div>}>
                    <EmployeeTable employees={employees || []} />
                </Suspense>

                {error && (
                    <div className="p-4 text-center text-red-500 bg-red-50 text-sm">
                        {error}
                    </div>
                )}

                {!error && (!employees || employees.length === 0) && (
                    <div className="p-12 text-center text-primary-400">
                        No employees found matching your search.
                    </div>
                )}
            </div>
        </div>
    );
}
