import { Request, Response } from 'express';
import { db } from '../models/db';

export const listProducts = async (_req: Request, res: Response) => {
    try {
        const { rows } = await db.query(
            `SELECT id, nome, descricao, sku, preco, ativo, created_at, updated_at
        FROM produtos
        ORDER BY created_at DESC`
        );
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Erro ao listar produtos' });
    }
};

export const createProduct = async (req: Request, res: Response) => {
    const { nome, descricao, sku, preco, ativo = true } = req.body;

    if (!nome || preco == null) {
        return res.status(400).json({ message: 'nome e preco são obrigatórios' });
    }

    try {
        const { rows } = await db.query(
            `INSERT INTO produtos (nome, descricao, sku, preco, ativo)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING id, nome, descricao, sku, preco, ativo, created_at, updated_at`,
            [nome, descricao ?? null, sku ?? null, preco, ativo]
        );
        res.status(201).json(rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Erro ao criar produto' });
    }
};