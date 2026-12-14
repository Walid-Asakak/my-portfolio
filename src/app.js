const express = require('express');
const cookieParser = require('cookie-parser');

const authRoutes = require('./routes/auth.routes');
const categoryRoutes = require('./routes/category.routes');
const skillRoutes = require('./routes/skill.routes');
const experienceRoutes = require('./routes/experience.routes');
const projectRoutes = require('./routes/project.routes');
const imageRoutes = require('./routes/image.routes');
const messageRoutes = require('./routes/message.routes');
const profileRoutes = require('./routes/profile.routes');
const projectSkillRoutes = require('./routes/projectSkill.routes');
const experienceSkillRoutes = require('./routes/experienceSkill.routes');

const app = express();

// Middlewares :
app.use(express.json());
app.use(cookieParser());

// Routes :
app.use('/auth', authRoutes);
app.use('/categories', categoryRoutes);
app.use('/skills', skillRoutes);
app.use('/experiences', experienceRoutes);
app.use('/projects', projectRoutes)
app.use('/images', imageRoutes);
app.use('/messages', messageRoutes);
app.use('/profiles', profileRoutes);
app.use('/project-skills', projectSkillRoutes);
app.use('/experience-skills', experienceSkillRoutes)

module.exports = app;