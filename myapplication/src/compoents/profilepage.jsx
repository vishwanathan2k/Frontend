// src/components/profile/ProfilePage.jsx

import React, { useState } from 'react';
import ProfileForm from './ProfileForm';

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(true); // default to edit mode for now

  return (
    <div>
      {isEditing ? (
        <ProfileForm onSave={() => setIsEditing(false)} />
      ) : (
        <div>
          <p>Profile saved successfully.</p>
          <button onClick={() => setIsEditing(true)}>Edit Again</button>
        </div>
      )}
    </div>
  );
}
