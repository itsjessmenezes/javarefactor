import React, { useMemo, useCallback } from 'react';
import { FileCode, Sparkle } from 'phosphor-react';
import '../styles/DiffViewer.css';

const DiffViewer = ({ originalCode, refactoredCode, fileName }) => {
  // Função para calcular diferenças entre duas versões
  const computeDiff = useCallback((original, refactored) => {
    const result = [];
    let i = 0, j = 0;

    while (i < original.length || j < refactored.length) {
      if (i < original.length && j < refactored.length && original[i] === refactored[j]) {
        // Linha igual
        result.push({
          type: 'equal',
          originalLine: i + 1,
          refactoredLine: j + 1,
          content: original[i]
        });
        i++;
        j++;
      } else {
        // Encontrar próxima linha comum
        let foundMatch = false;
        
        // Verifica se a próxima linha original está no refatorado
        for (let k = j; k < Math.min(j + 5, refactored.length); k++) {
          if (i < original.length && original[i] === refactored[k]) {
            // Linhas adicionadas
            for (let l = j; l < k; l++) {
              result.push({
                type: 'added',
                originalLine: null,
                refactoredLine: l + 1,
                content: refactored[l]
              });
            }
            j = k;
            foundMatch = true;
            break;
          }
        }

        if (!foundMatch) {
          // Verifica se a próxima linha refatorada está no original
          for (let k = i; k < Math.min(i + 5, original.length); k++) {
            if (j < refactored.length && original[k] === refactored[j]) {
              // Linhas removidas
              for (let l = i; l < k; l++) {
                result.push({
                  type: 'removed',
                  originalLine: l + 1,
                  refactoredLine: null,
                  content: original[l]
                });
              }
              i = k;
              foundMatch = true;
              break;
            }
          }
        }

        if (!foundMatch) {
          // Linha modificada
          if (i < original.length && j < refactored.length) {
            result.push({
              type: 'removed',
              originalLine: i + 1,
              refactoredLine: null,
              content: original[i]
            });
            result.push({
              type: 'added',
              originalLine: null,
              refactoredLine: j + 1,
              content: refactored[j]
            });
            i++;
            j++;
          } else if (i < original.length) {
            result.push({
              type: 'removed',
              originalLine: i + 1,
              refactoredLine: null,
              content: original[i]
            });
            i++;
          } else if (j < refactored.length) {
            result.push({
              type: 'added',
              originalLine: null,
              refactoredLine: j + 1,
              content: refactored[j]
            });
            j++;
          }
        }
      }
    }

    return result;
  }, []);

  // Calcula as diferenças entre o código original e refatorado
  const diff = useMemo(() => {
    if (!originalCode || !refactoredCode) return null;

    const originalLines = originalCode.split('\n');
    const refactoredLines = refactoredCode.split('\n');
    
    // Algoritmo simples de diff (LCS - Longest Common Subsequence)
    const diff = computeDiff(originalLines, refactoredLines);
    
    return diff;
  }, [originalCode, refactoredCode, computeDiff]);

  const renderLine = (line) => {
    let className = 'diff-line';
    let gutter = '';
    let marker = '';

    switch (line.type) {
      case 'added':
        className += ' added';
        gutter = line.refactoredLine;
        marker = '+';
        break;
      case 'removed':
        className += ' removed';
        gutter = line.originalLine;
        marker = '-';
        break;
      case 'equal':
        className += ' equal';
        gutter = line.originalLine;
        marker = ' ';
        break;
      default:
        break;
    }

    return (
      <div key={`${line.type}-${line.originalLine}-${line.refactoredLine}`} className={className}>
        <span className="line-number">{gutter}</span>
        <span className="line-marker">{marker}</span>
        <span className="line-content">{line.content || ' '}</span>
      </div>
    );
  };

  if (!originalCode && !refactoredCode) {
    return (
      <div className="diff-viewer">
        <div className="diff-empty">
          Selecione um arquivo para visualizar as alterações
        </div>
      </div>
    );
  }

  if (!refactoredCode) {
    return (
      <div className="diff-viewer">
        <div className="diff-panel">
          <div className="diff-panel-header">
            <FileCode size={18} weight="regular" />
            <span className="file-name">{fileName || 'Original'}</span>
          </div>
          <div className="diff-panel-content">
            <pre className="code-content">
              {originalCode.split('\n').map((line, index) => (
                <div key={index} className="diff-line equal">
                  <span className="line-number">{index + 1}</span>
                  <span className="line-marker"> </span>
                  <span className="line-content">{line || ' '}</span>
                </div>
              ))}
            </pre>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="diff-viewer">
      <div className="diff-panel">
        <div className="diff-panel-header original">
          <FileCode size={18} weight="regular" />
          <span className="file-name">{fileName || 'Original'}</span>
          <span className="badge">Original</span>
        </div>
        <div className="diff-panel-content">
          <pre className="code-content">
            {diff && diff.map(line => line.type !== 'added' && renderLine(line))}
          </pre>
        </div>
      </div>

      <div className="diff-panel">
        <div className="diff-panel-header refactored">
          <Sparkle size={18} weight="fill" />
          <span className="file-name">{fileName || 'Refatorado'}</span>
          <span className="badge refactored">Refatorado</span>
        </div>
        <div className="diff-panel-content">
          <pre className="code-content">
            {diff && diff.map(line => line.type !== 'removed' && renderLine(line))}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default DiffViewer;

