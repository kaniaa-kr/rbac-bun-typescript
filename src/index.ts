import express from 'express';
import 'dotenv/config';
import session from 'express-session';
import methodOverride from 'method-override';
import flash from 'connect-flash';
import path from 'path';
import authRoutes from './routers/authRoutes';
import userRoutes from './routers/userRoutes';
import roleRoutes from './routers/roleRoutes';
import permissionRoutes from './routers/permissionRoutes';

declare module 'express-session' {
  interface SessionData {
    user: { id: number; username: string; role_id: number };
  }
}

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(methodOverride('_method'));
app.use(session({
  secret: process.env.SESSION_SECRET || 'secret',
  resave: false,
  saveUninitialized: false,
}));
app.use(flash());

// Make flash & currentPath available in ALL views automatically
app.use((req, res, next) => {
  res.locals.success = req.flash('success');
  res.locals.error   = req.flash('error');
  res.locals.currentPath = req.path;
  next();
});

app.get('/', (req, res) => res.redirect('/login'));
app.use('/', authRoutes);
app.use('/users', userRoutes);
app.use('/roles', roleRoutes);
app.use('/permissions', permissionRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});