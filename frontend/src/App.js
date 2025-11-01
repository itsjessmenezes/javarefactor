import React, { useState, useEffect, useRef } from 'react';
import './styles/App.css';
import CodePanel from './components/CodePanel';
import ChatMessage from './components/ChatMessage';
import {
  analyzeProject,
  validateRefactor,
  startRefactor,
  getRefactorStatus,
  getSupportedVersions,
  checkHealth,
} from './services/api';

function App() {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [supportedVersions, setSupportedVersions] = useState([]);
  const [refactorId, setRefactorId] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [leftCode, setLeftCode] = useState('');
  const [rightCode, setRightCode] = useState('');
  const [currentFile, setCurrentFile] = useState(null);
  const messagesEndRef = useRef(null);
  const statusIntervalRef = useRef(null);
  
  // Estado da conversa
  const [conversationState, setConversationState] = useState('initial'); // initial, awaiting_path, awaiting_versions, awaiting_confirmation
  const [refactorConfig, setRefactorConfig] = useState({
    projectPath: '',
    fromVersion: null,
    toVersion: null,
    outputPath: '',
    apiKey: ''
  });

  useEffect(() => {
    // Verifica saúde da API e carrega versões suportadas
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
          text: 'Erro ao conectar com a API. Verifique se o backend está rodando em http://localhost:5000',
          timestamp: Date.now()
        }]);
      }
    };

    initialize();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    // Scroll para a última mensagem
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    // Polling do status da refatoração
    if (refactorId && isProcessing) {
      statusIntervalRef.current = setInterval(async () => {
        try {
          const response = await getRefactorStatus(refactorId);
          if (response.success) {
            const status = response.status;
            updateStatusMessage(status);
            
            if (status.status === 'completed' || status.status === 'error') {
              setIsProcessing(false);
              if (statusIntervalRef.current) {
                clearInterval(statusIntervalRef.current);
              }
            }
          }
        } catch (error) {
          console.error('Erro ao buscar status:', error);
        }
      }, 1000); // Atualiza a cada segundo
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
        addMessage('assistant', `Erro: ${analyzeResponse.error}`);
        addMessage('assistant', 'Por favor, informe outro caminho de projeto.');
        return;
      }
      
      addMessage('assistant', `✓ Encontrados ${analyzeResponse.total_files} arquivos Java`);
      
      const versionsText = supportedVersions.join(', ');
      addMessage('assistant', `Agora me informe as versões de Java para a refatoração.\n\nFormato: "de X para Y"\nVersões disponíveis: ${versionsText}\n\nExemplo: "de 8 para 11"`);
      setConversationState('awaiting_versions');
      
    } catch (error) {
      addMessage('assistant', `Erro ao analisar projeto: ${error.message}`);
      addMessage('assistant', 'Por favor, informe outro caminho de projeto.');
    }
  };
  
  const handleVersions = async (input) => {
    // Tenta extrair versões do input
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
      
      // Mostra exemplo de código
      setLeftCode(`package com.example.java.bootstrap;

import javax.annotation.PostConstruct;
import javax.inject.Inject;
import javax.inject.Singleton;
import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.Stream;
import java.util.logging.Level;
import java.util.logging.Logger;

@Startup
@Singleton
public class Bootstrap {
    @Inject
    private Logger LOG;
    
    @Inject
    private TaskRepository taskRepository;
    
    @PostConstruct
    public void init() {
        LOG.log(Level.INFO, "bootstrapping application...");
        
        Stream.of("first", "second")
            .map(s -> {
                Task task = new Task();
                task.setName("My" + s + "task");
                task.setDescription("The description of my" + s + "task");
                task.setStatus(Task.Status.TODO);
                return task;
            })
            .map(data -> taskRepository.save(data))
            .collect(Collectors.toList())
            .forEach(task -> LOG.log(Level.INFO, "task saved: {0}", new Object[]{task}));
    }
}`);
      setRightCode(`package com.example.java.bootstrap;

import javax.annotation.PostConstruct;
import javax.inject.Inject;
import javax.inject.Singleton;
import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.Stream;
import java.util.logging.Level;
import java.util.logging.Logger;

@Startup
@Singleton
public class Bootstrap {
    @Inject
    private Logger LOG;
    
    @Inject
    private TaskRepository taskRepository;
    
    @PostConstruct
    public void init() {
        LOG.log(Level.INFO, "bootstrapping application...");
        
        // Refatorado para Java ${refactorConfig.toVersion}: uso de var para inferência de tipo
        var tasks = Stream.of("first", "second")
            .map(s -> {
                var task = new Task();
                task.setName("My" + s + "task");
                task.setDescription("The description of my" + s + "task");
                task.setStatus(Task.Status.TODO);
                return task;
            })
            .map(taskRepository::save)
            .collect(Collectors.toList());
        
        tasks.forEach(task -> LOG.log(Level.INFO, "task saved: {0}", task));
    }
}`);
      
    } catch (error) {
      addMessage('assistant', `Erro ao iniciar refatoração: ${error.message}`);
      setIsProcessing(false);
    }
  };

  return (
    <div className="app">
      <CodePanel title="src > main > java > com > example > java > bootstrap" code={leftCode} />
      <CodePanel title="src > main > java > com > example > java > bootstrap (Refatorado)" code={rightCode} />
      
      <div className="chat-panel">
        <div className="chat-header">Java Legacy Refactor</div>
        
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

