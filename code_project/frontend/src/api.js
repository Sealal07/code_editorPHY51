const API_URL = "http://localhost:8000/api/snippets/";

// получение всех файлов и папок с БД
export const api = {
    fetchItems: async () => {
        const res = await fetch(API_URL); // get
        if (!res.ok) throw new Error('ошибка при загрузке файлов');
        return res.json();
    },
    // создание файла или папки вручную
    createItem: async (data) => {
        const res = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json'},
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error('ошибка при создании');
        return res.json();
    },
    //загрузка файла с компьютера
    uploadFile: async (formData) => {
        const res = await fetch(API_URL, { method: 'POST', body: formData });
        if (!res.ok) throw new Error('ошибка при загрузке файла');
        return res.json();
    },

    uploadFolder: async (file) => {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('full_path', file.webkitRelativePath);
        const res = await fetch(API_URL, { method: 'POST', body: formData });
        if (!res.ok) throw new Error('ошибка при загрузке папки');
        return res;
    },

    saveFileContent: async (id, content) => {
        const res = await fetch(`${API_URL}${id}/save_content/`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({content})
        });
        if (!res.ok) throw new Error('ошибка при сохранении');
        return res;
    },
    deleteItem: async (id) => {
        const res = await fetch(`${API_URL}${id}/`, {method: 'DELETE'});
        if (!res.ok) throw new Error('ошибка при удалении');
        return res;
    },
    
    moveItem: async (draggedId, targetFolderId) => {
        const res = await fetch(`${API_URL}${draggedId}/move_file/`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ parent_id: targetFolderId })
        });
        if (!res.ok) throw new Error('ошибка при перемещении');
        return res;
    }
}

