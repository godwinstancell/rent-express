'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export interface DashboardData {
    user: {
        firstName: string | null
        lastName: string | null
        email: string | undefined
    }
    lease: {
        id: string
        status: string
        propertyName: string
        unitNumber: string
        rentAmount: string
        endDate: string
        hasActiveLease: boolean
    }
    maintenance: {
        activeCount: number
        lastTicketStatus: string | null
    }
    application: {
        status: string | null
        propertyTitle: string | null
    }
}

export async function getUserDashboardData(): Promise<DashboardData> {
    const supabase = await createClient()

    // 1. Get User
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
        redirect('/login')
    }

    // 2. Get Profile
    const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()

    if (profile?.role === 'admin' || user.email === 'staff@firestart.agency') {
        redirect('/admin/dashboard')
    }

    // 3. Get Active Lease
    const { data: leases } = await supabase
        .from('leases')
        .select(`
      *,
      property:properties(title)
    `)
        .eq('user_id', user.id)
        .eq('is_signed', true) // Assuming signed means active for now
        .order('start_date', { ascending: false })
        .limit(1)

    const activeLease = leases?.[0]

    // 4. Get Maintenance Stats
    const { count: activeTickets } = await supabase
        .from('maintenance_tickets')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id)
        .neq('status', 'resolved')
        .neq('status', 'cancelled')

    // 5. Get Latest Application (if no lease)
    let latestApp = null
    if (!activeLease) {
        const { data: applications } = await supabase
            .from('applications')
            .select(`
        status,
        property:properties(title)
      `)
            .eq('user_id', user.id)
            .order('created_at', { ascending: false })
            .limit(1)

        latestApp = applications?.[0]
    }

    // Format Return Data
    return {
        user: {
            firstName: profile?.first_name || null,
            lastName: profile?.last_name || null,
            email: user.email,
        },
        lease: {
            id: activeLease?.id || '',
            status: activeLease ? 'Active' : 'None',
            propertyName: activeLease?.property?.title || 'No Active Lease',
            unitNumber: 'Unit 402',
            rentAmount: activeLease?.rent_amount ? `$${activeLease.rent_amount.toLocaleString()}` : '$0.00',
            endDate: activeLease?.end_date ? new Date(activeLease.end_date).toLocaleDateString() : 'N/A',
            hasActiveLease: !!activeLease,
        },
        maintenance: {
            activeCount: activeTickets || 0,
            lastTicketStatus: null
        },
        application: {
            status: latestApp?.status || null,
            propertyTitle: (latestApp?.property as any)?.title || (latestApp?.property as any)?.[0]?.title || null
        }
    }
}
