import ProviderForm from "@/components/ProviderForm";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NewProviderDevicePage() {
    return (
        <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-top-4 duration-500">
            <div>
                <Link href="/providers" className="inline-flex items-center gap-2 text-sm text-primary-400 hover:text-primary-900 transition-colors mb-4">
                    <ArrowLeft className="h-4 w-4" />
                    Back to Vendors
                </Link>
                <h1 className="text-3xl font-bold tracking-tight text-primary-900">Add Vendor Device</h1>
                <p className="mt-2 text-primary-500">Register a new device from an external vendor.</p>
            </div>

            <ProviderForm />
        </div>
    );
}
