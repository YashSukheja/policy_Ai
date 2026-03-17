from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import json
import os

app = FastAPI(title="PolicyAI Backend")

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify the frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load policies from JSON
POLICIES_FILE = os.path.join(os.path.dirname(__file__), "policies.json")

def load_policies():
    with open(POLICIES_FILE, "r", encoding="utf-8") as f:
        return json.load(f)

class Policy(BaseModel):
    name: str
    category: str
    description: str
    eligibility: str
    benefits: str
    apply_link: str

class ChatMessage(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    messages: List[ChatMessage]

class EligibilityRequest(BaseModel):
    name: str
    occupation: str
    sector: str
    income: str
    location: str

@app.get("/policies", response_model=List[Policy])
async def get_policies(category: Optional[str] = None):
    policies = load_policies()
    if category and category != "All":
        return [p for p in policies if p["category"] == category]
    return policies

@app.post("/chat")
async def chat(request: ChatRequest):
    user_query = request.messages[-1].content.lower()
    policies = load_policies()
    
    # Simple keyword-based search for the "Agent"
    matched_policies = []
    for p in policies:
        if any(keyword in user_query for keyword in [p["name"].lower(), p["category"].lower(), p["description"].lower()]):
            matched_policies.append(p)
    
    # If no direct match, look for category matches
    if not matched_policies:
        for p in policies:
            if p["category"].lower() in user_query:
                matched_policies.append(p)

    if matched_policies:
        response_text = f"Based on your query, I found {len(matched_policies)} relevant policies:\n\n"
        for p in matched_policies[:3]: # Limit to top 3
            response_text += f"• **{p['name']}** — {p['benefits']}\n"
        response_text += "\nWould you like more details on any of these?"
    else:
        response_text = "I couldn't find a specific policy matching your request. Could you please provide more details about your occupation or interest?"

    return {"role": "ai", "content": response_text}

@app.post("/check-eligibility")
async def check_eligibility(request: EligibilityRequest):
    policies = load_policies()
    # Simple logic: match sector or occupation keywords
    eligible = []
    user_context = f"{request.occupation} {request.sector}".lower()
    
    for p in policies:
        if p["category"].lower() in user_context or any(kw in p["eligibility"].lower() for kw in user_context.split()):
            eligible.append(p)
            
    return {"eligible_schemes": eligible[:5]}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
