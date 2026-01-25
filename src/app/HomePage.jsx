'use client'
import { FormikProvider, useFormik } from 'formik';
import React, { useRef, useState } from 'react';
import { InputField } from '../components/InputField';

export default function HomePage() {
    const [tasks, setTasks] = useState([]);
    const [editingTask, setEditingTask] = useState(null);
    const inputRef = useRef(null)

    const formik = useFormik({
        initialValues: {
            name: ''
        },
        onSubmit(values, formikHelpers) {
            alert('holaa')
            if (editingTask) {
                setTasks(tasks.map(task =>
                    task.id === editingTask.id ? { ...task, name: values.name } : task
                ));
                setEditingTask(null);
            } else {
                setTasks([...tasks, { id: tasks.length + 1, name: values.name }]);
            }
            formikHelpers.resetForm();
        },
    });

    const handleEdit = (task) => {
        setEditingTask(task);
        formik.setFieldValue('name', task.name);
        inputRef.current.focus()
    };

    const handleDelete = (id) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    return (
        <div className="max-w-3xl w-full mx-auto p-4 flex flex-col gap-2">
            <header className="bg-blue-600 text-white p-4 rounded mb-4 fixed w-full top-0 left-0">
                <h1 className="text-lg font-semibold">Gestión de Tareas</h1>
            </header>
            <main className='mt-14 flex flex-col gap-2'>
                <FormikProvider value={formik}>
                    <form onSubmit={formik.handleSubmit}>
                        <div className="mt-4 flex gap-2">
                            <InputField name="name" ref={inputRef} />
                            <button
                                type="submit"
                                className="bg-green-500 text-white px-4 py-2 rounded"
                            >
                                {editingTask ? 'Actualizar' : 'Agregar'}
                            </button>
                        </div>
                    </form>
                </FormikProvider>
                <table className="min-w-full border border-gray-300">
                    <thead>
                        <tr className="bg-gray-200">
                            <th className="border border-gray-300 p-2">Id tarea</th>
                            <th className="border border-gray-300 p-2">Tarea</th>
                            <th className="border border-gray-300 p-2">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tasks.map(task => <TaskRow key={'task-' + task.id}
                            handleEdit={handleEdit} handleDelete={handleDelete} task={task} />)}
                    </tbody>
                </table>
            </main>
        </div>
    );
};

function TaskRow({task, handleEdit, handleDelete}) {
    return (
        <tr className="border-b">
            <td className="border border-gray-300 p-2">{task.id}</td>
            <td className="border border-gray-300 p-2">{task.name}</td>
            <td className="border border-gray-300 p-2">
                <button
                    onClick={() => handleEdit(task)}
                    className="bg-blue-500 text-white px-2 py-1 rounded mr-2"
                >
                    Editar
                </button>
                <button
                    onClick={() => handleDelete(task.id)}
                    className="bg-red-500 text-white px-2 py-1 rounded"
                >
                    Eliminar
                </button>
            </td>
        </tr>
    )
}
