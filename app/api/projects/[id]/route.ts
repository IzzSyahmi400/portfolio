import { NextRequest, NextResponse } from 'next/server'
import { updateProject, deleteProject } from '@/lib/db'
import { getAdminSession } from '@/lib/auth'

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  if (!await getAdminSession()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { title, description, tech_stack, url, github_url, featured } = await req.json()
  await updateProject(Number(params.id), { title, description, tech_stack, url: url || '', github_url: github_url || '', featured: featured ? 1 : 0 })
  return NextResponse.json({ success: true })
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  if (!await getAdminSession()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  await deleteProject(Number(params.id))
  return NextResponse.json({ success: true })
}
