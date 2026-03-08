from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# allow frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/compare")
async def compare(file1: UploadFile = File(...), file2: UploadFile = File(...)):
    def decode_content(content_bytes):
        try:
            return content_bytes.decode("utf-8")
        except UnicodeDecodeError:
            try:
                return content_bytes.decode("latin-1")
            except Exception:
                return "[Unable to decode file contents]"

    content1 = decode_content(await file1.read())
    content2 = decode_content(await file2.read())

    return {
        "left": content1,
        "right": content2
    }