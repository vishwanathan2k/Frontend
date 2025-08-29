import React, { useEffect, useState } from 'react';

export default function Profile() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/profile/')
      .then(response => response.json())
      .then(data => setProfile(data))
      .catch(error => console.error('Error fetching:', error));
  }, []);

  if (!profile) return <p>Loading...</p>;

  return (
    <div>
      <h1>{profile.name}</h1>
      <p>Email: {profile.email}</p>
      <p>Skills: {profile.skills.join(', ')}</p>
    </div>
  );
}
