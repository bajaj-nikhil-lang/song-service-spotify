// import { neon } from '@neondatabase/serverless';
// import dotenv from 'dotenv';

// dotenv.config()

// export const sql = neon(process.env.DB_URL as string);

// ===========================================================

import { neon } from "@neondatabase/serverless";
import dotenv from 'dotenv';

dotenv.config()
const sql = neon(process.env.DB_URL as string);

export { sql };
