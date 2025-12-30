const router = require('express').Router();
const {
  getNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification
} = require('../controllers/notificationController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

// GET all notifications for current user

router.get('/', getNotifications);

// PATCH mark single notification as read
router.patch('/:id/read', markAsRead);

// PATCH mark all notifications as read for current user
router.patch('/read-all', markAllAsRead);

// DELETE single notification
router.delete('/:id', deleteNotification);

module.exports = router;