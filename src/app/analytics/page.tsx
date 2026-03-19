import { getConnectionAnalytics } from "@/app/actions/analytics";
import AnalyticsClient from "./AnalyticsClient";
import { AlertCircle } from "lucide-react";

export default async function AnalyticsPage() {
    const res = await getConnectionAnalytics();

    if (res.error || !res.data) {
        return (
            <div className="p-8 text-center bg-red-50 border border-red-100 rounded-2xl text-red-600">
                <AlertCircle className="h-12 w-12 mx-auto mb-4" />
                <h2 className="text-xl font-bold">Error loading analytics</h2>
                <p>{res.error || 'No data found'}</p>
            </div>
        );
    }

    return <AnalyticsClient data={res.data} />;
}
