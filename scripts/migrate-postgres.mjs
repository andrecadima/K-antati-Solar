import pg from 'pg';import {readFile} from 'node:fs/promises';
if(!process.env.DATABASE_URL)throw new Error('DATABASE_URL es obligatoria para migrar PostgreSQL.');
const pool=new pg.Pool({connectionString:process.env.DATABASE_URL,max:1});
try{await pool.query(await readFile(new URL('../migrations/postgres/001_initial.sql',import.meta.url),'utf8'));console.log('Migración 001_initial aplicada.')}finally{await pool.end()}
