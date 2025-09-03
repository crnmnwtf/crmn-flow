import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

// Enhanced Prisma client with connection pooling and better configuration
export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
    ...(process.env.DATABASE_URL && {
      datasources: {
        db: {
          url: process.env.DATABASE_URL,
        },
      },
    }),
    // Connection pooling configuration
    ...(process.env.NODE_ENV === 'production' && process.env.DATABASE_URL && {
      datasources: {
        db: {
          url: `${process.env.DATABASE_URL}?connection_limit=20&pool_timeout=10`,
        },
      },
    }),
  })

// Enable query logging in development
if (process.env.NODE_ENV === 'development') {
  db.$on('query' as any, (e: any) => {
    console.log('Query: ' + (e as any).query)
    console.log('Params: ' + (e as any).params)
    console.log('Duration: ' + (e as any).duration + 'ms')
  })
  
  db.$on('error' as any, (e: any) => {
    console.error('Prisma error:', e)
  })
  
  db.$on('warn' as any, (e: any) => {
    console.warn('Prisma warning:', e)
  })
}

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db

// Graceful shutdown
if (typeof process !== 'undefined') {
  process.on('beforeExit', async () => {
    await db.$disconnect()
  })
}