import os
import httpx
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from google import genai
from dotenv import load_dotenv

# Load variables from .env
load_dotenv()

app = FastAPI(title="Codebase Insight Engine")

# Enable CORS so our Next.js frontend can talk to this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Google GenAI Client
ai_client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

@app.get("/")
def health_check():
    return {"status": "ok", "engine": "Codebase Insight Engine"}

@app.post("/analyze")
async def analyze_repo(repo_owner: str, repo_name: str):
    github_url = f"https://api.github.com/repos/{repo_owner}/{repo_name}/git/trees/main?recursive=1"
    
    async with httpx.AsyncClient() as client:
        response = await client.get(github_url, headers={"User-Agent": "FastAPI-App"})
        
    if response.status_code != 200:
        # Fallback check for 'master' branch if 'main' fails
        github_url = f"https://api.github.com/repos/{repo_owner}/{repo_name}/git/trees/master?recursive=1"
        async with httpx.AsyncClient() as client:
            response = await client.get(github_url, headers={"User-Agent": "FastAPI-App"})
            
        if response.status_code != 200:
            raise HTTPException(
                status_code=400, 
                detail="Could not fetch repo. Ensure repo exists and uses 'main' or 'master' branch."
            )
    
    tree_data = response.json().get("tree", [])
    # Filter file paths and limit to the first 100 entries to prevent token limit errors
    file_paths = [item["path"] for item in tree_data if item["type"] == "blob"][:100]
    
    prompt = f"""
    Analyze the following project file structure and provide:
    1. A high-level overview of what this project does.
    2. Estimated Tech Stack.
    3. Key architectural components based on the directory structure.

    File List:
    {file_paths}
    """
    
    try:
        ai_response = ai_client.models.generate_content(
            model="gemini-3.1-flash-lite",
            contents=prompt
        )
        return {
            "repo": f"{repo_owner}/{repo_name}",
            "analysis": ai_response.text
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))