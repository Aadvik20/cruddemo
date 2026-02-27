import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import React, { useState } from 'react'

const CrudApp = () => {

    const [users, setUsers] = useState([]);
    const [name, setName] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(true);
    const [des, setDes] = useState("")

    const handlehandleSubmit = (e) => {
        e.preventDefault();

        setLoading(true)

        if (editingId) {
            setUsers(
                users.map((u) =>
                    u.id === editingId ? { ...u, name, des } : u
                )
            );
            setEditingId(null);
        } else {
            setUsers([...users, { id: Date.now(), name, des }]);
        }
        setName("");
        setDes("");
    };


    const handleEdit = (user) => {
        setName(user.name);
        setDes(user.des);
        setEditingId(user.id);
    };

    const handleDelete = (id) => {
        setUsers(users.filter((u) => u.id !== id));

    };

    if (loading) return <p>Loading.....</p>

    return (
        <div className="p-6">
            <h2>React CRUD Operation</h2>

            <form onSubmit={handlehandleSubmit}>
                <input value={name} onChange={(e) => setName(e.target.value)}
                    placeholder="Enter Name" required
                />
                <input value={des} onChange={(e) => setDes(e.target.value)}
                    placeholder='Description' required
                />
                <button type="submit" className="bg-amber-300">
                    {editingId ? "Update" : "Add"}
                </button>
            </form>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Sr. No.</TableHead>
                        <TableHead>Task Name</TableHead>
                        <TableHead>Description</TableHead>
                        <TableCell>Task Date</TableCell>
                        <TableHead>Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {users.map((user, index) => (
                        <TableRow key={user.id}>
                            <TableCell>{index + 1}</TableCell>
                            <TableCell>{user.name}</TableCell>
                            <TableCell>{user.des}</TableCell>
                            <TableCell>{user.date}</TableCell>
                            <TableCell>
                                <button onClick={() => handleEdit(user)}>Edit</button>
                                <button onClick={() => handleDelete(user.id)}>Delete</button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>

        </div>
    )
}

export default CrudApp