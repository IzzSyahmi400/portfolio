import { NextRequest, NextResponse } from 'next/server'
import { getSkills, insertSkill } from '@/lib/db'
import { getAdminSession } from '@/lib/auth'

export async function GET() {
  return NextResponse.json(await getSkills())
}

export async function POST(req: NextRequest) {
  if (!await getAdminSession()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { name, category, order_index } = await req.json()
  const id = await insertSkill({ name, category, order_index: order_index || 0 })
  return NextResponse.json({ id })
}
