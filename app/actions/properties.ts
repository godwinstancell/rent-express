'use server'

import { createClient } from '@/lib/supabase/server'

export interface PropertyFilter {
    minPrice?: number
    maxPrice?: number
    beds?: number
    city?: string
}

export async function getProperties(filters?: PropertyFilter) {
    const supabase = await createClient()

    let query = supabase
        .from('properties')
        .select('*')
        .eq('status', 'available')

    if (filters?.city) {
        query = query.ilike('city', `%${filters.city}%`)
    }
    if (filters?.minPrice) {
        query = query.gte('price', filters.minPrice)
    }
    if (filters?.maxPrice) {
        query = query.lte('price', filters.maxPrice)
    }
    if (filters?.beds) {
        query = query.gte('bedrooms', filters.beds)
    }

    const { data, error } = await query

    if (error) {
        console.error('Error fetching properties:', error)
        return []
    }

    return data.map((prop) => ({
        id: prop.id,
        title: prop.title,
        price: `$${prop.price.toLocaleString()}`,
        location: `${prop.address}, ${prop.city}`,
        beds: prop.bedrooms,
        baths: prop.bathrooms,
        sqft: prop.sqft,
        imageUrl: prop.images?.[0] || '/placeholder-house.jpg', // Fallback image
        featured: false, // Default for now
    }))
}

export async function getProperty(slug: string) {
    // Using ID as slug for now, or we can add a slug column later
    const supabase = await createClient()
    const { data, error } = await supabase
        .from('properties')
        .select('*')
        .eq('id', slug)
        .single()

    if (error) return null

    return {
        ...data,
        priceFormatted: `$${data.price.toLocaleString()}`,
        location: `${data.address}, ${data.city}`,
        imageUrl: data.images?.[0] || '/placeholder-house.jpg',
    }
}
