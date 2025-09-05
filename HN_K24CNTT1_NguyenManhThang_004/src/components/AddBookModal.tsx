import React, { useState, useEffect } from 'react';

interface AddBookModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (title: string) => void;
  initialTitle?: string;
  isEditing?: boolean;
}

export default function AddBookModal({ 
  isOpen, 
  onClose, 
  onSave, 
  initialTitle = '', 
  isEditing = false 
}: AddBookModalProps) {
  const [title, setTitle] = useState(initialTitle);

  useEffect(() => {
    setTitle(initialTitle);
  }, [initialTitle, isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    if (title.trim()) {
      onSave(title.trim());
      setTitle('');
      onClose();
    }
  };


  return (
    <div className="flex items-center justify-center">
      <div className="bg-white rounded-lg p-6 w-96 shadow-xl">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          {isEditing ? 'Chỉnh sửa sách' : 'Thêm sách mới'}
        </h3>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nhập tên sách..."
          className="w-full px-3 py-2 border border-gray-300 rounded-md mb-5"
          autoFocus
        />
        <div className="flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md"
          >
            Hủy
          </button>
          <button
            onClick={handleSave}
            disabled={!title.trim()}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md "
          >
            {isEditing ? 'Cập nhật' : 'Thêm sách'}
          </button>
        </div>
      </div>
    </div>
  );
}
