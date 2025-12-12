import React, { useState } from 'react';
import { Button, Card } from '@repo/ui';
import { useUsers, useCreateUser } from '@/hooks/useUsers';

export const Users: React.FC = () => {
  const { data: users, isLoading, error } = useUsers();
  const createUser = useCreateUser();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    try {
      await createUser.mutateAsync({ email, name: name || undefined });
      setEmail('');
      setName('');
    } catch (error) {
      console.error('Failed to create user:', error);
    }
  };

  if (isLoading) {
    return <div>Loading users...</div>;
  }

  if (error) {
    return (
      <div className="text-red-600">
        Error loading users: {(error as Error).message}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Users</h2>
        <p className="mt-2 text-gray-600">Manage your application users</p>
      </div>

      <Card variant="bordered">
        <h3 className="text-xl font-semibold mb-4">Create New User</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email *
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 px-3 py-2 border"
              required
            />
          </div>
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 px-3 py-2 border"
            />
          </div>
          <Button
            type="submit"
            variant="primary"
            disabled={createUser.isPending}
          >
            {createUser.isPending ? 'Creating...' : 'Create User'}
          </Button>
        </form>
      </Card>

      <div className="space-y-4">
        <h3 className="text-xl font-semibold">All Users ({users?.length || 0})</h3>
        {users && users.length > 0 ? (
          <div className="grid gap-4">
            {users.map((user) => (
              <Card key={user.id} variant="bordered">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-lg">
                      {user.name || 'No name'}
                    </h4>
                    <p className="text-gray-600">{user.email}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      Created: {new Date(user.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card variant="bordered">
            <p className="text-gray-600">No users found. Create one above!</p>
          </Card>
        )}
      </div>
    </div>
  );
};
