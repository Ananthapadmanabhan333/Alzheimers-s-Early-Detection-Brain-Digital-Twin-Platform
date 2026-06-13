import torch
import torch.nn.functional as F

class GradCAM3D:
    """
    3D implementation of Gradient-weighted Class Activation Mapping.
    Highlights regions in the 3D MRI scan that were most important 
    for the model's prediction.
    """
    def __init__(self, model, target_layer_name):
        self.model = model
        self.target_layer_name = target_layer_name
        self.gradients = None
        self.activations = None
        
        self.model.eval()
        self.hook_layers()

    def hook_layers(self):
        def forward_hook(module, input, output):
            self.activations = output
            
        def backward_hook(module, grad_in, grad_out):
            self.gradients = grad_out[0]
            
        for name, module in self.model.named_modules():
            if name == self.target_layer_name:
                module.register_forward_hook(forward_hook)
                module.register_backward_hook(backward_hook)

    def generate(self, input_tensor, target_class=None):
        out = self.model(input_tensor)
        
        if target_class is None:
            target_class = torch.argmax(out, dim=1).item()
            
        self.model.zero_grad()
        
        # Create a one-hot vector for the target class
        one_hot = torch.zeros_like(out)
        one_hot[0][target_class] = 1
        
        # Backward pass to get gradients
        out.backward(gradient=one_hot, retain_graph=True)
        
        # Pool the gradients across spatial dimensions (D, H, W)
        pooled_gradients = torch.mean(self.gradients, dim=[0, 2, 3, 4])
        
        # Weight the channels by corresponding gradients
        for i in range(self.activations.size(1)):
            self.activations[:, i, :, :, :] *= pooled_gradients[i]
            
        # Average the channels of the activations
        heatmap = torch.mean(self.activations, dim=1).squeeze()
        
        # ReLU on top of the heatmap
        heatmap = F.relu(heatmap)
        
        # Normalize between 0 and 1
        heatmap /= torch.max(heatmap)
        
        # Upsample to match original image size
        heatmap = F.interpolate(
            heatmap.unsqueeze(0).unsqueeze(0), 
            size=input_tensor.shape[2:], 
            mode='trilinear', 
            align_corners=False
        )
        
        return heatmap.squeeze().detach().cpu().numpy()
