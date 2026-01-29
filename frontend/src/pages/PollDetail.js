import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPollById, votePoll } from '../services/api';

function PollDetail() {
  const { id } = useParams();
  const [poll, setPoll] = useState(null);
  const [selectedOption, setSelectedOption] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    getPollById(id).then(res => setPoll(res.data)).catch(err => console.log(err));
  }, [id]);

  const handleVote = () => {
    if (!selectedOption) return alert('Select an option');
    votePoll(id, selectedOption).then(() => {
      navigate(`/results/${id}`);
    }).catch(err => console.log(err));
  };

  if (!poll) return <div>Loading...</div>;

  return (
    <div>
      <h2>{poll.title}</h2>
      {poll.options.map((opt, idx) => (
        <div key={idx}>
          <input
            type="radio"
            name="option"
            value={opt}
            onChange={(e) => setSelectedOption(e.target.value)}
          />
          {opt}
        </div>
      ))}
      <button onClick={handleVote} style={{ marginTop: '10px' }}>Vote</button>
    </div>
  );
}

export default PollDetail;
