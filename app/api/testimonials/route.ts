import { NextRequest, NextResponse } from 'next/server'
import { getAdminTestimonials, createTestimonial } from '@/lib/supabase/queries'
import { revalidatePath } from 'next/cache'


// Rate Limiter nativo compatible con Edge Runtime
// Map<ip, { count, expiresAt }>
const rateLimit = new Map<string, { count: number; expiresAt: number }>()
const RATE_LIMIT_MAX = 1
const RATE_LIMIT_WINDOW = 1000 * 60 * 60 * 24 // 24 horas

function checkRateLimit(ip: string): boolean {
    const now = Date.now()
    const entry = rateLimit.get(ip)

    if (!entry || now > entry.expiresAt) {
        rateLimit.set(ip, { count: 1, expiresAt: now + RATE_LIMIT_WINDOW })
        return true
    }

    if (entry.count >= RATE_LIMIT_MAX) return false

    rateLimit.set(ip, { count: entry.count + 1, expiresAt: entry.expiresAt })
    return true
}

export async function GET() {
    try {
        const testimonials = await getAdminTestimonials()
        return NextResponse.json(testimonials)
    } catch (error) {
        return NextResponse.json({ error: 'Error al obtener testimonios' }, { status: 500 })
    }
}

export async function POST(request: NextRequest) {
    try {
        const ip = request.headers.get('x-forwarded-for') ?? 'unknown'

        if (!checkRateLimit(ip)) {
            return NextResponse.json(
                { error: 'Ya dejaste tu opinión hoy. ¡Gracias! Puedes volver mañana.', code: 'RATE_LIMITED' },
                { status: 429 }
            )
        }

        const body = await request.json()
        const { customer_name, rating, comment, honeypot } = body

        // Silently ignore bots
        if (honeypot) return NextResponse.json({ success: true }, { status: 201 })

        if (!customer_name || !rating || !comment) {
            return NextResponse.json({ error: 'Faltan datos requeridos' }, { status: 400 })
        }

        await createTestimonial({
            customer_name,
            rating: Number(rating),
            comment
        })

        revalidatePath('/', 'layout')

        return NextResponse.json({ success: true }, { status: 201 })
    } catch (error) {
        console.error('Error creating testimonial:', error)
        return NextResponse.json({ error: 'Error al crear testimonio' }, { status: 500 })
    }
}
