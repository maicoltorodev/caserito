import { NextRequest, NextResponse } from 'next/server'
import { createMenuItem, getAdminMenuItems } from '@/lib/supabase/queries'
import { menuItemSchema } from '@/lib/cms/validations'
import { revalidateTag, revalidatePath } from 'next/cache'


export async function GET() {
  try {
    const menuItems = await getAdminMenuItems()
    return NextResponse.json(menuItems)
  } catch (error) {
    console.error('Error fetching menu items:', error)
    return NextResponse.json(
      { error: 'Error al obtener los platillos' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validar con Zod
    const validation = menuItemSchema.safeParse(body)
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Datos no válidos', details: validation.error.format() },
        { status: 400 }
      )
    }

    const menuItemData = {
      ...validation.data,
      description: validation.data.description || null,
      image_url: validation.data.image_url || null,
      tag: validation.data.tag || null,
      ingredients: validation.data.ingredients || [],
      allergens: validation.data.allergens || []
    }

    const menuItem = await createMenuItem(menuItemData)

    // Invalidate cache
    revalidatePath('/', 'layout')

    return NextResponse.json(menuItem, { status: 201 })
  } catch (error) {
    console.error('Error creating menu item:', error)
    return NextResponse.json(
      { error: 'Error al crear el platillo' },
      { status: 500 }
    )
  }
}
