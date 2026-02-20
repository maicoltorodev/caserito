import { createSupabaseClient, createPublicClient } from './server'
import { Category, MenuItem, RestaurantInfo, Testimonial } from '../cms/types'
import { unstable_cache } from 'next/cache'
import { Database } from './database.types'

/**
 * UTILS & HELPERS
 */
async function getSupabase(isAdmin = false) {
  return isAdmin ? await createSupabaseClient() : createPublicClient()
}

async function fetchCategoriesList(isAdmin: boolean): Promise<Category[]> {
  const supabase = await getSupabase(isAdmin)
  let query = supabase.from('categories').select('*').order('order_index', { ascending: true })

  if (!isAdmin) {
    query = query.eq('is_active', true)
  }

  const { data, error } = await query
  if (error) throw error

  return (data || []).map(cat => ({
    ...cat,
    description: cat.description || null,
    order_index: cat.order_index || 0,
    is_active: !!cat.is_active,
    created_at: cat.created_at || new Date().toISOString(),
    updated_at: cat.updated_at || new Date().toISOString(),
  }))
}

export const getCategories = unstable_cache(
  () => fetchCategoriesList(false),
  ['categories'],
  { tags: ['categories'] }
)

export async function getAdminCategories(): Promise<Category[]> {
  return fetchCategoriesList(true)
}

export async function getCategoryById(id: string, isAdmin = false): Promise<Category> {
  const supabase = await getSupabase(isAdmin)
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error
  return {
    ...data,
    description: data.description || null,
    order_index: data.order_index || 0,
    is_active: !!data.is_active,
    created_at: data.created_at || new Date().toISOString(),
    updated_at: data.updated_at || new Date().toISOString(),
  }
}

export async function createCategory(category: Omit<Category, 'id' | 'created_at' | 'updated_at'>): Promise<Category> {
  const supabase = await getSupabase(true)
  const { data, error } = await supabase
    .from('categories')
    .insert(category as Database['public']['Tables']['categories']['Insert'])
    .select()
    .single()

  if (error) throw error
  return data as Category
}

export async function updateCategory(id: string, category: Partial<Category>): Promise<Category> {
  const supabase = await getSupabase(true)
  const { data, error } = await supabase
    .from('categories')
    .update(category as Database['public']['Tables']['categories']['Update'])
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data as Category
}

export async function deleteCategory(id: string): Promise<void> {
  const supabase = await getSupabase(true)
  const { error } = await supabase
    .from('categories')
    .delete()
    .eq('id', id)

  if (error) throw error
}

async function fetchMenuItemsList(isAdmin: boolean): Promise<MenuItem[]> {
  const supabase = await getSupabase(isAdmin)
  let query = supabase.from('menu_items').select('*, category:categories(*)').order('order_index', { ascending: true })

  if (!isAdmin) {
    query = query.eq('is_active', true)
  }

  const { data, error } = await query
  if (error) throw error

  return (data || []).map(item => ({
    ...item,
    ingredients: item.ingredients || [],
    allergens: item.allergens || [],
    is_active: !!item.is_active,
    order_index: item.order_index || 0,
    category_id: item.category_id || '',
    created_at: item.created_at || new Date().toISOString(),
    updated_at: item.updated_at || new Date().toISOString(),
    category: item.category ? {
      ...(item.category as any),
      is_active: !!(item.category as any).is_active
    } : undefined
  })) as MenuItem[]
}

export const getMenuItems = unstable_cache(
  () => fetchMenuItemsList(false),
  ['menu-items'],
  { tags: ['menu-items'] }
)

export async function getAdminMenuItems(): Promise<MenuItem[]> {
  return fetchMenuItemsList(true)
}

export async function getMenuItemById(id: string, isAdmin = false): Promise<MenuItem> {
  const supabase = await getSupabase(isAdmin)
  const { data, error } = await supabase
    .from('menu_items')
    .select('*, category:categories(*)')
    .eq('id', id)
    .single()

  if (error) throw error
  return {
    ...data,
    ingredients: data.ingredients || [],
    allergens: data.allergens || [],
    is_active: !!data.is_active,
    order_index: data.order_index || 0,
    category_id: data.category_id || '',
    created_at: data.created_at || new Date().toISOString(),
    updated_at: data.updated_at || new Date().toISOString(),
  } as MenuItem
}

export async function createMenuItem(item: Omit<MenuItem, 'id' | 'created_at' | 'updated_at'>): Promise<MenuItem> {
  const supabase = await getSupabase(true)
  const { data, error } = await supabase
    .from('menu_items')
    .insert(item as Database['public']['Tables']['menu_items']['Insert'])
    .select()
    .single()

  if (error) throw error
  return data as MenuItem
}

export async function updateMenuItem(id: string, item: Partial<MenuItem>): Promise<MenuItem> {
  const supabase = await getSupabase(true)
  const { data, error } = await supabase
    .from('menu_items')
    .update(item as Database['public']['Tables']['menu_items']['Update'])
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data as MenuItem
}

export async function deleteMenuItem(id: string): Promise<void> {
  const supabase = await getSupabase(true)
  const { error } = await supabase
    .from('menu_items')
    .delete()
    .eq('id', id)

  if (error) throw error
}

