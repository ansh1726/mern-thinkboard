import React from 'react';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router';

const NotesNotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-700 mb-4">No Notes Found</h2>
        <p className="text-gray-500 mb-8">Start creating your first note!</p>
        <button
          onClick={() => navigate('/create')}
          className="btn btn-primary gap-2"
        >
          <Plus size={20} />
          Create Note
        </button>
      </div>
    </div>
  );
};

export default NotesNotFound;
