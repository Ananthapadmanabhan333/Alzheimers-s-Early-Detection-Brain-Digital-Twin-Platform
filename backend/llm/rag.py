from typing import List

class ClinicalGuidelinesRAG:
    """
    Retrieval-Augmented Generation module to fetch relevant 
    clinical guidelines (NIA, Alzheimer's Association) based on patient profile.
    """
    def __init__(self):
        # In production, this would connect to a Vector DB (e.g. Pinecone, Milvus)
        # loaded with PubMed literature and clinical guidelines.
        self.guideline_db = {
            "early_mci": [
                "Recommend comprehensive neuropsychological testing.",
                "Discuss lifestyle interventions: diet, exercise, cognitive engagement.",
                "Schedule follow-up MRI in 12 months to track structural changes."
            ],
            "late_mci": [
                "Consider referral to a specialist memory clinic.",
                "Discuss potential eligibility for clinical trials.",
                "Review current medications for cognitive side-effects."
            ],
            "ad": [
                "Discuss FDA-approved disease-modifying therapies if applicable.",
                "Initiate care planning and support group referrals for family.",
                "Consider prescribing symptomatic treatments (e.g., Cholinesterase inhibitors)."
            ]
        }

    def retrieve(self, diagnosis: str, mmse_score: int) -> List[str]:
        """
        Retrieves relevant guidelines based on the predicted diagnosis.
        """
        diagnosis_key = diagnosis.lower().replace(" ", "_")
        
        # Simple mock retrieval
        if "early" in diagnosis_key:
            return self.guideline_db["early_mci"]
        elif "late" in diagnosis_key:
            return self.guideline_db["late_mci"]
        elif "alzheimer" in diagnosis_key or "ad" in diagnosis_key:
            return self.guideline_db["ad"]
        else:
            return ["Continue routine monitoring and healthy lifestyle practices."]
