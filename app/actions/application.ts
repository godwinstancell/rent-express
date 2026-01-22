'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function submitApplication(formData: FormData) {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
        return { error: 'Unauthorized' }
    }

    const propertyId = formData.get('propertyId') as string
    const income = formData.get('annualIncome') as string
    // Add other fields as needed from the multistep form

    if (!propertyId || !income) {
        return { error: 'Missing required fields' }
    }

    try {
        // Handle Documents
        // Similar upload logic as maintenance
        // ... 

        const { error } = await supabase
            .from('applications')
            .insert({
                user_id: user.id,
                property_id: propertyId,
                status: 'pending',
                income: parseFloat(income),
                // documents: ...
            })

        if (error) {
            console.error(error)
            return { error: 'Submission failed' }
        }

        return { success: true }

    } catch (err) {
        return { error: 'Internal Error' }
    }
}
