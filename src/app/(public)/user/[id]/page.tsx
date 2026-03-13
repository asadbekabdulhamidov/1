'use client';

import { useParams } from 'next/navigation';
import { getUsersId } from '@/src/services/user.service';
import { useEffect, useState } from 'react';

function UserDetail() {
  const params = useParams();
  const id = params.id;

  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    async function fetchUser() {
      const data = await getUsersId(id);
      setUser(data);
    }

    fetchUser();
  }, [id]);

  if (!user) return <div>Loading...</div>;

  return (
    <div>
      <h1>{user.firstName}</h1>
      <p>{user.email}</p>
    </div>
  );
}

export default UserDetail;
