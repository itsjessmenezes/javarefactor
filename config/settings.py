import os
from dotenv import load_dotenv

# Carrega as variáveis do arquivo .env
load_dotenv()

class Settings:
    # Configuração da OpenAI
    OPENAI_API_KEY = os.getenv('OPENAI_API_KEY')
    OPENAI_MODEL = os.getenv('OPENAI_MODEL', 'gpt-4-1106-preview')
    OPENAI_TEMPERATURE = float(os.getenv('OPENAI_TEMPERATURE', '0.1'))
    OPENAI_MAX_TOKENS = int(os.getenv('OPENAI_MAX_TOKENS', '4000'))
    
    # Configuração de tentativas
    MAX_RETRIES = int(os.getenv('MAX_RETRIES', '3'))
    RETRY_DELAY_MS = int(os.getenv('RETRY_DELAY_MS', '2000'))
    RATE_LIMIT_MS = int(os.getenv('RATE_LIMIT_MS', '1000'))
    
    # Versões Java suportadas
    SUPPORTED_VERSIONS = [6, 7, 8, 11, 17, 21]
    
    # Timeout das requisições
    REQUEST_TIMEOUT = int(os.getenv('REQUEST_TIMEOUT', '60'))

# Cria uma instância das configurações
settings = Settings()