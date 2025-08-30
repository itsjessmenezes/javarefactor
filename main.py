#!/usr/bin/env python3
"""
Java Legacy Refactorer - Transforma código Java legado em versões modernas
"""

import argparse
import sys
from core.refactoring_engine import RefactoringEngine
from core.in_place_refactoring_engine import InPlaceRefactoringEngine
from utils.logger import logger

def main():
    """
    Função principal do refatorador
    """
    parser = argparse.ArgumentParser(
        description='Refatorador de código Java legado usando IA',
        epilog='Exemplos:\n'
               '  python main.py meu-projeto 8 17 output --mode copy\n'
               '  python main.py meu-projeto 8 17 --mode in-place --api-key sk-...'
    )
    
    parser.add_argument('project_path', help='Caminho do projeto Java')
    parser.add_argument('from_version', type=int, help='Versão de origem (6,7,8,11,17,21)')
    parser.add_argument('to_version', type=int, help='Versão de destino')
    parser.add_argument('output_path', nargs='?', help='Caminho de saída (apenas para modo copy)')
    parser.add_argument('--api-key', help='OpenAI API key (opcional)')
    parser.add_argument('--mode', choices=['copy', 'in-place'], default='copy',
                       help='Modo de operação: copy (cria cópia) ou in-place (modifica original)')
    
    args = parser.parse_args()
    
    try:
        logger.info("🚀 Iniciando Java Legacy Refactorer")
        logger.info("=" * 50)
        
        if args.mode == 'copy' and not args.output_path:
            logger.error("❌ Modo 'copy' requer um caminho de output")
            sys.exit(1)
        
        if args.mode == 'in-place':
            # Modo in-place: modifica os arquivos originais
            engine = InPlaceRefactoringEngine(
                project_path=args.project_path,
                from_version=args.from_version,
                to_version=args.to_version,
                api_key=args.api_key
            )
        else:
            # Modo copy: cria cópia refatorada
            engine = RefactoringEngine(
                project_path=args.project_path,
                from_version=args.from_version,
                to_version=args.to_version,
                output_path=args.output_path,
                api_key=args.api_key
            )
        
        # Executa a refatoração
        engine.execute_refactoring()
        
        logger.info("✅ Refatoração concluída com sucesso!")
        
    except ValueError as e:
        logger.error(f"❌ Erro de validação: {e}")
        sys.exit(1)
    except Exception as e:
        logger.error(f"❌ Erro inesperado: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()