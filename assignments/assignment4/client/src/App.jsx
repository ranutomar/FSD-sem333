import { useState } from 'react';

function App() {
  const [search, setSearch] = useState('');

  const documents = [
    'FSD-Node.pdf',
    'React-Notes.pdf',
    'JavaScript-Notes.pdf'
  ];

  const filteredDocuments = documents.filter(file =>
    file.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: '500px', margin: '40px auto' }}>
      <h2>FSD Notes Portal</h2>
      <input
        type="text"
        placeholder="Search notes"
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ padding: '8px', width: '100%', marginBottom: '16px' }}
      />
      {filteredDocuments.map(file => (
        <p key={file}>
          {file}{' '}
          <a href={`http://localhost:5000/files/${encodeURIComponent(file)}`}>
            Download
          </a>
        </p>
      ))}
    </div>
  );
}

export default App;
