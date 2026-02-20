import { NextRequest, NextResponse } from 'next/server'
import { updateMenuItem, deleteMenuItem, getMenuItemById } from '@/lib/supabase/queries'
import { menuItemSchema } from '@/lib/cms/validations'
import { revalidatePath } from 'next/cache'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const menuItem = await getMenuItemById(id, true)
    return NextResponse.json(menuItem)
  } catch (error) {
    console.error('Error fetching menu item:', error)
    return NextResponse.json(
      { error: 'Error al obtener el platillo' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()

    // Validar parcialmente con Zod
    const validation = menuItemSchema.partial().safeParse(body)
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Datos no válidos', details: validation.error.format() },
        { status: 400 }
      )
    }

    const menuItem = await updateMenuItem(id, validation.data)

    // Invalidate cache
    revalidatePath('/', 'layout')

    return NextResponse.json(menuItem)
  } catch (error) {
    console.error('Error updating menu item:', error)
    return NextResponse.json(
      { error: 'Error al actualizar el platillo' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    await deleteMenuItem(id)

    // Invalidate cache
    revalidatePath('/', 'layout')

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting menu item:', error)
    return NextResponse.json(
      { error: 'Error al eliminar el platillo' },
      { status: 500 }
    )
  }
}
