#!/usr/bin/env python3
"""
API Flask para Java Legacy Refactor
"""

import os
import threading
import time
from pathlib import Path
from flask import Flask, request, jsonify
from flask_cors import CORS
from core.refactoring_engine import RefactoringEngine
from core.project_analyzer import ProjectAnalyzer
from core.version_manager import VersionManager
from utils.logger import logger
from config.settings import settings

app = Flask(__name__)
CORS(app)  # Permite requisições do frontend

# Armazena o progresso das refatorações em andamento
refactoring_progress = {}

# Armazena os dados de arquivos processados
file_contents = {}

# Controla o estado de execução (pause/cancel)
execution_controls = {}

@app.route('/api/health', methods=['GET'])
def health():
    """Endpoint de health check"""
    return jsonify({
        'status': 'ok',
        'message': 'Java Legacy Refactor API está funcionando'
    })

@app.route('/api/project/analyze', methods=['POST'])
def analyze_project():
    """Analisa um projeto e retorna os arquivos Java encontrados"""
    try:
        data = request.get_json()
        project_path = data.get('project_path')
        
        if not project_path:
            return jsonify({
                'success': False,
                'error': 'Caminho do projeto não fornecido'
            }), 400
        
        # Verifica se o caminho existe
        project_path_obj = Path(project_path)
        if not project_path_obj.exists():
            return jsonify({
                'success': False,
                'error': f'O caminho do projeto não existe: {project_path}'
            }), 400
        
        # Analisa o projeto
        analyzer = ProjectAnalyzer(project_path)
        java_files = analyzer.analyze()
        
        # Prepara a resposta
        files_info = [{
            'path': file.relative_path,
            'relative_path': file.relative_path
        } for file in java_files]
        
        return jsonify({
            'success': True,
            'project_path': project_path,
            'total_files': len(java_files),
            'files': files_info
        })
        
    except Exception as e:
        logger.error(f"Erro ao analisar projeto: {e}")
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/refactor/validate', methods=['POST'])
def validate_refactor():
    """Valida os parâmetros de refatoração"""
    try:
        data = request.get_json()
        from_version = data.get('from_version')
        to_version = data.get('to_version')
        
        if from_version is None or to_version is None:
            return jsonify({
                'success': False,
                'error': 'Versões de origem e destino são obrigatórias'
            }), 400
        
        try:
            VersionManager.validate_versions(from_version, to_version)
            features = VersionManager.get_features_between_versions(from_version, to_version)
            
            return jsonify({
                'success': True,
                'from_version': from_version,
                'to_version': to_version,
                'features': features,
                'message': f'Versões validadas: Java {from_version} -> Java {to_version}'
            })
        except ValueError as e:
            return jsonify({
                'success': False,
                'error': str(e)
            }), 400
            
    except Exception as e:
        logger.error(f"Erro ao validar refatoração: {e}")
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/refactor/start', methods=['POST'])
def start_refactor():
    """Inicia uma refatoração"""
    try:
        data = request.get_json()
        project_path = data.get('project_path')
        from_version = data.get('from_version')
        to_version = data.get('to_version')
        output_path = data.get('output_path')
        api_key = data.get('api_key')
        mode = data.get('mode', 'copy')
        
        # Validações
        if not project_path:
            return jsonify({
                'success': False,
                'error': 'Caminho do projeto é obrigatório'
            }), 400
        
        if not from_version or not to_version:
            return jsonify({
                'success': False,
                'error': 'Versões de origem e destino são obrigatórias'
            }), 400
        
        # Se modo copy e não tem output_path, usa um padrão
        if mode == 'copy' and not output_path:
            # Gera um nome de pasta baseado no projeto original
            project_name = Path(project_path).name
            output_path = str(Path(project_path).parent / f"{project_name}_refactored")
        
        # Valida as versões
        try:
            VersionManager.validate_versions(from_version, to_version)
        except ValueError as e:
            return jsonify({
                'success': False,
                'error': str(e)
            }), 400
        
        # Gera um ID único para esta refatoração
        import uuid
        refactor_id = str(uuid.uuid4())
        
        # Inicializa o progresso
        refactoring_progress[refactor_id] = {
            'status': 'running',
            'progress': 0,
            'total_files': 0,
            'processed_files': 0,
            'success_count': 0,
            'failed_files': [],
            'current_file': None,
            'message': 'Iniciando refatoração...',
            'output_path': output_path,
            'files': []
        }
        
        # Inicializa controle de execução
        execution_controls[refactor_id] = 'running'
        
        # Inicializa armazenamento de conteúdo
        file_contents[refactor_id] = {}
        
        # Inicia a refatoração em uma thread separada
        thread = threading.Thread(
            target=_execute_refactoring,
            args=(refactor_id, project_path, from_version, to_version, output_path, api_key, mode)
        )
        thread.daemon = True
        thread.start()
        
        return jsonify({
            'success': True,
            'refactor_id': refactor_id,
            'message': 'Refatoração iniciada'
        })
        
    except Exception as e:
        logger.error(f"Erro ao iniciar refatoração: {e}")
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/refactor/status/<refactor_id>', methods=['GET'])
def get_refactor_status(refactor_id):
    """Obtém o status de uma refatoração em andamento"""
    if refactor_id not in refactoring_progress:
        return jsonify({
            'success': False,
            'error': 'ID de refatoração não encontrado'
        }), 404
    
    return jsonify({
        'success': True,
        'status': refactoring_progress[refactor_id]
    })

