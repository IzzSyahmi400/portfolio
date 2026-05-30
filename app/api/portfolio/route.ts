import { NextResponse } from 'next/server'
import { getProjects, getExperience, getGroupedSkills, getSettings } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function GET() {
  const [projects, experience, skills, settings] = await Promise.all([
    getProjects(),
    getExperience(),
    getGroupedSkills(),
    getSettings(),
  ])
  return NextResponse.json({ projects, experience, skills, settings })
}
