import React, { useState, useEffect } from 'react';
import AddBookModal from './AddBookModal';
import ConfirmModal from './ConfirmModal';

interface Book {
  id: number;
  title: string;
}

export default function BookManagement() {
  const [books, setBooks] = useState<Book[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [bookToDelete, setBookToDelete] = useState<number | null>(null);
  const [editingBook, setEditingBook] = useState<Book | null>(null);

  useEffect(() => {
    const savedBooks = localStorage.getItem('books');
    if (savedBooks) {
      setBooks(JSON.parse(savedBooks));
    } else {
      const defaultBooks: Book[] = [
        { id: 1, title: 'Clean Code' },
        { id: 2, title: 'Design Patterns' },
        { id: 3, title: 'Refactoring' },
        { id: 4, title: 'Domain-Driven Design' },
        { id: 5, title: 'The Pragmatic Programmer' }
      ];
      setBooks(defaultBooks);
      localStorage.setItem('books', JSON.stringify(defaultBooks));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('books', JSON.stringify(books));
  }, [books]);

  const handleAddBook = (title: string) => {
    const newBook: Book = {
      id: Math.max(0, ...books.map(b => b.id)) + 1,
      title
    };
    setBooks([...books, newBook]);
  };

  const handleEditBook = (book: Book) => {
    setEditingBook(book);
    setIsAddModalOpen(true);
  };

  const handleUpdateBook = (title: string) => {
    if (editingBook) {
      setBooks(books.map(book =>
        book.id === editingBook.id ? { ...book, title } : book
      ));
      setEditingBook(null);
    }
  };

  const handleDeleteClick = (bookId: number) => {
    setBookToDelete(bookId);
    setIsConfirmModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (bookToDelete !== null) {
      setBooks(books.filter(book => book.id !== bookToDelete));
      setBookToDelete(null);
    }
    setIsConfirmModalOpen(false);
  };

  const handleCancelDelete = () => {
    setBookToDelete(null);
    setIsConfirmModalOpen(false);
  };

  const handleCloseAddModal = () => {
    setIsAddModalOpen(false);
    setEditingBook(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gray-800 text-white py-6 px-4 text-center">
        <div className='text-4xl'>Quản lý sách</div>
        <div>Quản lý, chỉnh sửa và cập nhật danh sách hệ thống</div>
      </div>

      <div className="max-w-4xl mx-auto p-6 mt-5">
        <div className="flex justify-between items-center mb-6">
          <input
            type="text"
            placeholder="Nhập tiêu đề sách"
            className="flex-1  px-4 py-2 border border-gray-300 rounded-lg "
          />
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="ml-4 px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center"
          >
            <span className="text-lg">+</span>
            <span>Thêm sách</span>
          </button>
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-black text-gray-500 uppercase ">ID</th>
                <th className="px-6 py-3 text-left text-xs font-black text-gray-500 uppercase">Tiêu đề</th>
                <th className="px-6 py-3 text-center text-xs font-black text-gray-500 uppercase">Hành động</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {books.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-6 py-8 text-center text-gray-500">
                    Không có sách nào. Hãy thêm sách mới!
                  </td>
                </tr>
              ) : (
                books.map((book) => (
                  <tr key={book.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{book.id}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{book.title}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <div className="flex justify-center space-x-3">
                        <button
                          onClick={() => handleEditBook(book)}
                          className="text-blue-600 hover:text-blue-800 transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteClick(book.id)}
                          className="text-red-600 hover:text-red-800 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AddBookModal
        isOpen={isAddModalOpen}
        onClose={handleCloseAddModal}
        onSave={editingBook ? handleUpdateBook : handleAddBook}
        initialTitle={editingBook?.title}
        isEditing={!!editingBook}
      />

      <ConfirmModal
        isOpen={isConfirmModalOpen}
        onClose={handleCancelDelete}
        onConfirm={handleConfirmDelete}
        message="Bạn có chắc chắn muốn xóa?"
      />
    </div>
  );
}
