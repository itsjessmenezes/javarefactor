import openai
from tenacity import retry, stop_after_attempt, wait_exponential
from config.settings import settings
from utils.logger import logger

class OpenAIService:
    """
    Serviço para integração com a API da OpenAI - Versão Corrigida
    """
    
    def __init__(self, api_key=None):
        """
        Inicializa o serviço da OpenAI
        """
        self.api_key = api_key or settings.OPENAI_API_KEY
        
        if not self.api_key:
            raise ValueError("❌ API key da OpenAI é necessária. Configure OPENAI_API_KEY no .env")
        
        # Configura o cliente da OpenAI
        self.client = openai.OpenAI(api_key=self.api_key)
        logger.info("✅ Serviço OpenAI inicializado com sucesso")
    
    @retry(stop=stop_after_attempt(settings.MAX_RETRIES), 
           wait=wait_exponential(multiplier=1, min=2, max=10))
    def refactor_code(self, code, from_version, to_version, target_features):
        """
        Refatora código Java usando a API da OpenAI
        """
        try:
            logger.debug(f"Refatorando código de Java {from_version} para {to_version}")
            
            # Constrói o prompt para a IA
            prompt = self._build_refactor_prompt(code, from_version, to_version, target_features)
            
            # Faz a chamada para a API da OpenAI
            response = self.client.chat.completions.create(
                model=settings.OPENAI_MODEL,
                messages=[
                    {
                        "role": "system",
                        "content": self._get_system_prompt(to_version)
                    },
                    {
                        "role": "user", 
                        "content": prompt
                    }
                ],
                temperature=settings.OPENAI_TEMPERATURE,
                max_tokens=settings.OPENAI_MAX_TOKENS
            )
            
            # Extrai o código refatorado da resposta
            refactored_code = response.choices[0].message.content.strip()
            
            # Limpa a resposta
            cleaned_code = self._clean_response(refactored_code)
            
            logger.debug("✅ Código refatorado com sucesso pela OpenAI")
            return cleaned_code
            
        except openai.APIConnectionError as e:
            logger.error(f"❌ Erro de conexão com OpenAI: {e}")
            raise
        except openai.RateLimitError as e:
            logger.error(f"❌ Limite de taxa excedido: {e}")
            raise
        except openai.APIError as e:
            logger.error(f"❌ Erro da API OpenAI: {e}")
            raise
        except Exception as e:
            logger.error(f"❌ Erro inesperado: {e}")
            raise
    
    def _get_system_prompt(self, to_version):
        """
        Retorna o prompt do sistema para a IA
        """
        return f"""Você é um especialista em refatoração de código Java. Siga estritamente:

1. Apenas refatore código para a atualização de versão especificada
2. Mantenha a funcionalidade original intacta
3. Use apenas features das versões target
4. NUNCA crie module-info.java dentro de classes
5. Use var apenas quando realmente necessário (inferência de tipo útil)
6. Retorne APENAS o código refatorado LIMPO, sem comentários explicativos
7. NÃO adicione comentários sobre as mudanças realizadas

REGRAS IMPORTANTES:
- NÃO crie arquivos module-info.java dentro de classes
- NÃO use var desnecessariamente
- NÃO adicione comentários explicando as refatorações
- Aplique apenas mudanças que realmente melhoram o código
- Mantenha a estrutura original da classe
- Mantenha os comentários originais do código (se houver)
- Retorne código limpo e profissional"""

    def _build_refactor_prompt(self, code, from_version, to_version, target_features):
        """
        Constrói o prompt para refatoração
        """
        features_str = ", ".join(target_features)
        
        return f"""Refatore este código Java da versão {from_version} para a versão {to_version}.

MUDANÇAS A SEREM APLICADAS:
- Versão destino: Java {to_version}
- Features disponíveis: {features_str}

REGRAS ESTRITAS:
1. Aplique apenas mudanças necessárias para a atualização de versão
2. NÃO adicione comentários explicativos sobre as refatorações
3. Mantenha toda a funcionalidade original
4. Use apenas features do Java {to_version} ou anteriores
5. NUNCA crie module-info.java dentro de classes
6. Use var apenas quando realmente necessário
7. Mantenha a estrutura original da classe
8. Não adicione imports desnecessários
9. Mantenha comentários originais do código (se existirem)
10. Retorne código LIMPO e profissional

CÓDIGO PARA REFATORAR:
```java
{code}
```

Retorne APENAS o código refatorado completo e LIMPO, sem comentários sobre as mudanças, sem texto adicional ou markdown."""

    def _clean_response(self, response):
        """
        Limpa a resposta da OpenAI
        """
        # Remove blocos de código markdown se presentes
        if response.startswith("```java"):
            response = response[7:]
        if response.endswith("```"):
            response = response[:-3]
        return response.strip()