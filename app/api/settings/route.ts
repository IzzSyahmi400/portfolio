import { NextRequest, NextResponse } from 'next/server'
import { getSettings, setSettings } from '@/lib/db'
import { getAdminSession } from '@/lib/auth'

export async function GET() {
  if (!await getAdminSession()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  return NextResponse.json(await getSettings())
}

export async function PUT(req: NextRequest) {
  if (!await getAdminSession()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  await setSettings(await req.json())
  return NextResponse.json({ success: true })
}
