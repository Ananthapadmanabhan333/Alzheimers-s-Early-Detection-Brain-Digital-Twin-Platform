import argparse
import torch
import torch.nn as nn
import torch.optim as optim
import mlflow
import mlflow.pytorch
from tqdm import tqdm

from pipelines.dataset import get_dataloaders
from models.resnet3d import AlzheimerResNet3D

def train(args):
    # MLflow tracking setup
    mlflow.set_tracking_uri("sqlite:///mlruns.db")
    mlflow.set_experiment("neurotwin_alzheimers_detection")
    
    with mlflow.start_run():
        # Log parameters
        mlflow.log_params(vars(args))
        
        device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
        print(f"Using device: {device}")
        
        # Data
        train_loader, val_loader = get_dataloaders(args.data_dir, args.batch_size)
        
        # Model
        model = AlzheimerResNet3D(num_classes=3).to(device)
        
        criterion = nn.CrossEntropyLoss()
        optimizer = optim.Adam(model.parameters(), lr=args.learning_rate)
        
        for epoch in range(args.epochs):
            model.train()
            running_loss = 0.0
            
            pbar = tqdm(train_loader, desc=f"Epoch {epoch+1}/{args.epochs}")
            for batch in pbar:
                images, labels = batch["image"].to(device), batch["label"].to(device)
                
                optimizer.zero_grad()
                outputs = model(images)
                loss = criterion(outputs, labels)
                loss.backward()
                optimizer.step()
                
                running_loss += loss.item()
                pbar.set_postfix({'loss': loss.item()})
                
            avg_train_loss = running_loss / len(train_loader)
            mlflow.log_metric("train_loss", avg_train_loss, step=epoch)
            
            # Validation
            model.eval()
            val_loss = 0.0
            correct = 0
            total = 0
            with torch.no_grad():
                for batch in val_loader:
                    images, labels = batch["image"].to(device), batch["label"].to(device)
                    outputs = model(images)
                    loss = criterion(outputs, labels)
                    val_loss += loss.item()
                    
                    _, predicted = torch.max(outputs.data, 1)
                    total += labels.size(0)
                    correct += (predicted == labels).sum().item()
                    
            avg_val_loss = val_loss / len(val_loader)
            val_acc = correct / total if total > 0 else 0.0
            
            mlflow.log_metrics({
                "val_loss": avg_val_loss,
                "val_acc": val_acc
            }, step=epoch)
            
            print(f"Epoch {epoch+1} - Train Loss: {avg_train_loss:.4f}, Val Loss: {avg_val_loss:.4f}, Val Acc: {val_acc:.4f}")
            
        # Save model
        mlflow.pytorch.log_model(model, "models")
        torch.save(model.state_dict(), "ml/models/resnet3d_weights.pth")

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--data_dir", type=str, default="ml/data/ADNI", help="Path to dataset")
    parser.add_argument("--batch_size", type=int, default=4, help="Batch size")
    parser.add_argument("--epochs", type=int, default=10, help="Number of epochs")
    parser.add_argument("--learning_rate", type=float, default=1e-4, help="Learning rate")
    
    args = parser.parse_args()
    train(args)
