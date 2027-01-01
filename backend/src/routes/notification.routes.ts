import { Router, Response } from 'express';
import { authenticate, AuthRequest } from '../middlewares/auth.middleware';
import { pool } from '../config/database';

const router = Router();
router.use(authenticate);

const ensureTable = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS notifications (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID REFERENCES users(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      body TEXT,
      type VARCHAR(50) DEFAULT 'general',
      data JSONB,
      is_read BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
};

// GET /api/notifications — current user's notifications
router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    await ensureTable();
    const userId = req.user?.id;
    const result = await pool.query(
      `SELECT * FROM notifications
       WHERE user_id = $1
       ORDER BY created_at DESC
       LIMIT 50`,
      [userId]
    );
    const unreadCount = result.rows.filter((r: any) => !r.is_read).length;
    res.json({ data: result.rows, unreadCount });
  } catch (err) {
    console.error('GET /notifications error:', err);
    res.status(500).json({ error: 'Failed to load notifications' });
  }
});

// PUT /api/notifications/read-all
router.put('/read-all', async (req: AuthRequest, res: Response) => {
  try {
    await ensureTable();
    await pool.query(`UPDATE notifications SET is_read = TRUE WHERE user_id = $1`, [req.user?.id]);
    res.json({ message: 'All notifications marked as read' });
  } catch (err) {
    console.error('PUT /notifications/read-all error:', err);
    res.status(500).json({ error: 'Failed to update notifications' });
  }
});

// PUT /api/notifications/:id/read
router.put('/:id/read', async (req: AuthRequest, res: Response) => {
  try {
    await ensureTable();
    await pool.query(
      `UPDATE notifications SET is_read = TRUE WHERE id = $1 AND user_id = $2`,
      [req.params.id, req.user?.id]
    );
    res.json({ message: 'Notification marked as read' });
  } catch (err) {
    console.error('PUT /notifications/:id/read error:', err);
    res.status(500).json({ error: 'Failed to update notification' });
  }
});

export default router;
