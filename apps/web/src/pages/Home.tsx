import React from 'react';
import { Button, Card } from '@repo/ui';
import { useNavigate } from 'react-router-dom';

export const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">
          Welcome to Fullstack App
        </h2>
        <p className="mt-2 text-gray-600">
          This is a modern fullstack monorepo with React and Node.js
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card variant="elevated">
          <h3 className="text-xl font-semibold mb-2">Frontend Stack</h3>
          <ul className="space-y-1 text-gray-600">
            <li>• React 18 with TypeScript</li>
            <li>• Vite for blazing fast dev experience</li>
            <li>• React Router for navigation</li>
            <li>• React Query for data fetching</li>
            <li>• Zustand for state management</li>
            <li>• Tailwind CSS for styling</li>
          </ul>
        </Card>

        <Card variant="elevated">
          <h3 className="text-xl font-semibold mb-2">Backend Stack</h3>
          <ul className="space-y-1 text-gray-600">
            <li>• Node.js with Express</li>
            <li>• TypeScript for type safety</li>
            <li>• Prisma ORM with PostgreSQL</li>
            <li>• CORS and Helmet for security</li>
            <li>• Morgan for logging</li>
            <li>• Docker Compose for database</li>
          </ul>
        </Card>
      </div>

      <div className="flex gap-4">
        <Button variant="primary" onClick={() => navigate('/users')}>
          View Users
        </Button>
        <Button
          variant="secondary"
          onClick={() =>
            window.open('http://localhost:3001/api/health', '_blank')
          }
        >
          Check API Health
        </Button>
      </div>
    </div>
  );
};
