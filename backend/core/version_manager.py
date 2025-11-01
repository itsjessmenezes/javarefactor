from utils.logger import logger

class VersionManager:
    """
    Gerencia as versões do Java e suas features
    """
    
    # Mapa de features por versão
    VERSION_FEATURES = {
        7: ["try-with-resources", "diamond-operator", "strings-in-switch", "binary-literals"],
        8: ["lambdas", "streams", "optional", "method-references", "default-methods"],
        9: ["modules", "private-interface-methods", "try-with-resources-enhancement"],
        10: ["var-keyword", "garbage-collector-interface"],
        11: ["http-client", "local-variable-syntax-lambda", "string-methods"],
        17: ["sealed-classes", "pattern-matching", "records", "text-blocks"],
        21: ["virtual-threads", "string-templates", "sequenced-collections"]
    }
    
    @classmethod
    def get_features_between_versions(cls, from_version, to_version):
        """
        Pega todas as features entre duas versões do Java
        """
        features = []
        for version in range(from_version + 1, to_version + 1):
            if version in cls.VERSION_FEATURES:
                features.extend(cls.VERSION_FEATURES[version])
        return features
    
    @classmethod
    def is_valid_version(cls, version):
        """
        Verifica se uma versão é suportada
        """
        return version in [6, 7, 8, 11, 17, 21]
    
    @classmethod
    def validate_versions(cls, from_version, to_version):
        """
        Valida as versões de origem e destino
        """
        if not cls.is_valid_version(from_version):
            raise ValueError(f"Versão de origem não suportada: {from_version}")
        
        if not cls.is_valid_version(to_version):
            raise ValueError(f"Versão de destino não suportada: {to_version}")
        
        if from_version >= to_version:
            raise ValueError("A versão destino deve ser maior que a versão origem")
        
        logger.info(f"Versões validadas: Java {from_version} → Java {to_version}")