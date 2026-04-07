import React from "react";
import { Upload, Save, FilePlus, FolderPlus, FileUp } from 'lucide-react';

const Toolbar = ({ onFolderUpload, onFileUpload, onSave, isFileSelected, onNewFile, onNewFolder}) => {
    return (
        <div className="toolbar">
            <button onClick={onNewFile} className="toolbar-btn" title="Новый файл">
               <FilePlus size={16}/>
            </button>

            <button onClick={onNewFolder} className="toolbar-btn" title="Новая папка">
               <FolderPlus size={16}/>
            </button>

            <label className="toolbar-btn" title="Загрузить один файл">
                <FileUp size={16}/>
                <input type="file" hidden onChange={onFileUpload}/> 
            </label>

            <label className="toolbar-btn" title="Загрузить папку">
                <Upload size={16}/>
                <input type="file" hidden onChange={onFolderUpload} webkitdirectory='true' directory='true'/> 
            </label>

            {isFileSelected && (
                <button onClick={onSave} className="toolbar-btn save-btn">
                    <Save size={14} />
                </button>
            )}
        </div>
    );
}
export default Toolbar;