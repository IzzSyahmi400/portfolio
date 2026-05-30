import { NextRequest, NextResponse } from 'next/server'
import { updateExperience, deleteExperience } from '@/lib/db'
import { getAdminSession } from '@/lib/auth'

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  if (!await getAdminSession()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { company, role, start_date, end_date, is_current, description, location, order_index } = await req.json()
  await updateExperience(Number(params.id), { company, role, start_date, end_date: end_date || '', is_current: is_current ? 1 : 0, description, location: location || '', order_index: order_index || 0 })
  return NextResponse.json({ success: true })
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  if (!await getAdminSession()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  await deleteExperience(Number(params.id))
  return NextResponse.json({ success: true })
}
