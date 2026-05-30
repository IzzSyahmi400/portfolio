import { NextRequest, NextResponse } from 'next/server'
import { getProjects, insertProject } from '@/lib/db'
import { getAdminSession } from '@/lib/auth'

export async function GET() {
  return NextResponse.json(await getProjects())
}

export async function POST(req: NextRequest) {
  if (!await getAdminSession()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { title, description, tech_stack, url, github_url, featured } = await req.json()
  const id = await insertProject({ title, description, tech_stack, url: url || '', github_url: github_url || '', featured: featured ? 1 : 0 })
  return NextResponse.json({ id })
}
