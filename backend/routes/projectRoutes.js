const express = require('express');

const router = express.Router();

const {
  createProject,
    getProjects
} = require('../controllers/projectController');

const {protect}=
  require('../middleware/authMiddleware');

router.get(
  '/',
  protect,
  getProjects
);

router.post(
  '/',
  protect,
  createProject
);

module.exports = router;