import React from 'react'
import { getAdminTestimonials } from '@/lib/supabase/queries'
import TestimonialsList from './testimonials-list'

export default async function TestimonialsAdminPage() {
    const testimonials = await getAdminTestimonials()

    return (
        <div className="space-y-12 pb-24">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-5xl font-serif text-[#4B2C20] font-black tracking-tighter">Testimonios</h1>
                    <p className="text-[#4B2C20]/60 text-base mt-2 font-medium italic">Modere las opiniones de sus queridos comensales</p>
                </div>
            </div>

            <TestimonialsList initialTestimonials={testimonials} />
        </div>
    )
}
