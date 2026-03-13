'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

import { getUsers } from '@/src/services/user.service';

function User() {
  const [users, setUsers] = useState([]);

  console.log(users);

  useEffect(() => {
    async function fetchUsers() {
      const data = await getUsers();
      setUsers(data);
    }

    fetchUsers();
  }, []);
  return (
    <div>
      <h1>Users</h1>

      {users.map((u: any) => (
        <div key={u.id}>
          {u.firstName} {u.lastName}
          <br />
          <Link className="text-amber-900" href={`/user/${u.id}`}>
            link {u.id}
          </Link>
        </div>
      ))}
    </div>
  );
}

export default User;
