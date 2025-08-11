import { prisma } from '@/lib/prisma'
import { NextRequest, NextResponse } from 'next/server'

// POST (criar novo post)
export async function POST(req: NextRequest) {
  const { title, content, json } = await req.json()

  const post = await prisma.post.create({
    data: {
      title,
      content,
      json,
    },
  })

  return NextResponse.json(post)
}

// GET (listar todos os posts)
export async function GET() {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      title: true,
      createdAt: true,
    },
  })

  return NextResponse.json(posts)
}