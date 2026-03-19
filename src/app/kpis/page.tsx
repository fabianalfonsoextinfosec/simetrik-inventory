import { getKPIs } from "@/app/actions/kpis";
import KPIsClient from "./KPIsClient";
import { AlertTriangle } from "lucide-react";

export default async function KPIsPage() {
    const { data: kpis, error } = await getKPIs();

    if (error || !kpis) {
        return (
            <div className="p-8 text-center bg-red-50 border border-red-100 rounded-2xl text-red-600">
                <AlertTriangle className="h-12 w-12 mx-auto mb-4" />
                <h2 className="text-xl font-bold">Error loading KPIs</h2>
                <p>{error || 'No data found'}</p>
            </div>
        );
    }

    return <KPIsClient kpis={kpis} />;
}
