import os
from pathlib import Path
from utils.logger import logger

class JavaFile:
    """
    Representa um arquivo Java com seu conteúdo e caminho
    """
    def __init__(self, path, content, relative_path):
        self.path = path
        self.content = content
        self.relative_path = relative_path

class ProjectAnalyzer:
    """
    Analisa um projeto Java e encontra todos os arquivos .java
    """
    
    def __init__(self, project_path):
        self.project_path = Path(project_path)
        self.java_files = []
    
    def analyze(self):
        """
        Encontra todos os arquivos Java no projeto
        """
        logger.info(f"Analisando projeto: {self.project_path}")
        
        if not self.project_path.exists():
            raise ValueError(f"O caminho do projeto não existe: {self.project_path}")
        
        java_files = []
        
        # Percorre todos os arquivos do projeto
        for root, _, files in os.walk(self.project_path):
            for file in files:
                if file.endswith('.java'):
                    file_path = Path(root) / file
                    try:
                        # Lê o conteúdo do arquivo
                        content = file_path.read_text(encoding='utf-8')
                        # Pega o caminho relativo
                        relative_path = str(file_path.relative_to(self.project_path))
                        
                        java_files.append(JavaFile(
                            path=str(file_path),
                            content=content,
                            relative_path=relative_path
                        ))
                        
                        logger.debug(f"Arquivo encontrado: {relative_path}")
                        
                    except Exception as e:
                        logger.warning(f"Não foi possível ler o arquivo {file_path}: {e}")
        
        self.java_files = java_files
        logger.info(f"Encontrados {len(java_files)} arquivos Java")
        return java_files