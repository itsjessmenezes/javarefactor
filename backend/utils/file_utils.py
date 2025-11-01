from pathlib import Path
from utils.logger import logger

def ensure_directory(directory_path):
    """
    Garante que um diretório existe
    """
    try:
        directory_path.mkdir(parents=True, exist_ok=True)
        return True
    except Exception as e:
        logger.error(f"Erro ao criar diretório {directory_path}: {e}")
        return False

def write_file(file_path, content):
    """
    Escreve conteúdo em um arquivo
    """
    try:
        file_path.write_text(content, encoding='utf-8')
        logger.debug(f"Arquivo salvo: {file_path}")
        return True
    except Exception as e:
        logger.error(f"Erro ao escrever arquivo {file_path}: {e}")
        return False

def read_file(file_path):
    """
    Lê o conteúdo de um arquivo
    """
    try:
        return file_path.read_text(encoding='utf-8')
    except Exception as e:
        logger.error(f"Erro ao ler arquivo {file_path}: {e}")
        return None