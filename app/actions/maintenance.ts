'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function createMaintenanceTicket(formData: FormData) {
    const supabase = await createClient()

    // Authenticate
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
        return { error: 'Unauthorized' }
    }

    // Validate inputs
    const category = formData.get('category') as string
    const urgency = formData.get('urgency') as string
    const location = formData.get('location') as string
    const description = formData.get('description') as string
    const accessInstruction = formData.get('access_instruction') as string
    const images = formData.getAll('images') as File[]

    if (!category || !urgency || !location || !description) {
        return { error: 'Missing required fields' }
    }

    try {
        const imageUrls: string[] = []

        // Upload images if any
        if (images.length > 0) {
            for (const image of images) {
                if (image.size === 0) continue

                const fileExt = image.name.split('.').pop()
                const fileName = `${user.id}/${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`

                const { error: uploadError } = await supabase.storage
                    .from('maintenance-uploads')
                    .upload(fileName, image)

                if (uploadError) {
                    console.error('Image upload failed:', uploadError)
                    continue
                }

                imageUrls.push(fileName)
            }
        }

        // Insert Ticket
        // Note: We need a property_id. For now, since we haven't linked users to properties via tables yet (except lease),
        // we'll try to find an active lease. If not, we might fail or insert null if schema allows.
        // The schema created in Section 2 has property_id as UUID NOT NULL.
        // We need to fetch the user's property_id.

        const { data: lease } = await supabase
            .from('leases')
            .select('property_id')
            .eq('user_id', user.id)
            .eq('is_signed', true)
            .single()

        if (!lease) {
            // Fallback for development/testing if no lease exists:
            // You might want to handle this gracefully or ensure test user has a lease.
            // For now, returning error.
            return { error: 'No active lease found. Cannot submit maintenance request.' }
        }

        const { error: insertError } = await supabase
            .from('maintenance_tickets')
            .insert({
                user_id: user.id,
                property_id: lease.property_id,
                issue_description: `[${category}] ${location}: ${description}`,
                priority: urgency,
                status: 'open',
                photos: imageUrls // Assuming schema has text[] for photos, or jsonb
            })

        if (insertError) {
            console.error('DB Insert Error:', insertError)
            return { error: 'Failed to create ticket' }
        }

        revalidatePath('/dashboard')
        return { success: true }

    } catch (err) {
        console.error('Server Action Error:', err)
        return { error: 'Internal Server Error' }
    }
}