@app.route('/api/versions', methods=['GET'])
def get_supported_versions():
    """Retorna as versões Java suportadas"""
    return jsonify({
        'success': True,
        'versions': settings.SUPPORTED_VERSIONS
    })

@app.route('/api/refactor/pause/<refactor_id>', methods=['POST'])
def pause_refactor(refactor_id):
    """Pausa uma refatoração em andamento"""
    if refactor_id not in refactoring_progress:
        return jsonify({
            'success': False,
            'error': 'ID de refatoração não encontrado'
        }), 404
    
    execution_controls[refactor_id] = 'paused'
    refactoring_progress[refactor_id]['status'] = 'paused'
    
    return jsonify({
        'success': True,
        'message': 'Refatoração pausada'
    })

@app.route('/api/refactor/resume/<refactor_id>', methods=['POST'])
def resume_refactor(refactor_id):
    """Retoma uma refatoração pausada"""
    if refactor_id not in refactoring_progress:
        return jsonify({
            'success': False,
            'error': 'ID de refatoração não encontrado'
        }), 404
    
    execution_controls[refactor_id] = 'running'
    refactoring_progress[refactor_id]['status'] = 'running'
    
    return jsonify({
        'success': True,
        'message': 'Refatoração retomada'
    })

@app.route('/api/refactor/cancel/<refactor_id>', methods=['POST'])
def cancel_refactor(refactor_id):
    """Cancela uma refatoração em andamento"""
    if refactor_id not in refactoring_progress:
        return jsonify({
            'success': False,
            'error': 'ID de refatoração não encontrado'
        }), 404
    
    execution_controls[refactor_id] = 'cancelled'
    refactoring_progress[refactor_id]['status'] = 'cancelled'
    refactoring_progress[refactor_id]['message'] = 'Refatoração cancelada pelo usuário'
    
    return jsonify({
        'success': True,
        'message': 'Refatoração cancelada'
    })

@app.route('/api/refactor/file-content/<refactor_id>', methods=['POST'])
def get_file_content(refactor_id):
    """Obtém o conteúdo original e refatorado de um arquivo"""
    if refactor_id not in refactoring_progress:
        return jsonify({
            'success': False,
            'error': 'ID de refatoração não encontrado'
        }), 404
    
    data = request.get_json()
    file_path = data.get('file_path')
    
    if not file_path:
        return jsonify({
            'success': False,
            'error': 'Caminho do arquivo não fornecido'
        }), 400
    
    # Busca o conteúdo nos dados armazenados
    if refactor_id not in file_contents:
        return jsonify({
            'success': False,
            'error': 'Conteúdo do arquivo não encontrado'
        }), 404
    
    if file_path not in file_contents[refactor_id]:
        return jsonify({
            'success': False,
            'error': f'Arquivo não encontrado: {file_path}'
        }), 404
    
    return jsonify({
        'success': True,
        'file_path': file_path,
        'original_content': file_contents[refactor_id][file_path]['original'],
        'refactored_content': file_contents[refactor_id][file_path]['refactored']
    })

