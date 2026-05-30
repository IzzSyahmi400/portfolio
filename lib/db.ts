import { getSupabase } from './supabase'
import bcrypt from 'bcryptjs'

export interface Project {
  id: number
  title: string
  description: string
  tech_stack: string[]
  url: string
  github_url: string
  featured: number
  created_at: string
}

export interface ExperienceItem {
  id: number
  company: string
  role: string
  start_date: string
  end_date: string
  is_current: number
  description: string[]
  location: string
  order_index: number
}

export interface Skill {
  id: number
  name: string
  category: string
  order_index: number
}

export interface Message {
  id: number
  name: string
  email: string
  message: string
  read: number
  created_at: string
}

// ─── Projects ─────────────────────────────────────────────────────────────────

export async function getProjects(): Promise<Project[]> {
  const { data, error } = await getSupabase()
    .from('projects')
    .select('*')
    .order('featured', { ascending: false })
    .order('created_at', { ascending: false })
  if (error) throw error
  return (data ?? []).map(row => ({ ...row, tech_stack: row.tech_stack ?? [] }))
}

export async function insertProject(p: Omit<Project, 'id' | 'created_at'>): Promise<number> {
  const { data, error } = await getSupabase()
    .from('projects')
    .insert(p)
    .select('id')
    .single()
  if (error) throw error
  return data.id
}

export async function updateProject(id: number, p: Omit<Project, 'id' | 'created_at'>): Promise<void> {
  const { error } = await getSupabase()
    .from('projects')
    .update(p)
    .eq('id', id)
  if (error) throw error
}

export async function deleteProject(id: number): Promise<void> {
  const { error } = await getSupabase()
    .from('projects')
    .delete()
    .eq('id', id)
  if (error) throw error
}

// ─── Experience ───────────────────────────────────────────────────────────────

export async function getExperience(): Promise<ExperienceItem[]> {
  const { data, error } = await getSupabase()
    .from('experience')
    .select('*')
    .order('order_index', { ascending: true })
  if (error) throw error
  return (data ?? []).map(row => ({ ...row, description: row.description ?? [] }))
}

export async function insertExperience(e: Omit<ExperienceItem, 'id'>): Promise<number> {
  const { data, error } = await getSupabase()
    .from('experience')
    .insert(e)
    .select('id')
    .single()
  if (error) throw error
  return data.id
}

export async function updateExperience(id: number, e: Omit<ExperienceItem, 'id'>): Promise<void> {
  const { error } = await getSupabase()
    .from('experience')
    .update(e)
    .eq('id', id)
  if (error) throw error
}

export async function deleteExperience(id: number): Promise<void> {
  const { error } = await getSupabase()
    .from('experience')
    .delete()
    .eq('id', id)
  if (error) throw error
}

// ─── Skills ───────────────────────────────────────────────────────────────────

export async function getSkills(): Promise<Skill[]> {
  const { data, error } = await getSupabase()
    .from('skills')
    .select('*')
    .order('category', { ascending: true })
    .order('order_index', { ascending: true })
  if (error) throw error
  return data ?? []
}

export async function insertSkill(s: Omit<Skill, 'id'>): Promise<number> {
  const { data, error } = await getSupabase()
    .from('skills')
    .insert(s)
    .select('id')
    .single()
  if (error) throw error
  return data.id
}

export async function updateSkill(id: number, s: Omit<Skill, 'id'>): Promise<void> {
  const { error } = await getSupabase()
    .from('skills')
    .update(s)
    .eq('id', id)
  if (error) throw error
}

export async function deleteSkill(id: number): Promise<void> {
  const { error } = await getSupabase()
    .from('skills')
    .delete()
    .eq('id', id)
  if (error) throw error
}

export async function getGroupedSkills(): Promise<Record<string, string[]>> {
  const skills = await getSkills()
  const grouped: Record<string, string[]> = {}
  for (const s of skills) {
    if (!grouped[s.category]) grouped[s.category] = []
    grouped[s.category].push(s.name)
  }
  return grouped
}

// ─── Messages ─────────────────────────────────────────────────────────────────

export async function getMessages(): Promise<Message[]> {
  const { data, error } = await getSupabase()
    .from('messages')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function insertMessage(m: { name: string; email: string; message: string }): Promise<number> {
  const { data, error } = await getSupabase()
    .from('messages')
    .insert({ ...m, read: 0 })
    .select('id')
    .single()
  if (error) throw error
  return data.id
}

export async function markMessageRead(id: number): Promise<void> {
  const { error } = await getSupabase()
    .from('messages')
    .update({ read: 1 })
    .eq('id', id)
  if (error) throw error
}

export async function deleteMessage(id: number): Promise<void> {
  const { error } = await getSupabase()
    .from('messages')
    .delete()
    .eq('id', id)
  if (error) throw error
}

// ─── Settings ─────────────────────────────────────────────────────────────────

export async function getSettings(): Promise<Record<string, string>> {
  const { data, error } = await getSupabase()
    .from('portfolio_settings')
    .select('key, value')
    .neq('key', 'admin_password')
  if (error) throw error
  return Object.fromEntries((data ?? []).map(r => [r.key, r.value]))
}

export async function getPassword(): Promise<string> {
  const { data } = await getSupabase()
    .from('portfolio_settings')
    .select('value')
    .eq('key', 'admin_password')
    .maybeSingle()
  return data?.value ?? ''
}

export async function setSettings(updates: Record<string, string>): Promise<void> {
  const upserts = Object.entries(updates)
    .filter(([k, v]) => k !== 'admin_password' || v)
    .map(([k, v]) => ({
      key: k,
      value: k === 'admin_password' ? bcrypt.hashSync(v, 10) : v,
    }))
  if (upserts.length === 0) return
  const { error } = await getSupabase()
    .from('portfolio_settings')
    .upsert(upserts, { onConflict: 'key' })
  if (error) throw error
}
