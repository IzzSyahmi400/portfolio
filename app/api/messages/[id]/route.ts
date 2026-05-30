import { NextRequest, NextResponse } from 'next/server'
import { markMessageRead, deleteMessage } from '@/lib/db'
import { getAdminSession } from '@/lib/auth'

export async function PATCH(_req: NextRequest, { params }: { params: { id: string } }) {
  if (!(await getAdminSession())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  await markMessageRead(Number(params.id))
  return NextResponse.json({ ok: true })
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  if (!(await getAdminSession())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  await deleteMessage(Number(params.id))
  return NextResponse.json({ ok: true })
}
