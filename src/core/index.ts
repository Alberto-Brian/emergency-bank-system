import { config } from 'dotenv'

config();

export const { 
  JWT_SECRET,
  DB_PORT,
  DB_NAME,
  DB_USER,
  DB_PASSWORD,
} = process.env 
 