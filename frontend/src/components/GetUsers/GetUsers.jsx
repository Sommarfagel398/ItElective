import React, { useEffect, useState } from "react";
import { getUsers } from "../../utils/getUsers.js";
import "./GetUsers.css";

export const GetUsers = () => {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        getUsers().then((data) => {
            setUsers(data);
        });
    }, []);

    return (
        
        <div className="users-container">
            <h2 className="title">User Warning List</h2>

            <div className="users-grid">
                {users.map((user, index) => (
                    <div className="user-card" key={user._id || index}>
                        <p><strong>Lastname:</strong> {user.lastName}</p>
                        <p><strong>Firstname:</strong> {user.firstName}</p>
                        <p><strong>Username:</strong> @{user.userName}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};