import React, { useEffect, useState } from 'react';
import { getPolls } from '../services/api';
import { Link } from 'react-router-dom';

export default function PollList() {
  const [polls, setPolls] = useState([]);

  useEffect(() => {
    // Fetch polls from backend
    getPolls()
      .then(res => setPolls(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h2>All Polls</h2>
      {polls.length === 0 && <p>No polls available.</p>}
      {polls.map(poll => (
        <div
          key={poll.id}
          style={{
            border: '1px solid #ccc',
            margin: '10px',
            padding: '10px',
            borderRadius: '5px',
          }}
        >
          <h3>{poll.title}</h3>
          <Link to={`/poll/${poll.id}`} style={{ marginRight: '10px' }}>
            Vote
          </Link>
          <Link to={`/results/${poll.id}`}>Results</Link>
        </div>
      ))}
    </div>
  );
}
