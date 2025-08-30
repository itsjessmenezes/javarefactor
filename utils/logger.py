import logging
import sys

def setup_logger():
    """
    Configura o sistema de logging
    """
    logging.basicConfig(
        level=logging.INFO,
        format='%(asctime)s - %(levelname)s - %(message)s',
        handlers=[
            logging.StreamHandler(sys.stdout),
            logging.FileHandler('refactoring.log', encoding='utf-8')
        ]
    )
    return logging.getLogger(__name__)

# Cria o logger global
logger = setup_logger()