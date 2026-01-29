import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getResults } from '../services/api';

function PollResults() {
  const { id } = useParams();
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    getResults(id)
      .then(res => {
        // Safety check: ensure res.data exists and has options
        if (res.data && Array.isArray(res.data.options)) {
          setResults(res.data);
        } else {
          setError("Invalid data format from server.");
        }
      })
      .catch(err => {
        console.error(err);
        setError("Failed to fetch results.");
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div style={{ color: "red" }}>{error}</div>;
  if (!results) return <div>No results found.</div>;

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
      <h2>Results for: {results.title || "Untitled Poll"}</h2>
      <div style={{ marginTop: "20px" }}>
        {results.options.map((opt, idx) => (
          <div
            key={idx}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "10px",
              borderBottom: "1px solid #ddd"
            }}
          >
            <span>{opt.text ?? "No text"}</span>
            <span>{opt.votes ?? 0} votes</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PollResults;
