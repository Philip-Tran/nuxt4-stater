import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

import env from './lib/env';

export default defineConfig({
  out: './lib/db/migrations',
  schema: './lib/db/schema/index.ts',
  casing: 'snake_case',
  dialect: 'mysql',
  dbCredentials: {
    host: env.DB_HOST,       
    user: env.DB_USER,      
    password: env.DB_PASSWORD,  
    database: env.DB_NAME,  
    port: env.DB_PORT ? env.DB_PORT : 3306, // (default: 3306 for MySQL)
  },
});
