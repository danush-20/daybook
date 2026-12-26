import React, { useState, useEffect, useCallback } from 'react';

export default function AdminUsersPanel({ token, currentUser, showToast }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [pin, setPin] = useState('');
  const [role, setRole] = useState('user');
  const [resetTarget, setResetTarget] = useState(null);
  const [resetPin, setResetPin] = useState('');
  const [error, setError] = useState('');

  const loadUsers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/users', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) setUsers(data.users || []);
    } catch {
      setError('Failed to load users.');
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  async function handleCreateUser(e) {
    e.preventDefault();
    setError('');
    if (!username.trim() || !/^\d{4}$/.test(pin)) {
      setError('Enter a username and an exact 4-digit PIN.');
      return;
    }
    try {
      const res = await fetch('/api/admin/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          username: username.trim().toLowerCase(),
          displayName: displayName.trim() || username.trim(),
          pin,
          role,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not create user.');
        return;
      }
      setUsername('');
      setDisplayName('');
      setPin('');
      setRole('user');
      showToast?.(`Created user @${data.user.username}`);
      loadUsers();
    } catch {
      setError('Network error creating user.');
    }
  }

  async function handleResetPin(targetUsername) {
    if (!/^\d{4}$/.test(resetPin)) {
      setError('New PIN must be exactly 4 digits.');
      return;
    }
    setError('');
    try {
      const res = await fetch(`/api/admin/users/${encodeURIComponent(targetUsername)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ pin: resetPin }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not reset PIN.');
        return;
      }
      setResetTarget(null);
      setResetPin('');
      showToast?.(`Updated PIN for @${targetUsername}`);
    } catch {
      setError('Network error resetting PIN.');
    }
  }

  async function handleDeleteUser(targetUsername) {
    if (!window.confirm(`Delete user @${targetUsername} and all of their planner data?`)) return;
    setError('');
    try {
      const res = await fetch(`/api/admin/users/${encodeURIComponent(targetUsername)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not delete user.');
        return;
      }
      showToast?.(`Deleted @${targetUsername}`);
      loadUsers();
    } catch {
      setError('Network error deleting user.');
    }
  }

  return (
    <section className="p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md">
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <div>
          <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
            Admin • Manage Users
          </h2>
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Registration is disabled publicly. Only admins can create or manage accounts.
          </p>
        </div>
        <span className="font-label text-label-sm px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary dark:bg-dark-surface-variant dark:text-dark-primary">
          {users.length} users
        </span>
      </div>

      {/* Create User Form */}
      <form onSubmit={handleCreateUser} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-xs items-end">
        <div className="flex flex-col gap-1">
          <label className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Username
          </label>
          <input
            type="text"
            value={username}
            onChange={e => setUsername(e.target.value)}
            placeholder="e.g. alex"
            className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-sm py-gutter-xs font-body text-body-sm text-light-on-surface dark:text-dark-on-surface"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Display Name
          </label>
          <input
            type="text"
            value={displayName}
            onChange={e => setDisplayName(e.target.value)}
            placeholder="e.g. Alex"
            className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-sm py-gutter-xs font-body text-body-sm text-light-on-surface dark:text-dark-on-surface"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            4-Digit PIN
          </label>
          <input
            type="text"
            inputMode="numeric"
            maxLength={4}
            value={pin}
            onChange={e => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
            placeholder="1234"
            className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-sm py-gutter-xs font-body text-body-sm text-light-on-surface dark:text-dark-on-surface tabular-nums"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Role
          </label>
          <select
            value={role}
            onChange={e => setRole(e.target.value)}
            className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-gutter-sm py-gutter-xs font-body text-body-sm text-light-on-surface dark:text-dark-on-surface"
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <button
          type="submit"
          className="px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-md hover:shadow-md transition-all"
        >
          Add user
        </button>
      </form>

      {error && (
        <p className="font-body text-body-sm text-light-error dark:text-dark-error">{error}</p>
      )}

      {/* Existing Users List */}
      {loading ? (
        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Loading users...
        </p>
      ) : (
        <div className="flex flex-col divide-y divide-light-outline-variant/50 dark:divide-dark-outline-variant/50">
          {users.map(u => {
            const isSelf = u.username === currentUser.username;
            return (
              <div key={u.id} className="py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <div className="w-9 h-9 rounded-full bg-light-surface-variant text-light-primary dark:bg-dark-surface-variant dark:text-dark-primary flex items-center justify-center font-headline text-title-sm shrink-0">
                    {(u.displayName || u.username).slice(0, 1).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-headline text-title-sm text-light-on-surface dark:text-dark-on-surface truncate">
                        {u.displayName}
                      </span>
                      <span className="font-label text-label-sm px-2 py-0.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {u.role}
                      </span>
                    </div>
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      @{u.username}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-gutter-xs">
                  {resetTarget === u.username ? (
                    <>
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={4}
                        value={resetPin}
                        onChange={e => setResetPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                        placeholder="New PIN"
                        className="w-24 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-2 py-1 font-body text-body-sm text-light-on-surface dark:text-dark-on-surface tabular-nums"
                      />
                      <button
                        type="button"
                        onClick={() => handleResetPin(u.username)}
                        className="px-3 py-1 rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-sm"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setResetTarget(null);
                          setResetPin('');
                        }}
                        className="px-2 py-1 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setResetTarget(u.username);
                        setResetPin('');
                      }}
                      className="px-3 py-1 rounded-full border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary"
                    >
                      Reset PIN
                    </button>
                  )}

                  {!isSelf && (
                    <button
                      type="button"
                      onClick={() => handleDeleteUser(u.username)}
                      className="px-3 py-1 rounded-full border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm text-light-error dark:text-dark-error hover:bg-light-error-container/40"
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
