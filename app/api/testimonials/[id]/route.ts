import { NextRequest, NextResponse } from 'next/server'
import { updateTestimonial, deleteTestimonial } from '@/lib/supabase/queries'
import { revalidatePath } from 'next/cache'

export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params
        const body = await request.json()
        const result = await updateTestimonial(id, body)

        revalidatePath('/', 'layout')

        return NextResponse.json(result)
    } catch (error) {
        return NextResponse.json({ error: 'Error al actualizar testimonio' }, { status: 500 })
    }
}

export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params
        await deleteTestimonial(id)

        revalidatePath('/', 'layout')

        return NextResponse.json({ success: true })
    } catch (error) {
        return NextResponse.json({ error: 'Error al eliminar testimonio' }, { status: 500 })
    }
}
