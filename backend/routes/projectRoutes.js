const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const { createProject, getProjects, investInProject } = require('../controllers/projectController');

// @route   POST /api/projects
router.post('/', authMiddleware, createProject);

// @route   GET /api/projects
router.get('/', authMiddleware, getProjects);

// @route   POST /api/projects/:id/invest
router.post('/:id/invest', authMiddleware, investInProject);

module.exports = router;
