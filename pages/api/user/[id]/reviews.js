import { getServerSession } from 'next-auth/next';
import { authOptions } from '../../auth/[...nextauth]';
import { getReviewsByUserIdService } from '@/src/services/reviewService';

export default async function handler(req, res) {
  const { id } = req.query;

  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    if (!id) {
      return res.status(400).json({ error: 'User ID is required' });
    }

    const session = await getServerSession(req, res, authOptions);
    if (!session || session.user?.id !== id) {
      return res.status(403).json({ error: 'Forbidden' });
    }

    const reviews = await getReviewsByUserIdService(id);
    return res.status(200).json(reviews || []);
  } catch (error) {
    console.error('Error fetching user reviews:', error);
    return res.status(500).json({ 
      error: 'Failed to fetch reviews',
      message: error.message 
    });
  }
}