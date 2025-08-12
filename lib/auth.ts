import type { User } from 'better-auth';

import { admin } from "better-auth/plugins";
import { adminClient } from "better-auth/client/plugins"
import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';

import db from './db';

export type UserWithId = Omit<User, 'id'> & {
  id: number;
};

export const auth = betterAuth({
  plugins: [
    admin(),
    adminClient()
  ],
  database: drizzleAdapter(db, {
    provider: 'mysql'
  })
});
