import React, { useState, useEffect } from 'react';
import Toolbar from './components/Toolbar';
import FileTree from './components/FileTree';
import { api } from './api';
import Editor from '@monaco-editor/react';
import './App.css';


function App() {
   const [items, setItems] = useState([]); //список всех файлов и папок
   const [selectedFile, setSelectedFile] = useState(null); //объект выбранного файла
   const [code, setCode] = useState('');//текущий текст в редакторе
   const [expandedFolders, setExpandedFolders] = useState({});//состояние раскрытых папок

   useEffect(()=>{ fetchItems(); }, []); //один раз при загрузке страницы

   const fetchItems = () =>{
    api.fetchItems()
      .then(data => {
        console.log(data);
        setItems(data);
      }
      )
      .catch(err => console.error('Ошибка загрузки: ', err));
   };

   const handleNewFile = async () => {
       const name = prompt("Имя файла (с расширением)");
       if (!name) return;

       const parentId = selectedFile?.is_folder ? selectedFile.id : (selectedFile?.parent_folder || null);
       try {
            const newItem = await api.createItem({
              title: name,
              is_folder: false,
              parent_folder: parentId
            });
            setItems(prev => [...prev, newItem]);
       } catch (err) {console.error('Ошибка создания файла:', err)}
   };
   const handleNewFolder = async () => {
       const name = prompt("Имя папки:");
       if (!name) return;

       const parentId = selectedFile?.is_folder ? selectedFile.id : (selectedFile?.parent_folder || null);
       try {
            const newItem = await api.createItem({
              title: name,
              is_folder: true,
              parent_folder: parentId
            });
            setItems(prev => [...prev, newItem]);
       } catch (err) {console.error('Ошибка создания папки:', err)}
   };

   const handleFileUpload = async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const formData = new FormData();
      formData.append('file', file);
      const parentId = selectedFile?.is_folder ? selectedFile.id : (selectedFile?.parent_folder || '');
      if (parentId) formData.append('parent_folder', parentId);
      try {
        const newItem = await api.uploadFile(formData);
        setItems(prev => [...prev, newItem]);
      }
      catch(err) { console.error('Ошибка загрузки файла:', err);}
   };

   const handleFolderUpload = async (e) => {
      const files = e.target.files;
      try {
          for (let file of files){
            await api.uploadFolder(file);
          }
          fetchItems();      
        }catch (err) { console.error('Ошибка загрузки папки:', err);}
   };
   const handleSave = async () => {
      if (!selectedFile || selectedFile.is_folder) return;
      try {
        const response = await api.saveFileContent(selectedFile.id, code);
        if (response.ok) {
          setItems(prev => prev.map(item => 
            item.id === selectedFile.id ? {...item, content: code} : item))
        };
      } catch (err) { console.error('Ошибка сохранения: ', err);}
   };


   const handleDelete = async (id) => {
      if (!window.confirm('Удалить этот элемент?')) return;
      try {
          const res = await api.deleteItem(id);
          if (res.ok){
            setItems(prev => prev.filter(item => item.id !== id));
            if (selectedFile?.id === id) setSelectedFile(null);
          }

      }catch (err) { console.error('Ошибка удаления: ', err);}

   };
   const handleMove = async (draggedId, targetFolderId) => {
    try{
      const res = await api.moveItem(draggedId,targetFolderId);
      if (res.ok) fetchItems();
    }catch (err) { console.error('Ошибка перемещения: ', err);}
   };

   useEffect(()=>{
     const handleKeyDown = (e) => {
      if (e.ctrlKey && e.key === 's' ){
        e.preventDefault();
        handleSave();
      }
     };
     window.addEventListener('keydown', handleKeyDown);
     return () => window.removeEventListener('keydown', handleKeyDown);

   }, [selectedFile, code]);

   return (
      <div className='app-container'>
          <div style={{ flexShrink: 0}}>
            <Toolbar
              onFolderUpload={handleFolderUpload}
              onFileUpload={handleFileUpload}
              onSave={handleSave}
              isFileSelected={!!selectedFile && !selectedFile.is_folder}
              onNewFile={handleNewFile}
              onNewFolder={handleNewFolder}
            />
        </div>
        <div className='main-content'>
          <aside className='asidebar'>
            <FileTree 
              items={items}
              parentId={null} 
              onFileClick={(file) => {
                setSelectedFile(file);
                setCode(file.content || '');
              }}
              onToggleFolder={(id) => setExpandedFolders(p => ({...p, [id]: !p[id] }))}
              expandedFolders={expandedFolders}
              selectedFileId={selectedFile?.id}
              onDelete={handleDelete}
              onMove={handleMove}
            />
          </aside>
          <main className='editor-container'>
            {selectedFile && !selectedFile.is_folder ? (
              <Editor 
                key={selectedFile.id}
                theme='vs-dark'
                language={selectedFile.language || 'javascript'}
                value={code}
                height='100%'
                onChange={(val)=> setCode(val)}
                options={{ automaticLayout: true, fontSize: 14 }}
              />
            ) : (
              <div className='no-file-selected'>
                Выберите файл
              </div>
            )}
          </main>
        </div>
      </div>
   );
}
export default App;
