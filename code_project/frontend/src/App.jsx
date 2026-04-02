import { useState, useEffect } from 'react'


function App() {
    const [snippets, setSnippets] = useState([]);

    useEffect(() => {
      fetch('http://localhost:8000/api/snippets')
        .then(res=>res.json())
        .then(data=>setSnippets(data))
        .catch(err=>console.log('Ошибка загрузки: ', err))
    }, []);

  return (
    <>
        <h1>Библиотека кодов</h1>
        <div style={{ display: 'grid', gap: '20px' }}>
            {snippets.map(s=>(
                <div key={s.id} style={{ border: '1px solid #444' }}>
                    <h2>{s.title}</h2>
                    <code>{s.code}</code>
                    <p>{s.language}</p>
                </div>
                ))}
        </div>
    </>
  );
}

export default App
