import React, { useState, useEffect, useRef } from 'react';
import './styles/App.css';
import FileExplorer from './components/FileExplorer';
import DiffViewer from './components/DiffViewer';
import ChatMessage from './components/ChatMessage';
import ExecutionControls from './components/ExecutionControls';
import {
  analyzeProject,
  validateRefactor,
  startRefactor,
  getRefactorStatus,
  getSupportedVersions,
  checkHealth,
  pauseRefactor,
  resumeRefactor,
  cancelRefactor,
  getFileContent,
} from './services/api';

function App() {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [supportedVersions, setSupportedVersions] = useState([]);
  const [refactorId, setRefactorId] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [files, setFiles] = useState([]);
  const [currentFile, setCurrentFile] = useState(null);
  const [originalCode, setOriginalCode] = useState('');
  const [refactoredCode, setRefactoredCode] = useState('');
  const [refactoredFiles, setRefactoredFiles] = useState(new Set());
  
  const messagesEndRef = useRef(null);
  const statusIntervalRef = useRef(null);
  const [conversationState, setConversationState] = useState('initial');
  const [refactorConfig, setRefactorConfig] = useState({
    projectPath: '',
    fromVersion: null,
    toVersion: null,
    outputPath: '',
    apiKey: ''
  });

  useEffect(() => {
    const initialize = async () => {
      try {
        await checkHealth();
        const versionsResponse = await getSupportedVersions();
        if (versionsResponse.success) {
          setSupportedVersions(versionsResponse.versions);
        }
        setMessages([{ 
          type: 'assistant', 
          text: 'Olá, será um prazer ajudar você! Me informe o caminho do projeto que precisa ser refatorado',
          timestamp: Date.now()
        }]);
        setConversationState('awaiting_path');
      } catch (error) {
        setMessages([{ 
          type: 'assistant', 
          text: 'Erro ao conectar com a API. Verifique se o backend está rodando em http://localhost:5001',
          timestamp: Date.now()
        }]);
      }
    };

    initialize();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (refactorId && isProcessing) {
      statusIntervalRef.current = setInterval(async () => {
        try {
          const response = await getRefactorStatus(refactorId);
          if (response.success) {
            const status = response.status;
            updateStatusMessage(status);
            setProgress(status.progress || 0);
            setIsPaused(status.status === 'paused');
            
            if (status.files && status.files.length > 0) {
              setFiles(status.files);
              const refactored = new Set();
              status.files.forEach(file => {
                if (file.status === 'completed') {
                  refactored.add(file.path);
                }
              });
              setRefactoredFiles(refactored);
            }
            
            if (status.status === 'completed' || status.status === 'error' || status.status === 'cancelled') {
              setIsProcessing(false);
              setIsPaused(false);
              if (statusIntervalRef.current) {
                clearInterval(statusIntervalRef.current);
              }
            }
          }
        } catch (error) {
          console.error('Erro ao buscar status:', error);
        }
      }, 1000);
    }

    return () => {
      if (statusIntervalRef.current) {
        clearInterval(statusIntervalRef.current);
      }
    };
  }, [refactorId, isProcessing]);

  const addMessage = (type, text) => {
    setMessages((prev) => [...prev, { type, text, timestamp: Date.now() }]);
  };
  
  const updateLastMessage = (text) => {
    setMessages((prev) => {
      const updated = [...prev];
      if (updated.length > 0) {
        updated[updated.length - 1] = { ...updated[updated.length - 1], text };
      }
      return updated;
    });
  };

  const updateStatusMessage = (status) => {
    const progressText = status.progress ? ` (${status.progress}%)` : '';
    const statusText = status.current_file 
      ? `Processando: ${status.current_file}${progressText}`
      : status.message;
    
    updateLastMessage(statusText);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    
    if (!inputValue.trim() || isProcessing) return;
    
    const userInput = inputValue.trim();
    addMessage('user', userInput);
    setInputValue('');
    
    try {
      switch (conversationState) {
        case 'awaiting_path':
          await handleProjectPath(userInput);
          break;
        case 'awaiting_versions':
          await handleVersions(userInput);
          break;
        case 'awaiting_confirmation':
          await handleConfirmation(userInput);
          break;
        default:
          addMessage('assistant', 'Por favor, informe o caminho do projeto que precisa ser refatorado.');
          setConversationState('awaiting_path');
      }
    } catch (error) {
      addMessage('assistant', `Erro: ${error.message}`);
      setIsProcessing(false);
    }
  };
  
  const handleProjectPath = async (path) => {
    setRefactorConfig(prev => ({ ...prev, projectPath: path }));
    
    addMessage('assistant', 'Analisando projeto...');
    
    try {
      const analyzeResponse = await analyzeProject(path);
      
      if (!analyzeResponse.success) {
        const errorMessage = analyzeResponse.error || 'Erro desconhecido';
        
        if (errorMessage.includes('não existe') || errorMessage.includes('not found')) {
          addMessage('assistant', ` O caminho "${path}" não foi encontrado.`);
          addMessage('assistant', 'Verifique se o caminho está correto e tente novamente.\n\nExemplo: /Users/seu-usuario/projetos/meu-projeto-java');
        } else if (errorMessage.includes('não fornecido')) {
          addMessage('assistant', ' Por favor, informe um caminho válido para o projeto.');
        } else {
          addMessage('assistant', ` Erro ao analisar o projeto: ${errorMessage}`);
          addMessage('assistant', 'Por favor, verifique o caminho e tente novamente.');
        }
        return;
      }
      
      if (analyzeResponse.total_files === 0) {
        addMessage('assistant', `⚠️ Nenhum arquivo Java encontrado em "${path}".`);
        addMessage('assistant', 'Certifique-se de que o caminho aponta para um projeto Java válido.');
        return;
      }
      
      addMessage('assistant', `✓ Encontrados ${analyzeResponse.total_files} arquivos Java`);
      const fileList = analyzeResponse.files.map(file => ({
        path: file.path,
        status: 'pending'
      }));
      setFiles(fileList);
      
      const versionsText = supportedVersions.join(', ');
      addMessage('assistant', `Agora me informe as versões de Java para a refatoração.\n\nFormato: "de X para Y"\nVersões disponíveis: ${versionsText}\n\nExemplo: "de 8 para 11"`);
      setConversationState('awaiting_versions');
      
    } catch (error) {
      if (error.response && error.response.status === 400) {
        addMessage('assistant', ` Caminho não encontrado ou inválido: "${path}"`);
        addMessage('assistant', 'Verifique se o caminho existe e está acessível.\n\nExemplo de caminho válido:\n/Users/seu-usuario/projetos/meu-projeto-java');
      } else if (error.message.includes('Network Error')) {
        addMessage('assistant', ' Erro de conexão. Verifique se o backend está rodando em http://localhost:5001');
      } else {
        addMessage('assistant', ` Não foi possível analisar o projeto.`);
        addMessage('assistant', 'Verifique se o caminho está correto e tente novamente.');
      }
    }
  };
  
  const handleVersions = async (input) => {
    const match = input.match(/de\s+(\d+)\s+para\s+(\d+)/i) || input.match(/(\d+)\s+para\s+(\d+)/) || input.match(/(\d+)\s+(\d+)/);
    
    if (!match) {
      addMessage('assistant', 'Não consegui entender. Por favor, use o formato: "de X para Y"\nExemplo: "de 8 para 11"');
      return;
    }
    
    const fromVersion = parseInt(match[1]);
    const toVersion = parseInt(match[2]);
    
    setRefactorConfig(prev => ({ ...prev, fromVersion, toVersion }));
    
    addMessage('assistant', 'Validando versões...');
    
    try {
      const validationResponse = await validateRefactor(fromVersion, toVersion);
      
      if (!validationResponse.success) {
        addMessage('assistant', `Erro: ${validationResponse.error}`);
        addMessage('assistant', 'Por favor, informe versões válidas.');
        return;
      }
      
      addMessage('assistant', `✓ Versões validadas: Java ${fromVersion} → Java ${toVersion}`);
      addMessage('assistant', `Features que serão aplicadas: ${validationResponse.features.join(', ')}`);
      addMessage('assistant', 'Deseja iniciar a refatoração? (sim/não)');
      setConversationState('awaiting_confirmation');
      
    } catch (error) {
      addMessage('assistant', `Erro: ${error.message}`);
      addMessage('assistant', 'Por favor, informe versões válidas.');
    }
  };
  
  const handleConfirmation = async (input) => {
    const confirmation = input.toLowerCase();
    
    if (confirmation.includes('sim') || confirmation.includes('s') || confirmation.includes('yes')) {
      await startRefactoring();
    } else if (confirmation.includes('não') || confirmation.includes('nao') || confirmation.includes('n') || confirmation.includes('no')) {
      addMessage('assistant', 'Refatoração cancelada. Deseja começar novamente? (sim/não)');
      setConversationState('initial');
    } else {
      addMessage('assistant', 'Por favor, responda com "sim" ou "não".');
    }
  };
  
  const startRefactoring = async () => {
    setIsProcessing(true);
    addMessage('assistant', 'Iniciando Java Legacy Refactor...');
    
    try {
      const refactorResponse = await startRefactor(
        refactorConfig.projectPath,
        refactorConfig.fromVersion,
        refactorConfig.toVersion,
        refactorConfig.outputPath || null,
        refactorConfig.apiKey || null,
        'copy'
      );
      
      if (!refactorResponse.success) {
        addMessage('assistant', `Erro: ${refactorResponse.error}`);
        setIsProcessing(false);
        return;
      }
      
      setRefactorId(refactorResponse.refactor_id);
      
    } catch (error) {
      addMessage('assistant', `Erro ao iniciar refatoração: ${error.message}`);
      setIsProcessing(false);
    }
  };

  const handleFileSelect = async (filePath) => {
    setCurrentFile(filePath);
    
    if (!refactorId) {
      setOriginalCode('');
      setRefactoredCode('');
      return;
    }

    const fileInfo = files.find(f => f.path === filePath);
    const fileStatus = fileInfo?.status || 'pending';

    try {
      const response = await getFileContent(refactorId, filePath);
      
      if (response.success) {
        setOriginalCode(response.original_content || '');
        setRefactoredCode(response.refactored_content || '');
      } else {
        if (fileStatus === 'pending') {
          setOriginalCode('// Arquivo aguardando processamento...\n// Clique em um arquivo já processado (com ✓) para visualizar as alterações.');
        } else if (fileStatus === 'processing') {
          setOriginalCode('// Arquivo sendo processado...\n// Aguarde a conclusão para visualizar as alterações.');
        } else {
          setOriginalCode('// Arquivo não disponível no momento.');
        }
        setRefactoredCode('');
      }
    } catch (error) {
      console.error('Erro ao carregar conteúdo do arquivo:', error);
      if (fileStatus === 'pending') {
        setOriginalCode('// Arquivo aguardando processamento...\n// Clique em um arquivo já processado (com ✓) para visualizar as alterações.');
      } else if (fileStatus === 'processing') {
        setOriginalCode('// Arquivo sendo processado no momento...\n// Aguarde a conclusão para visualizar as alterações.');
      } else {
        setOriginalCode('// Não foi possível carregar o conteúdo do arquivo.\n// Tente selecionar outro arquivo ou aguarde o processamento.');
      }
      setRefactoredCode('');
    }
  };

  const handlePause = async () => {
    if (!refactorId) return;
    
    try {
      await pauseRefactor(refactorId);
      setIsPaused(true);
      addMessage('assistant', '⏸ Execução pausada');
    } catch (error) {
      console.error('Erro ao pausar:', error);
    }
  };

  const handleResume = async () => {
    if (!refactorId) return;
    
    try {
      await resumeRefactor(refactorId);
      setIsPaused(false);
      addMessage('assistant', '▶ Execução retomada');
    } catch (error) {
      console.error('Erro ao retomar:', error);
    }
  };

  const handleCancel = async () => {
    if (!refactorId) return;
    
    try {
      await cancelRefactor(refactorId);
      setIsProcessing(false);
      setIsPaused(false);
      addMessage('assistant', '⏹ Execução cancelada');
      if (statusIntervalRef.current) {
        clearInterval(statusIntervalRef.current);
      }
    } catch (error) {
      console.error('Erro ao cancelar:', error);
    }
  };

  return (
    <div className="app">
      <FileExplorer 
        files={files}
        onFileSelect={handleFileSelect}
        currentFile={currentFile}
        refactoredFiles={refactoredFiles}
      />
      
      <DiffViewer 
        originalCode={originalCode}
        refactoredCode={refactoredCode}
        fileName={currentFile}
      />
      
      <div className="chat-panel">
        <div className="chat-header">Java Legacy Refactor</div>
        
        <ExecutionControls
          isProcessing={isProcessing}
          isPaused={isPaused}
          onPause={handlePause}
          onResume={handleResume}
          onCancel={handleCancel}
          progress={progress}
        />
        
        <div className="chat-messages">
          {messages.map((message, index) => (
            <ChatMessage
              key={index}
              message={message}
              type={message.type}
            />
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input-container">
          <form onSubmit={handleSendMessage} className="chat-input-wrapper">
            <input
              type="text"
              className="chat-input"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Digite sua mensagem..."
              disabled={isProcessing}
            />
            <button type="submit" className="send-button" disabled={isProcessing || !inputValue.trim()}>
              <span>▶</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
