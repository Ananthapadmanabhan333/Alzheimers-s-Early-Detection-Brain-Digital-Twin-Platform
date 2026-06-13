import torch
import torch.nn as nn
from models.resnet3d import AlzheimerResNet3D
from models.vit3d import AlzheimerViT3D

class MultimodalFusionEngine(nn.Module):
    """
    Fuses structural MRI features with cognitive, genetic, and demographic data.
    """
    def __init__(self, tabular_feature_dim=10, num_classes=3):
        super().__init__()
        
        # We can extract features from intermediate layers, but for simplicity
        # we'll assume the backbone outputs an embedding vector here (requires modification 
        # of the base models to return embeddings rather than logits).
        # For mock up, let's assume MRI embedding size is 512.
        
        self.mri_embedding_dim = 512
        
        self.tabular_encoder = nn.Sequential(
            nn.Linear(tabular_feature_dim, 64),
            nn.ReLU(),
            nn.Linear(64, 128)
        )
        
        # Cross-attention or simple concatenation fusion
        fusion_dim = self.mri_embedding_dim + 128
        
        self.fusion_classifier = nn.Sequential(
            nn.Linear(fusion_dim, 256),
            nn.ReLU(),
            nn.Dropout(0.5),
            nn.Linear(256, num_classes)
        )
        
    def forward(self, mri_embedding, tabular_data):
        # 1. Process tabular data
        tab_emb = self.tabular_encoder(tabular_data)
        
        # 2. Fuse embeddings
        fused = torch.cat((mri_embedding, tab_emb), dim=1)
        
        # 3. Classify
        out = self.fusion_classifier(fused)
        return out
