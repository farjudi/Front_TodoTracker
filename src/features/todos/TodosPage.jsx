// src/features/todos/TodosPage.jsx
// هدف: صفحه‌ای برای نمایش، اضافه، ویرایش، علامت‌گذاری، و حذف تودوها با API بک‌اند
// استفاده: بعد از لاگین/ثبت‌نام به /todos رندر می‌شه
import React, { useState, useEffect } from 'react'; // useEffect برای لود اولیه
import Input from '../../components/common/Input.jsx'; // ورودی ساده
import Button from '../../components/common/Button.jsx'; // دکمه ساده
import { getTodos, addTodo, updateTodoTitle, markAsDone, deleteTodo } from './todosService'; // API calls

const TodosPage = () => {
  const [todos, setTodos] = useState([]); // state برای لیست تودوها
  const [newTitle, setNewTitle] = useState(''); // state برای عنوان تودوی جدید
  const [editId, setEditId] = useState(null); // state برای ID تودوی در حال ویرایش
  const [editTitle, setEditTitle] = useState(''); // state برای عنوان در حال ویرایش

  // useEffect برای لود تودوها وقتی صفحه لود می‌شه
  useEffect(() => {
    const fetchTodos = async () => {
      const data = await getTodos(); // فراخوانی API
      setTodos(data); // آپدیت state با داده‌ها
    };
    fetchTodos();
  }, []); // فقط یک بار اجرا می‌شه

  // تابع برای اضافه کردن تودوی جدید
  const handleAdd = async () => {
    if (newTitle.trim()) { // چک کردن ورودی خالی نباشه
      const newTodo = await addTodo(newTitle); // فراخوانی API
      setTodos([...todos, newTodo]); // اضافه کردن به لیست
      setNewTitle(''); // پاک کردن ورودی
    }
  };

  // تابع برای حذف تودو
  const handleDelete = async (id) => {
    await deleteTodo(id); // فراخوانی API
    setTodos(todos.filter(todo => todo.id !== id)); // حذف از لیست
  };

  // شروع ویرایش تودو
  const startEdit = (id, title) => {
    setEditId(id); // تنظیم ID برای ویرایش
    setEditTitle(title); // تنظیم عنوان فعلی
  };

  // تابع برای آپدیت عنوان
  const handleUpdate = async () => {
    if (editId && editTitle.trim()) { // چک کردن ورودی
      await updateTodoTitle(editId, editTitle); // فراخوانی API
      setTodos(todos.map(todo => 
        todo.id === editId ? { ...todo, title: editTitle } : todo
      )); // آپدیت لیست
      setEditId(null); // خروج از حالت ویرایش
      setEditTitle(''); // پاک کردن عنوان ویرایش
    }
  };

  // تابع برای علامت‌گذاری به‌عنوان انجام شده
  const handleMarkAsDone = async (id) => {
    await markAsDone(id); // فراخوانی API
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, done: true } : todo
    )); // آپدیت وضعیت
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center' }}>لیست تودوها</h2>
      {/* فرم برای اضافه کردن تودو */}
      <div style={{ marginBottom: '20px' }}>
        <Input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="عنوان تودوی جدید"
          style={{ width: '70%', marginRight: '10px' }}
        />
        <Button onClick={handleAdd} style={{ padding: '8px 16px' }}>
          اضافه کردن
        </Button>
      </div>
      {/* لیست تودوها */}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map(todo => (
          <li key={todo.id} style={{ marginBottom: '10px', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }}>
            {editId === todo.id ? (
              // فرم ویرایش
              <>
                <Input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  style={{ width: '60%', marginRight: '10px' }}
                />
                <Button onClick={handleUpdate} style={{ padding: '5px 10px' }}>
                  ذخیره
                </Button>
              </>
            ) : (
              // نمایش تودو
              <span style={{ marginRight: '10px' }}>
                {todo.title} {todo.done ? '(انجام شده)' : ''}
              </span>
            )}
            {/* دکمه‌ها */}
            <Button onClick={() => startEdit(todo.id, todo.title)} style={{ marginRight: '5px', padding: '5px 10px' }}>
              ویرایش
            </Button>
            <Button onClick={() => handleMarkAsDone(todo.id)} style={{ marginRight: '5px', padding: '5px 10px' }}>
              انجام شده
            </Button>
            <Button onClick={() => handleDelete(todo.id)} style={{ padding: '5px 10px' }}>
              حذف
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodosPage;