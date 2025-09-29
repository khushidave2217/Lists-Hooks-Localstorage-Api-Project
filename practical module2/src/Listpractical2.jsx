import React from 'react'

const Listpractical2 = () => {
    const users = [
        { id: 1, name: "Khushi" },
        { id: 2, name: "janvi" },
        { id: 3, name: "shruti" },
        { id: 4, name: "piyu" },
    ]
    return (
        <div>
            <h2>User List</h2>
            <ul>
                {users.map((user) => (
                    <li key={user.id}>
                        {user.id}. {user.name}
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Listpractical2