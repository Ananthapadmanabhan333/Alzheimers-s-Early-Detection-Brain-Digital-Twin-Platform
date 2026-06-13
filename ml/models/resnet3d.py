import torch
import torch.nn as nn
from monai.networks.nets import ResNet, resnet18

class AlzheimerResNet3D(nn.Module):
    """
    Baseline 3D ResNet for Alzheimer's Detection using MONAI.
    """
    def __init__(self, num_classes=3, pretrained=False):
        super().__init__()
        
        # Using MONAI's 3D ResNet implementation
        self.backbone = resnet18(
            spatial_dims=3, 
            n_input_channels=1, 
            num_classes=num_classes,
            pretrained=pretrained
        )
        
        # We can add custom heads later for progression forecasting
        # or multimodal fusion embeddings.
        
    def forward(self, x):
        return self.backbone(x)

if __init__ == '__main__':
    # Test shape
    model = AlzheimerResNet3D()
    dummy_input = torch.randn(2, 1, 128, 128, 128)
    out = model(dummy_input)
    print(f"Output shape: {out.shape}")
