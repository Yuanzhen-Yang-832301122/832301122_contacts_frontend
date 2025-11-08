import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_BASE = 'http://localhost:3000';

function App() {
  const [contacts, setContacts] = useState([]);
  const [currentContact, setCurrentContact] = useState({ name: '', phone: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const response = await axios.get(`${API_BASE}/contacts`);
      setContacts(response.data);
    } catch (error) {
      alert('获取联系人失败');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentContact({ ...currentContact, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!currentContact.name || !currentContact.phone) {
      alert('请填写完整信息');
      return;
    }

    try {
      if (editingId) {
        await axios.put(`${API_BASE}/contacts/${editingId}`, currentContact);
        alert('修改成功！');
      } else {
        await axios.post(`${API_BASE}/contacts`, currentContact);
        alert('添加成功！');
      }
      fetchContacts();
      handleCancel();
    } catch (error) {
      alert('操作失败');
    }
  };

  const handleEdit = (contact) => {
    setCurrentContact({ name: contact.name, phone: contact.phone });
    setEditingId(contact.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('确定删除？')) {
      try {
        await axios.delete(`${API_BASE}/contacts/${id}`);
        alert('删除成功！');
        fetchContacts();
      } catch (error) {
        alert('删除失败');
      }
    }
  };

  const handleCancel = () => {
    setCurrentContact({ name: '', phone: '' });
    setEditingId(null);
  };

  return (
    <div className="app">
      <h1>通讯录</h1>
      
      <form onSubmit={handleSubmit} className="contact-form">
        <input
          type="text"
          name="name"
          placeholder="姓名"
          value={currentContact.name}
          onChange={handleInputChange}
        />
        <input
          type="text"
          name="phone"
          placeholder="电话"
          value={currentContact.phone}
          onChange={handleInputChange}
        />
        <button type="submit">
          {editingId ? '更新' : '添加'}
        </button>
        {editingId && (
          <button type="button" onClick={handleCancel}>
            取消
          </button>
        )}
      </form>

      <ul className="contact-list">
        {contacts.map(contact => (
          <li key={contact.id}>
            <span>{contact.name} - {contact.phone}</span>
            <div>
              <button 
                className="edit-btn"
                onClick={() => handleEdit(contact)}
              >
                修改
              </button>
              <button 
                className="delete-btn"
                onClick={() => handleDelete(contact.id)}
              >
                删除
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;