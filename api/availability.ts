import { Redis } from '@upstash/redis';
import type { VercelRequest, VercelResponse } from '@vercel/node';

// Initialize Redis from standard Vercel KV environment variables
const redis = new Redis({
  url: process.env.KV_REST_API_URL || '',
  token: process.env.KV_REST_API_TOKEN || '',
});

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // GET: Fetch all cars availability status
  if (req.method === 'GET') {
    try {
      const availabilityInfo = await redis.hgetall('fleet_availability') || {};
      return res.status(200).json(availabilityInfo);
    } catch (error) {
      console.error('Failed to parse availability data', error);
      // Return empty obj if uninitialized
      return res.status(200).json({});
    }
  }

  // POST: Admin update
  if (req.method === 'POST') {
    const { password, updates } = req.body;
    
    const adminPassword = process.env.ADMIN_PASSWORD || 'driveawayadmin123';
    
    if (password !== adminPassword) {
      return res.status(401).json({ error: 'Unauthorized. Invalid Password.' });
    }

    if (!updates || typeof updates !== 'object') {
      return res.status(400).json({ error: 'Invalid updates payload' });
    }

    try {
      // Updates format { "Toyota Vios": false, "Toyota Wigo": true }
      // where false = booked, true = available
      await redis.hset('fleet_availability', updates);
      
      return res.status(200).json({ success: true });
    } catch (error) {
      console.error('Failed to update availability', error);
      return res.status(500).json({ error: 'Failed to update KV store' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
