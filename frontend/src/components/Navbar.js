import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={{ padding: '10px', backgroundColor: '#282c34', color: 'white' }}>
      <Link to="/" style={{ margin: '0 10px', color: 'white' }}>Polls</Link>
      <Link to="/create" style={{ margin: '0 10px', color: 'white' }}>Create Poll</Link>
      <Link to="/login" style={{ margin: '0 10px', color: 'white' }}>Login</Link>
    </nav>
  );
}

export default Navbar;
