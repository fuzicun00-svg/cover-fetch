from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os
from dotenv import load_dotenv

# 加载环境变量
load_dotenv()

app = FastAPI(
    title="Cover Fetch API",
    description="Extract video, caption, cover, and images from Douyin",
    version="0.1.0"
)

# CORS 配置 - 允许微信小程序跨域请求
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # 开发环境允许所有源
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/ping")
async def ping():
    """健康检查接口"""
    return {
        "status": "ok",
        "message": "Backend is running"
    }

@app.get("/health")
async def health():
    """健康检查"""
    return {
        "status": "healthy",
        "service": "cover-fetch-api"
    }

if __name__ == "__main__":
    import uvicorn
    
    host = os.getenv("HOST", "127.0.0.1")
    port = int(os.getenv("PORT", 8003))
    
    uvicorn.run(
        "main:app",
        host=host,
        port=port,
        reload=True
    )