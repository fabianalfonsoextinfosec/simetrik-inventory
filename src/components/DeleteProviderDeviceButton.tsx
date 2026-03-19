'use client'

import { Trash2 } from "lucide-react"
import { deleteProviderDevice } from "@/app/actions/providers"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function DeleteProviderDeviceButton({ id }: { id: number }) {
    const router = useRouter()
    const [isDeleting, setIsDeleting] = useState(false)

    const handleDelete = async () => {
        if (!confirm('Are you sure you want to delete this provider device?')) return

        setIsDeleting(true)
        const result = await deleteProviderDevice(id)

        if (result.success) {
            router.push('/providers')
            router.refresh()
        } else {
            alert('Failed to delete device')
            setIsDeleting(false)
        }
    }

    return (
        <button
            type="button"
            disabled={isDeleting}
            onClick={handleDelete}
            className="btn btn-danger flex items-center gap-2 disabled:opacity-50"
        >
            <Trash2 className="h-4 w-4" />
            {isDeleting ? 'Deleting...' : 'Delete Device'}
        </button>
    )
}
