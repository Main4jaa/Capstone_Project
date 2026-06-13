import React, { useMemo, useState } from 'react';
import { saveSession, isMockApi } from '../../services/apiClient';
import './ProfilePage.css';

const MOCK_USER_KEY = 'recruitly_mock_user';
const MOCK_REGISTERED_USER_KEY = 'recruitly_mock_registered_user';

export default function ProfilePage({ user, onUserUpdate }) {
  const [form, setForm] = useState({
    name: user?.name || user?.full_name || '',
    company_name: user?.company_name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    role: user?.role || 'HR Recruiter',
    profilePhoto: user?.profilePhoto || '',
  });
  const [saved, setSaved] = useState(false);
  const [passwordForm, setPasswordForm] = useState({ oldPassword:'', newPassword:'', confirmPassword:'' });
  const [passwordMessage, setPasswordMessage] = useState('');

  const initials = useMemo(() => {
    return (form.name || form.email || 'U').split(' ').filter(Boolean).slice(0, 2).map(item => item[0]?.toUpperCase()).join('') || 'U';
  }, [form.name, form.email]);

  function handleChange(event) {
    const { name, value } = event.target;
    setSaved(false);
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function handlePhoto(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setSaved(false);
      setForm(prev => ({ ...prev, profilePhoto: reader.result }));
    };
    reader.readAsDataURL(file);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const updatedUser = {
      ...user,
      ...form,
      name: form.name,
      full_name: form.name,
      company_name: form.company_name,
    };

    saveSession({ user: updatedUser });

    if (isMockApi()) {
      sessionStorage.setItem(MOCK_USER_KEY, JSON.stringify(updatedUser));
      localStorage.setItem(MOCK_REGISTERED_USER_KEY, JSON.stringify(updatedUser));
    }

    onUserUpdate(updatedUser);
    setSaved(true);
  }

  return (
    <div className="profile-page">
      <div className="profile-card profile-hero">
        <div className="profile-photo">
          {form.profilePhoto ? <img src={form.profilePhoto} alt="Foto profil" /> : <span>{initials}</span>}
        </div>
        <div>
          <p className="profile-kicker">Profil pengguna</p>
          <h1>{form.name || 'User'}</h1>
          <p>{form.email || '-'}</p>
        </div>
      </div>

      <form className="profile-card profile-form" onSubmit={handleSubmit}>
        <div className="profile-section-title">Update data profil</div>
        <label>
          Foto profil
          <input type="file" accept="image/*" onChange={handlePhoto} />
          <span className="profile-help">Pilih gambar dari perangkat. Preview akan tersimpan di sesi browser.</span>
        </label>
        <label>
          Nama lengkap
          <input name="name" value={form.name} onChange={handleChange} placeholder="Nama lengkap" />
        </label>
        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="email@domain.com" />
        </label>
        <label>
          Nama company
          <input name="company_name" value={form.company_name} onChange={handleChange} placeholder="Nama perusahaan" />
        </label>
        <label>
          Nomor telepon
          <input name="phone" value={form.phone} onChange={handleChange} placeholder="Nomor telepon" />
        </label>
        <label>
          Role
          <input name="role" value={form.role} onChange={handleChange} placeholder="Role pengguna" />
        </label>
        {saved && <div className="profile-success">Profil berhasil diperbarui.</div>}
        <button className="profile-save" type="submit">Simpan Perubahan</button>
      </form>
    
      <div className="profile-card profile-form" style={{marginTop:'20px'}}>
        <div className="profile-section-title">Ubah Password</div>
        <label>
          Password Lama
          <input type="password" value={passwordForm.oldPassword}
            onChange={(e)=>setPasswordForm({...passwordForm, oldPassword:e.target.value})} />
        </label>
        <label>
          Password Baru
          <input type="password" value={passwordForm.newPassword}
            onChange={(e)=>setPasswordForm({...passwordForm, newPassword:e.target.value})} />
        </label>
        <label>
          Konfirmasi Password Baru
          <input type="password" value={passwordForm.confirmPassword}
            onChange={(e)=>setPasswordForm({...passwordForm, confirmPassword:e.target.value})} />
        </label>
        <button type="button" className="profile-save" onClick={() => {
          if(passwordForm.newPassword.length < 8){
            setPasswordMessage('Password baru minimal 8 karakter');
            return;
          }
          if(passwordForm.newPassword !== passwordForm.confirmPassword){
            setPasswordMessage('Konfirmasi password tidak sesuai');
            return;
          }
          setPasswordMessage('Password berhasil diperbarui');
        }}>Ubah Password</button>
        {passwordMessage && <div className="profile-success">{passwordMessage}</div>}
      </div>

</div>
  );
}
