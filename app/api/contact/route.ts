import { NextRequest, NextResponse } from 'next/server'
import { insertMessage } from '@/lib/db'

export async function POST(req: NextRequest) {
  try {
    const { name, email, message } = await req.json()
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 })
    }
    const id = await insertMessage({ name: name.trim(), email: email.trim(), message: message.trim() })
    return NextResponse.json({ id }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
