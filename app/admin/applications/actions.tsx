'use client'

import { Button } from "@/components/ui/button"
import { Check, X } from "lucide-react"
import { updateApplicationStatus } from "@/app/actions/admin"
import { useState } from "react"

export function ApplicationActions({ id }: { id: string }) {
    const [isLoading, setIsLoading] = useState(false)

    async function handleAction(status: 'approved' | 'rejected') {
        if (!confirm(`Are you sure you want to ${status} this application?`)) return
        setIsLoading(true)
        const result = await updateApplicationStatus(id, status)
        setIsLoading(false)
        if (result?.error) {
            alert(result.error)
        }
    }

    return (
        <div className="flex justify-end gap-2">
            <Button
                size="sm"
                variant="outline"
                className="text-green-600 hover:text-green-700 hover:bg-green-50 border-green-200"
                onClick={() => handleAction('approved')}
                disabled={isLoading}
            >
                <Check size={16} className="mr-1" /> Approve
            </Button>
            <Button
                size="sm"
                variant="outline"
                className="text-red-500 hover:text-red-600 hover:bg-red-50 border-red-200"
                onClick={() => handleAction('rejected')}
                disabled={isLoading}
            >
                <X size={16} className="mr-1" /> Reject
            </Button>
        </div>
    )
}
