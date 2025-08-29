// src/components/profile/ProfileForm.jsx

import React, { useState } from 'react';

function ProfileForm({ onSave }) {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    bio: '',
    skills: '',
    avatar: null,
    resume: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setForm(prev => ({ ...prev, [name]: files[0] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Profile data:', form);
    alert('Profile saved!');
    if (onSave) onSave();
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 600, margin: 'auto' }}>
      <h2>Edit Profile</h2>

      <label>Full Name</label>
      <input type="text" name="fullName" value={form.fullName} onChange={handleChange} required />

      <label>Email</label>
      <input type="email" name="email" value={form.email} onChange={handleChange} required />

      <label>Phone</label>
      <input type="text" name="phone" value={form.phone} onChange={handleChange} />

      <label>Bio</label>
      <textarea name="bio" value={form.bio} onChange={handleChange} rows="4" />

      <label>Skills (comma-separated)</label>
      <input type="text" name="skills" value={form.skills} onChange={handleChange} placeholder="e.g. JavaScript, React" />

      <label>Profile Picture</label>
      <input type="file" name="avatar" accept="image/*" onChange={handleFileChange} />

      <label>Resume (PDF/DOC)</label>
      <input type="file" name="resume" accept=".pdf,.doc,.docx" onChange={handleFileChange} />

      <button type="submit" style={{ marginTop: 20 }}>Save Profile</button>
    </form>
  );
}

export default ProfileForm;
