import express from 'express'
import {pool} from './db.js'

const app = express()

app.post('/proyecto', async (req, res) => {
    const result = await pool.query('SELECT * FROM "Project"')
    res.json(result.rows)
})
app.post('/actor', async (req, res) => {
    const result = await pool.query('SELECT * FROM "Actor"')
    res.json(result.rows)
})
app.post('/cliente', async (req, res) => {
    const result = await pool.query('SELECT * FROM "Client"')
    res.json(result.rows)
})
app.get ('/employees', (req, res) => res.send('Obteniendo empleados'));
app.post ('/employees', (req, res) => res.send('Creando empleado'));
app.put ('/employees', (req, res) => res.send('Actualizando empleado'));
app.delete ('/employees', (req, res) => res.send('Eliminando empleado'));

app.listen(3000)
console.log('server running on port 3000')