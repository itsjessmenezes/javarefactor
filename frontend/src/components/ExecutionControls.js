import React from 'react';
import { Pause, Play, Stop } from 'phosphor-react';
import '../styles/ExecutionControls.css';

const ExecutionControls = ({ isProcessing, isPaused, onPause, onResume, onCancel, progress }) => {
  if (!isProcessing) {
    return null;
  }

  return (
    <div className="execution-controls">
      <div className="progress-section">
        <div className="progress-bar-container">
          <div 
            className="progress-bar-fill" 
            style={{ width: `${progress || 0}%` }}
          />
        </div>
        <span className="progress-text">{progress || 0}%</span>
      </div>
      
      <div className="control-buttons">
        {!isPaused ? (
          <button 
            className="control-button pause-button" 
            onClick={onPause}
            title="Pausar execução"
          >
            <Pause size={18} weight="fill" />
            <span>Pausar</span>
          </button>
        ) : (
          <button 
            className="control-button resume-button" 
            onClick={onResume}
            title="Retomar execução"
          >
            <Play size={18} weight="fill" />
            <span>Retomar</span>
          </button>
        )}
        
        <button 
          className="control-button cancel-button" 
          onClick={onCancel}
          title="Cancelar execução"
        >
          <Stop size={18} weight="fill" />
          <span>Cancelar</span>
        </button>
      </div>
      
      {isPaused && (
        <div className="pause-indicator">
          <Pause size={16} weight="fill" />
          <span>Execução pausada</span>
        </div>
      )}
    </div>
  );
};

export default ExecutionControls;

