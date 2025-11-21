import React, { useState } from 'react';

export default function App() {
  const [prompt, setPrompt] = useState('');
  const [image, setImage] = useState(null);

  const generateImage = async () => {
    const res = await fetch('http://localhost:3001/api/generate-image', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt })
    });
    const data = await res.json();
    setImage(data.url);
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>AI Media Studio</h1>
      <input value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="Enter prompt"/>
      <button onClick={generateImage}>Generate Image</button>
      {image && <img src={image} alt="result" style={{ width: 400, marginTop: 20 }}/>}
    </div>
  );
}