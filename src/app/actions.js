'use server'
import db from "../db"

export async function getTodos() {
    const todos = await db.query('SELECT * FROM todos');
    return todos;
}

export async function getTodoById(id) {
    const [todo] = await db.query('SELECT * FROM todos WHERE id = ?', [id]);
    return todo[0];
}

export async function createTodo(name) {
    const result = await db.query('INSERT INTO todos (title) VALUES (?)', [name]);
    return result.insertId;
}

export async function updateTodo(id, name) {
    await db.query('UPDATE todos SET title = ? WHERE id = ?', [name, id]);
}

export async function deleteTodo(id) {
    await db.query('DELETE FROM todos WHERE id = ?', [id]);
}