import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { UserSchema, type User } from '@my-app/schemas';

type Env = {
  ENVIRONMENT: string;
  MY_SECRET: string;
};

const app = new Hono<{ Bindings: Env }>();

app.use('*', cors());

const users: User[] = [
  { id: '1', name: 'Alice', email: 'alice@example.com' },
  { id: '2', name: 'Bob', email: 'bob@example.com' },
  { id: '3', name: 'Charlie', email: 'charlie@example.com' },
];

app.get('/api/users', (c) => {
  const validated = users.map((u) => UserSchema.parse(u));
  return c.json(validated);
});

app.get('/debug/env', (c) => {
  return c.json({
    ENVIRONMENT: c.env.ENVIRONMENT,
    MY_SECRET: c.env.MY_SECRET ? '***set***' : 'not set',
  });
});

export default app;
