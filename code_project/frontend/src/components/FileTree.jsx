import React from 'react';
import { Folder, FileCode, ChevronRight, ChevronDown, Trash2 } from 'lucide-react';

const FileTree = ({
    items = [], //список элементов
    parentId = null, //для текущего уровня вложенности
    level = 0, // уровень вложенности
    onFileClick, 
    onToggleFolder, //открытие/закрытие папки
    expandedFolders = {}, //объект состояний: какая папка открыта
    selectedFileId, // текущий файл
    onDelete, 
    onMove
}) => {
    // фильтруем элементы: берем только те, у которых parent_folder совпадает с текущем уровнем
    const nodes = items.filter(item => {
        const itemParent = item.parent_folder === null ? null : item.parent_folder;
        return itemParent === parentId;
    });
    return nodes.map(node => (
        <div
            key={node.id}
            draggable={true}
            onDragStart={(e) => {
                e.dataTransfer.setData('draggedId', node.id);
            }}
            onDragOver={(e) => {
                if (node.is_folder) e.preventDefault();
            }}  
            onDrop={(e)=>{
                e.preventDefault();
                const draggedId = e.dataTransfer.getData('draggedId');
                if (node.is_folder && draggedId !== String(node.id) && onMove){
                    onMove(draggedId, node.id);
                }
            }}
            style={{ marginLeft: `${level * 12}px` }}
        >
            <div
                className={`tree-item ${selectedFileId === node.id  ? 'selected' : ''}`}
            >
                <div
                    onClick={()=>node.is_folder ? onToggleFolder(node.id) : onFileClick(node)}
                >
                        {node.is_folder ? (
                            <>
                                {expandedFolders[node.id] ? <ChevronDown size={14}/> : <ChevronRight size={14}/>}
                                <Folder size={14} color='#e3b341' className='tree-icon-folder'/>
                            </>    
                        ) : (
                            <FileCode size={14} color='#ff6aff' className='tree-icon-file' />
                        )}
                        <span className='tree-text'>
                            {node.title}
                        </span>
                </div>
                <Trash2 size={14}  onClick={(e) => {e.stopPropagation(); onDelete(node.id) }} className='delete-icon'/>
            </div>
            {node.is_folder && expandedFolders[node.id] && (
                <FileTree
                    items={items}
                    parentId={node.id} 
                    level={level + 1}
                    onFileClick={onFileClick}
                    onToggleFolder={onToggleFolder}
                    expandedFolders={expandedFolders}
                    selectedFileId={selectedFileId}
                    onDelete={onDelete}
                    onMove={onMove}
                />
            )}
        </div>
    ));
};
export default FileTree;