async function fetchTestimonialsList(isAdmin: boolean): Promise<Testimonial[]> {
  const supabase = await getSupabase(isAdmin)
  let query = supabase.from('testimonials').select('*').order('created_at', { ascending: false })

  if (!isAdmin) {
    query = query.eq('is_approved', true).limit(6)
  }

  const { data, error } = await query
  if (error) throw error

  return (data || []).map(t => ({
    ...t,
    is_approved: !!t.is_approved,
    rating: t.rating || 5,
    created_at: t.created_at || new Date().toISOString(),
    updated_at: t.updated_at || new Date().toISOString(),
  }))
}

export const getApprovedTestimonials = unstable_cache(
  () => fetchTestimonialsList(false),
  ['testimonials-approved'],
  { tags: ['testimonials'] }
)

export async function getAdminTestimonials(): Promise<Testimonial[]> {
  return fetchTestimonialsList(true)
}

export async function createTestimonial(testimonial: Pick<Testimonial, 'customer_name' | 'rating' | 'comment'>): Promise<void> {
  const supabase = await getSupabase() // Public
  const { error } = await supabase
    .from('testimonials')
    .insert({
      ...testimonial,
      is_approved: false
    } as Database['public']['Tables']['testimonials']['Insert'])

  if (error) throw error
}

export async function updateTestimonial(id: string, testimonial: Partial<Testimonial>): Promise<Testimonial> {
  const supabase = await getSupabase(true)
  const { data, error } = await supabase
    .from('testimonials')
    .update(testimonial as Database['public']['Tables']['testimonials']['Update'])
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data as Testimonial
}

export async function deleteTestimonial(id: string): Promise<void> {
  const supabase = await getSupabase(true)
  const { error } = await supabase
    .from('testimonials')
    .delete()
    .eq('id', id)

  if (error) throw error
}

/**
 * SETTINGS / RESTAURANT INFO
 */
export const getRestaurantInfo = unstable_cache(
  async (): Promise<RestaurantInfo[]> => {
    const supabase = await getSupabase()
    const { data, error } = await supabase
      .from('restaurant_info')
      .select('*')
      .order('key')

    if (error) throw error
    return (data || []).map(info => ({
      ...info,
      updated_at: info.updated_at || new Date().toISOString(),
    }))
  },
  ['restaurant-info'],
  { tags: ['restaurant-info'] }
)

export async function updateRestaurantInfo(key: string, value: string | null): Promise<void> {
  const supabase = await getSupabase(true)
  const { error } = await supabase
    .from('restaurant_info')
    .upsert({ key, value } as Database['public']['Tables']['restaurant_info']['Insert'], {
      onConflict: 'key'
    })

  if (error) throw error
}

/**
 * DASHBOARD & ANALYTICS
 */
export async function getDashboardStats() {
  const supabase = await getSupabase(true)

  const [
    { count: menuCount },
    { count: activeMenuCount },
    { count: categoriesCount },
    { count: testimonialsCount },
    { count: pendingTestimonialsCount }
  ] = await Promise.all([
    supabase.from('menu_items').select('*', { count: 'exact', head: true }),
    supabase.from('menu_items').select('*', { count: 'exact', head: true }).eq('is_active', true),
    supabase.from('categories').select('*', { count: 'exact', head: true }),
    supabase.from('testimonials').select('*', { count: 'exact', head: true }),
    supabase.from('testimonials').select('*', { count: 'exact', head: true }).eq('is_approved', false)
  ])

  return {
    menuCount: menuCount || 0,
    activeMenuCount: activeMenuCount || 0,
    categoriesCount: categoriesCount || 0,
    testimonialsCount: testimonialsCount || 0,
    pendingTestimonialsCount: pendingTestimonialsCount || 0
  }
}

export async function getRecentActivity() {
  const supabase = await getSupabase(true)

  const [
    { data: menuItems },
    { data: categories },
    { data: testimonials }
  ] = await Promise.all([
    supabase.from('menu_items').select('id, name, created_at').order('created_at', { ascending: false }).limit(4),
    supabase.from('categories').select('id, name, created_at').order('created_at', { ascending: false }).limit(4),
    supabase.from('testimonials').select('id, customer_name, created_at').order('created_at', { ascending: false }).limit(4)
  ])

  const combinedActivity = [
    ...(menuItems || []).map(item => ({ type: 'menu', id: item.id, created_at: item.created_at || new Date().toISOString(), action: 'Nuevo platillo', entity: item.name })),
    ...(categories || []).map(item => ({ type: 'category', id: item.id, created_at: item.created_at || new Date().toISOString(), action: 'Nueva categoría', entity: item.name })),
    ...(testimonials || []).map(item => ({ type: 'testimonial', id: item.id, created_at: item.created_at || new Date().toISOString(), action: 'Nuevo testimonio', entity: item.customer_name }))
  ].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 5)

  return combinedActivity
}

// Cleanup removed as it's better to do it manually or via cron if needed
export async function cleanupTestimonials(): Promise<void> {
  const supabase = await getSupabase(true)

  // Limpiar testimonios muy antiguos si se desea, pero desactivado por simplicidad
  console.log('Testimonials cleanup skipped for performance')
}
