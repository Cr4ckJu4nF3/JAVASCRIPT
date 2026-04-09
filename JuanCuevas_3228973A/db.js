import pkg from 'pg'

const { Pool } = pkg

export const pool = new Pool({
    host: 'aws-1-sa-east-1.pooler.supabase.com',
    user: 'postgres.chfjputhuebmsbhbyicu',
    password: 'lQhglHBKeE1IHzAR',
    port: 5432,
    database: 'postgres'
})