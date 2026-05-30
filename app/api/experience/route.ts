import { NextRequest, NextResponse } from 'next/server'
import { getExperience, insertExperience } from '@/lib/db'
import { getAdminSession } from '@/lib/auth'

export async function GET() {
  return NextResponse.json(await getExperience())
}

export async function POST(req: NextRequest) {
  if (!await getAdminSession()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { company, role, start_date, end_date, is_current, description, location, order_index } = await req.json()
  const id = await insertExperience({ company, role, start_date, end_date: end_date || '', is_current: is_current ? 1 : 0, description, location: location || '', order_index: order_index || 0 })
  return NextResponse.json({ id })
}