def _execute_refactoring(refactor_id, project_path, from_version, to_version, output_path, api_key, mode):
    """Executa a refatoração em uma thread separada"""
    try:
        progress = refactoring_progress[refactor_id]
        progress['message'] = 'Analisando projeto...'
        
        # Analisa o projeto
        analyzer = ProjectAnalyzer(project_path)
        java_files = analyzer.analyze()
        
        if not java_files:
            progress['status'] = 'completed'
            progress['message'] = 'Nenhum arquivo Java encontrado'
            return
        
        progress['total_files'] = len(java_files)
        progress['message'] = f'Encontrados {len(java_files)} arquivos'
        
        # Cria o motor de refatoração
        if mode == 'copy':
            engine = RefactoringEngine(
                project_path=project_path,
                from_version=from_version,
                to_version=to_version,
                output_path=output_path,
                api_key=api_key
            )
        else:
            from core.in_place_refactoring_engine import InPlaceRefactoringEngine
            engine = InPlaceRefactoringEngine(
                project_path=project_path,
                from_version=from_version,
                to_version=to_version,
                api_key=api_key
            )
        
        # Processa cada arquivo
        success_count = 0
        failed_files = []
        
        # Adiciona todos os arquivos à lista
        progress['files'] = [{
            'path': java_file.relative_path,
            'status': 'pending'
        } for java_file in java_files]
        
        for i, java_file in enumerate(java_files):
            # Verifica controle de execução
            control = execution_controls.get(refactor_id, 'running')
            
            if control == 'cancelled':
                progress['status'] = 'cancelled'
                progress['message'] = 'Refatoração cancelada pelo usuário'
                break
            
            while control == 'paused':
                time.sleep(0.5)
                control = execution_controls.get(refactor_id, 'running')
                if control == 'cancelled':
                    progress['status'] = 'cancelled'
                    progress['message'] = 'Refatoração cancelada pelo usuário'
                    break
            
            if control == 'cancelled':
                break
            
            try:
                progress['current_file'] = java_file.relative_path
                progress['message'] = f'Processando: {java_file.relative_path}'
                progress['progress'] = int((i / len(java_files)) * 100)
                progress['files'][i]['status'] = 'processing'
                
                # Armazena o conteúdo original
                original_content = java_file.content
                
                # Processa o arquivo
                if mode == 'copy':
                    engine._process_file(java_file)
                else:
                    engine._process_file(java_file)
                
                # Armazena o conteúdo refatorado
                # Lê o arquivo processado
                if mode == 'copy':
                    output_file_path = Path(output_path) / java_file.relative_path
                    if output_file_path.exists():
                        refactored_content = output_file_path.read_text(encoding='utf-8')
                    else:
                        refactored_content = java_file.content
                else:
                    refactored_content = java_file.content
                
                # Armazena os conteúdos
                file_contents[refactor_id][java_file.relative_path] = {
                    'original': original_content,
                    'refactored': refactored_content
                }
                
                success_count += 1
                progress['processed_files'] = i + 1
                progress['success_count'] = success_count
                progress['files'][i]['status'] = 'completed'
                
            except Exception as e:
                error_msg = f"Falha no arquivo {java_file.relative_path}: {e}"
                logger.error(error_msg)
                failed_files.append({
                    'file': java_file.relative_path,
                    'error': str(e)
                })
                progress['files'][i]['status'] = 'error'
                
                if mode == 'copy':
                    engine._save_file(java_file, java_file.content)
                
                progress['failed_files'] = failed_files
            
            # Rate limiting
            time.sleep(settings.RATE_LIMIT_MS / 1000)
        
        # Atualiza o status final
        progress['status'] = 'completed'
        progress['progress'] = 100
        progress['success_count'] = success_count
        progress['failed_files'] = failed_files
        progress['current_file'] = None
        
        if success_count == len(java_files):
            progress['message'] = f'✅ Refatoração concluída! {success_count} arquivos processados com sucesso.'
        else:
            progress['message'] = f'✅ Refatoração concluída! {success_count} sucessos, {len(failed_files)} falhas.'
        
    except Exception as e:
        logger.error(f"Erro ao executar refatoração: {e}")
        progress['status'] = 'error'
        progress['message'] = f'Erro: {str(e)}'

if __name__ == '__main__':
    port = int(os.getenv('PORT', 5001))
    print(f"🚀 Backend iniciando na porta {port}")
    print(f"📡 API disponível em: http://localhost:{port}/api")
    app.run(debug=True, host='0.0.0.0', port=port)

