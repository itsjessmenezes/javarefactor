import time
from pathlib import Path
from tqdm import tqdm
from core.version_manager import VersionManager
from core.project_analyzer import ProjectAnalyzer, JavaFile
from ai.openai_service import OpenAIService
from utils.file_utils import ensure_directory, write_file
from utils.logger import logger
from config.settings import settings

class RefactoringEngine:
    """
    Motor principal de refatoração
    """
    
    def __init__(self, project_path, from_version, to_version, output_path, api_key=None):
        """
        Inicializa o motor de refatoração
        """
        # Valida as versões
        VersionManager.validate_versions(from_version, to_version)
        
        self.project_path = project_path
        self.from_version = from_version
        self.to_version = to_version
        self.output_path = output_path
        self.api_key = api_key
        
        # Inicializa os componentes
        self.analyzer = ProjectAnalyzer(project_path)
        self.ai_service = OpenAIService(api_key)
        self.target_features = VersionManager.get_features_between_versions(from_version, to_version)
        
        logger.info(f"🎯 Refatorando de Java {from_version} para Java {to_version}")
        logger.info(f"📋 Features alvo: {', '.join(self.target_features)}")
    
    def execute_refactoring(self):
        """
        Executa o processo completo de refatoração
        """
        # Analisa o projeto
        java_files = self.analyzer.analyze()
        
        if not java_files:
            logger.warning("⚠️ Nenhum arquivo Java encontrado no projeto")
            return
        
        success_count = 0
        failed_files = []
        
        # Barra de progresso
        with tqdm(total=len(java_files), desc="Refatorando arquivos") as pbar:
            for java_file in java_files:
                try:
                    # Processa cada arquivo
                    self._process_file(java_file)
                    success_count += 1
                    pbar.set_postfix_str(f"✅ {java_file.relative_path}")
                    
                except Exception as e:
                    # Em caso de erro, salva o original
                    error_msg = f"Falha no arquivo {java_file.relative_path}: {e}"
                    logger.error(error_msg)
                    failed_files.append((java_file.relative_path, str(e)))
                    
                    # Salva o arquivo original como fallback
                    self._save_file(java_file, java_file.content)
                    pbar.set_postfix_str(f"❌ {java_file.relative_path}")
                    
                finally:
                    pbar.update(1)
                    # Espera para não sobrecarregar a API
                    time.sleep(settings.RATE_LIMIT_MS / 1000)
        
        # Mostra o resumo
        self._print_summary(success_count, failed_files)
    
    def _process_file(self, java_file):
        """
        Processa um único arquivo Java
        """
        logger.info(f"🔄 Processando: {java_file.relative_path}")
        
        # Refatora o código usando OpenAI
        refactored_code = self.ai_service.refactor_code(
            code=java_file.content,
            from_version=self.from_version,
            to_version=self.to_version,
            target_features=self.target_features
        )
        
        # Salva o arquivo refatorado
        self._save_file(java_file, refactored_code)
        logger.debug(f"✅ {java_file.relative_path} refatorado com sucesso")
    
    def _save_file(self, java_file, content):
        """
        Salva o arquivo mantendo a estrutura de pastas
        """
        output_file = Path(self.output_path) / java_file.relative_path
        
        # Garante que o diretório existe
        ensure_directory(output_file.parent)
        
        # Salva o arquivo
        write_file(output_file, content)
    
    def _print_summary(self, success_count, failed_files):
        """
        Mostra o resumo da refatoração
        """
        total_files = success_count + len(failed_files)
        
        logger.info("\n" + "="*50)
        logger.info("📊 RESUMO DA REFATORAÇÃO")
        logger.info("="*50)
        logger.info(f"Total de arquivos processados: {total_files}")
        logger.info(f"Arquivos refatorados com sucesso: {success_count}")
        logger.info(f"Arquivos com falha: {len(failed_files)}")
        
        if total_files > 0:
            success_rate = (success_count / total_files) * 100
            logger.info(f"Taxa de sucesso: {success_rate:.1f}%")
        
        if failed_files:
            logger.info("\n❌ Arquivos com falha:")
            for file_path, error in failed_files:
                logger.info(f"  📄 {file_path}")
                logger.info(f"     Erro: {error}")
        
        logger.info(f"\n💾 Arquivos refatorados salvos em: {self.output_path}")