import React from 'react';
import '../styles/App.css';

const CodePanel = ({ title, code }) => {
  return (
    <div className="code-panel">
      <div className="code-panel-header">
        <span>📁</span>
        <span>{title}</span>
      </div>
      <div className="code-panel-content">
        <pre className="code-editor">
          {code || '// Selecione um arquivo para visualizar o código...'}
        </pre>
      </div>
    </div>
  );
};

export default CodePanel;

