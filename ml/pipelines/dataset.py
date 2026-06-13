import os
from glob import glob
from monai.transforms import (
    Compose,
    LoadImaged,
    EnsureChannelFirstd,
    Spacingd,
    Orientationd,
    ScaleIntensityRanged,
    CropForegroundd,
    Resized,
    ToTensord
)
from monai.data import Dataset, DataLoader

def get_transforms():
    """
    Standard preprocessing pipeline for structural MRI using MONAI.
    """
    return Compose([
        LoadImaged(keys=["image"]),
        EnsureChannelFirstd(keys=["image"]),
        Spacingd(keys=["image"], pixdim=(1.0, 1.0, 1.0), mode=("bilinear")),
        Orientationd(keys=["image"], axcodes="RAS"),
        ScaleIntensityRanged(
            keys=["image"], a_min=-17, a_max=201,
            b_min=0.0, b_max=1.0, clip=True,
        ),
        CropForegroundd(keys=["image"], source_key="image"),
        Resized(keys=["image"], spatial_size=(128, 128, 128)),
        ToTensord(keys=["image", "label"])
    ])

def get_dataloaders(data_dir, batch_size=4, val_split=0.2):
    """
    Constructs train and val dataloaders from a directory.
    Assumes standard directory structure:
    data_dir/
      CN/ (Cognitively Normal)
      AD/ (Alzheimer's Disease)
      MCI/ (Mild Cognitive Impairment)
    """
    images = []
    labels = []
    
    classes = {"CN": 0, "MCI": 1, "AD": 2}
    
    for cls_name, cls_label in classes.items():
        cls_dir = os.path.join(data_dir, cls_name)
        if os.path.exists(cls_dir):
            files = glob(os.path.join(cls_dir, "*.nii*"))
            images.extend(files)
            labels.extend([cls_label] * len(files))
            
    data_dicts = [{"image": img, "label": lbl} for img, lbl in zip(images, labels)]
    
    # Very basic split for scaffolding
    split_idx = int(len(data_dicts) * (1 - val_split))
    train_files, val_files = data_dicts[:split_idx], data_dicts[split_idx:]
    
    transforms = get_transforms()
    
    train_ds = Dataset(data=train_files, transform=transforms)
    val_ds = Dataset(data=val_files, transform=transforms)
    
    train_loader = DataLoader(train_ds, batch_size=batch_size, shuffle=True, num_workers=4)
    val_loader = DataLoader(val_ds, batch_size=batch_size, shuffle=False, num_workers=4)
    
    return train_loader, val_loader
