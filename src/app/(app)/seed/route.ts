import { getPayload } from 'payload'
import config from '@/payload.config'
import { seed } from '@/endpoints/seed'

export const GET = async () => {
  const payload = await getPayload({ config })
  
  try {
    await seed({
      payload,
      req: {} as any,
    })
    return new Response('Database seeded successfully with PS5 games!', { status: 200 })
  } catch (error) {
    return new Response(`Error seeding database: ${error}`, { status: 500 })
  }
}
