import { NextRequest, NextResponse } from 'next/server'
import { updateSkill, deleteSkill } from '@/lib/db'
import { getAdminSession } from '@/lib/auth'

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  if (!await getAdminSession()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { name, category, order_index } = await req.json()
  await updateSkill(Number(params.id), { name, category, order_index: order_index || 0 })
  return NextResponse.json({ success: true })
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  if (!await getAdminSession()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  await deleteSkill(Number(params.id))
  return NextResponse.json({ success: true })
}
