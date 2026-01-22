'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export interface AdminStats {
    occupancyRate: number
    occupancyChange: number
    activeProperties: number
    totalProperties: number
    pendingApplications: number
    urgentApplications: number
    revenueMTD: number
    openMaintenance: number
    urgentMaintenance: number
}

// Helper to check admin role (simplified for now)
async function requireAdmin() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('Unauthorized')

    // In real app, check 'profiles' role == 'admin'
    // const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
    // if (profile?.role !== 'admin') throw new Error('Forbidden')
    return { supabase, user }
}

export async function getAdminStats(): Promise<AdminStats> {
    const { supabase } = await requireAdmin()

    // 1. Properties & Occupancy
    const { count: totalProps } = await supabase.from('properties').select('*', { count: 'exact', head: true })

    // Assuming 'status' = 'occupied' exists, or derived from leases
    const { count: occupiedProps } = await supabase.from('properties').select('*', { count: 'exact', head: true }).eq('status', 'occupied')

    const occupancyRate = totalProps ? Math.round((occupiedProps || 0) / totalProps * 100) : 0

    // 2. Pending Apps
    const { count: pendingApps } = await supabase.from('applications').select('*', { count: 'exact', head: true }).eq('status', 'pending')

    // 3. Maintenance
    const { count: openMaint } = await supabase.from('maintenance_tickets').select('*', { count: 'exact', head: true }).neq('status', 'resolved')
    const { count: urgentMaint } = await supabase.from('maintenance_tickets').select('*', { count: 'exact', head: true }).eq('priority', 'emergency').neq('status', 'resolved')

    return {
        occupancyRate,
        occupancyChange: 2.4, // Mock delta for now
        activeProperties: occupiedProps || 0,
        totalProperties: totalProps || 0,
        pendingApplications: pendingApps || 0,
        urgentApplications: 0, // Need 'urgent' flag in apps or logic
        revenueMTD: 142500, // Mock revenue, requires leases & payments logic
        openMaintenance: openMaint || 0,
        urgentMaintenance: urgentMaint || 0
    }
}

export async function getAdminProperties() {
    const { supabase } = await requireAdmin()
    const { data } = await supabase.from('properties').select('*').order('created_at', { ascending: false })
    return data || []
}

export async function createProperty(formData: FormData) {
    const { supabase } = await requireAdmin()

    const title = formData.get('title') as string
    const address = formData.get('address') as string
    const price = parseFloat(formData.get('price') as string)
    const beds = parseFloat(formData.get('beds') as string)
    const baths = parseFloat(formData.get('baths') as string)
    const sqft = parseFloat(formData.get('sqft') as string)
    const description = formData.get('description') as string
    const city = formData.get('city') as string
    const imageFile = formData.get('image') as File

    let imageUrl = null

    if (imageFile && imageFile.size > 0) {
        const fileName = `prop-${Date.now()}-${Math.random().toString(36).substring(7)}.${imageFile.name.split('.').pop()}`
        const { error: uploadError } = await supabase.storage.from('property-images').upload(fileName, imageFile)

        if (!uploadError) {
            imageUrl = supabase.storage.from('property-images').getPublicUrl(fileName).data.publicUrl
        }
    }

    const { error } = await supabase.from('properties').insert({
        title,
        address,
        price,
        beds,
        baths,
        sqft,
        description,
        city,
        images: imageUrl ? [imageUrl] : [],
        status: 'available',
        amenities: {} // Default empty
    })

    if (error) return { error: error.message }
    revalidatePath('/admin/properties')
    return { success: true }
}

export async function getAdminApplications() {
    const { supabase } = await requireAdmin()
    const { data } = await supabase.from('applications').select(`
    *,
    user:profiles(first_name, last_name, email),
    property:properties(title, address)
  `).eq('status', 'pending')

    return data || []
}

export async function updateApplicationStatus(id: string, status: 'approved' | 'rejected') {
    const { supabase } = await requireAdmin()

    const { error } = await supabase.from('applications').update({ status }).eq('id', id)

    if (error) return { error: error.message }
    revalidatePath('/admin/applications')
    return { success: true }
}
