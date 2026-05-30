import { NextResponse } from 'next/server'
import { getMessages } from '@/lib/db'
import { getAdminSession } from '@/lib/auth'

export async function GET() {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  return NextResponse.json(await getMessages())
}
