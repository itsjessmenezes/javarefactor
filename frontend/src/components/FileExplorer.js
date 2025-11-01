import React, { useState } from 'react';
import { 
  Folder, 
  FolderOpen, 
  FileCode, 
  CheckCircle, 
  XCircle, 
  Clock 
} from 'phosphor-react';
import '../styles/FileExplorer.css';

const FileExplorer = ({ files, onFileSelect, currentFile, refactoredFiles }) => {
  const [expandedFolders, setExpandedFolders] = useState(new Set());

  // Organiza arquivos em estrutura de árvore
  const buildFileTree = (files) => {
    const tree = {};
    
    files.forEach(file => {
      const parts = file.path.split('/');
      let current = tree;
      
      parts.forEach((part, index) => {
        if (index === parts.length - 1) {
          // É um arquivo
          if (!current._files) current._files = [];
          current._files.push({
            name: part,
            path: file.path,
            status: file.status
          });
        } else {
          // É uma pasta
          if (!current[part]) {
            current[part] = {};
          }
          current = current[part];
        }
      });
    });
    
    return tree;
  };

  const toggleFolder = (path) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(path)) {
      newExpanded.delete(path);
    } else {
      newExpanded.add(path);
    }
    setExpandedFolders(newExpanded);
  };

  const renderTree = (tree, path = '') => {
    const entries = Object.entries(tree).filter(([key]) => key !== '_files');
    const files = tree._files || [];

    return (
      <>
        {entries.map(([name, subtree]) => {
          const fullPath = path ? `${path}/${name}` : name;
          const isExpanded = expandedFolders.has(fullPath);
          
          return (
            <div key={fullPath} className="folder-item">
              <div 
                className="folder-name"
                onClick={() => toggleFolder(fullPath)}
              >
                <span className="folder-icon">
                  {isExpanded ? <FolderOpen size={18} weight="fill" /> : <Folder size={18} weight="fill" />}
                </span>
                <span>{name}</span>
              </div>
              {isExpanded && (
                <div className="folder-content">
                  {renderTree(subtree, fullPath)}
                </div>
              )}
            </div>
          );
        })}
        {files.map(file => {
          const isSelected = currentFile === file.path;
          const isRefactored = refactoredFiles.has(file.path);
          
          return (
            <div
              key={file.path}
              className={`file-item ${isSelected ? 'selected' : ''} ${isRefactored ? 'refactored' : ''}`}
              onClick={() => onFileSelect(file.path)}
            >
              <span className="file-icon">
                <FileCode size={18} weight="regular" />
              </span>
              <span className="file-name">{file.name}</span>
              {file.status === 'processing' && (
                <span className="file-status processing">
                  <Clock size={16} weight="bold" />
                </span>
              )}
              {file.status === 'completed' && (
                <span className="file-status completed">
                  <CheckCircle size={16} weight="fill" />
                </span>
              )}
              {file.status === 'error' && (
                <span className="file-status error">
                  <XCircle size={16} weight="fill" />
                </span>
              )}
            </div>
          );
        })}
      </>
    );
  };

  const fileTree = buildFileTree(files);

  return (
    <div className="file-explorer">
      <div className="file-explorer-header">
        <span>📁 EXPLORER</span>
      </div>
      <div className="file-explorer-content">
        {files.length === 0 ? (
          <div className="empty-state">
            Nenhum arquivo encontrado
          </div>
        ) : (
          renderTree(fileTree)
        )}
      </div>
    </div>
  );
};

export default FileExplorer;

