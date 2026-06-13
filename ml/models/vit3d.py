import torch
import torch.nn as nn
from monai.networks.nets import ViT

class AlzheimerViT3D(nn.Module):
    """
    3D Vision Transformer for analyzing spatial relationships
    in structural MRI for Alzheimer's early detection.
    """
    def __init__(self, in_channels=1, img_size=(128, 128, 128), patch_size=(16, 16, 16), num_classes=3):
        super().__init__()
        
        # Using MONAI's 3D ViT implementation
        self.vit = ViT(
            in_channels=in_channels,
            img_size=img_size,
            patch_size=patch_size,
            pos_embed="conv",
            classification=True,
            num_classes=num_classes,
            spatial_dims=3
        )
        
    def forward(self, x):
        # ViT returns (prediction, hidden_states) if configured to do so,
        # but with classification=True, it usually returns the logits
        x, hidden_states = self.vit(x)
        return x

if __name__ == '__main__':
    model = AlzheimerViT3D()
    dummy_input = torch.randn(2, 1, 128, 128, 128)
    out = model(dummy_input)
    print(f"Output shape: {out.shape}")
