import {Router, Request, Response} from "express"
import pool from "../db/index"

const router = Router()

router.get('/', async (req: Request, res: Response) => {
	try {
		const result = await pool.query('SELECT * FROM todos ORDER BY create_at ASC')
		res.json(result.rows)
	} catch (err) {
		console.error(err)
		res.status(500).json({error: 'Failed to fetch todos'})
	}
})

router.post('/', async (req: Request, res: Response) => {
	const {text} = req.body

	if (!text || text.trim() === '') {
		res.status(400).json({error: 'Text is required'})
		return
	}

	try {
		const result = await pool.query(
			'INSERT INTO todos (text) VALUES ($1) RETURNING *',
			[text.trim()]
		)
		res.status(201).json(result.rows[0])
	} catch (err) {
		console.error(err)
		res.status(500).json({error: 'Failed to create todo'})
	}
})

router.patch('/:id', async (req: Request, res: Response) => {
	const {id} = req.params

	try {
		const result = await pool.query(
			'UPDATE todos SET completed = NOT completed WHERE id = $1 RETURNING *',
			[id]
		)

		if (result.rows.length === 0) {
			res.status(404).json({error: 'Todo not found'})
			return
		}

		res.json(result.rows[0])
	} catch (err) {
		console.error(err)
		res.status(500).json({error: 'Failed to update todo'})
	}
})

router.delete('/:id', async (req: Request, res: Response) => {
	const {id} = req.params

	try {
		const result = await pool.query(
			'DELETE FROM todos WHERE id = $1 RETURNING *',
			[id]
		)

		if (result.rows.length === 0) {
			res.status(404).json({error: 'Todo not found'})
			return
		}
		
		res.json(result.rows[0])
	} catch (err) {
		console.error(err)
		res.status(500).json({error: 'Failed to delete todo'})
	}
})

export default router
