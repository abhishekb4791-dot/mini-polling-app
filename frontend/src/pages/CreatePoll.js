import React, { useState } from 'react';
import { createPoll } from '../services/api';
import { useNavigate } from 'react-router-dom';

function CreatePoll() {
  const [title, setTitle] = useState('');
  const [options, setOptions] = useState(['', '']);
  const navigate = useNavigate();

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const addOption = () => setOptions([...options, '']);

  const handleSubmit = () => {
    const validOptions = options.filter(opt => opt.trim() !== '');
    if (!title || validOptions.length < 2) return alert('Title and at least 2 options required');
    createPoll({ title, options: validOptions }).then(() => navigate('/')).catch(err => console.log(err));
  };

  return (
    <div>
      <h2>Create Poll</h2>
      <input
        type="text"
        placeholder="Poll Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ display: 'block', marginBottom: '10px', width: '300px' }}
      />
      {options.map((opt, idx) => (
        <input
          key={idx}
          type="text"
          placeholder={`Option ${idx + 1}`}
          value={opt}
          onChange={(e) => handleOptionChange(idx, e.target.value)}
          style={{ display: 'block', marginBottom: '5px', width: '300px' }}
        />
      ))}
      <button onClick={addOption} style={{ marginRight: '10px' }}>Add Option</button>
      <button onClick={handleSubmit}>Create</button>
    </div>
  );
}

export default CreatePoll;
