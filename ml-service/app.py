from pathlib import Path
from fastapi import FastAPI
from pydantic import BaseModel
from huggingface_hub import snapshot_download

from mistral_inference.transformer import Transformer
from mistral_inference.generate import generate
from mistral_common.tokens.tokenizers.mistral import MistralTokenizer
from mistral_common.protocol.instruct.messages import UserMessage
from mistral_common.protocol.instruct.request import ChatCompletionRequest

app = FastAPI()

MODEL_ID = "mistralai/Mistral-7B-Instruct-v0.3"
MODEL_DIR = Path.home() / "mistral_models" / "7B-Instruct-v0.3"

class GenReq(BaseModel):
    prompt: str
    max_tokens: int = 256

class GenRes(BaseModel):
    text: str

tokenizer = None
model = None

@app.on_event("startup")
def startup():
    global tokenizer, model

    MODEL_DIR.mkdir(parents=True, exist_ok=True)

    snapshot_download(
        repo_id=MODEL_ID,
        allow_patterns=["params.json", "consolidated.safetensors", "tokenizer.model.v3"],
        local_dir=str(MODEL_DIR),
    )  # download pattern matches model card [web:295]

    tokenizer = MistralTokenizer.from_file(str(MODEL_DIR / "tokenizer.model.v3"))
    model = Transformer.from_folder(str(MODEL_DIR))

@app.post("/generate", response_model=GenRes)
def gen(req: GenReq):
    # Instruct format
    chat = ChatCompletionRequest(messages=[UserMessage(content=req.prompt)])
    tokens = tokenizer.encode_chat_completion(chat).tokens

    out = generate([tokens], model, max_tokens=req.max_tokens, temperature=0.7)[0]
    decoded = tokenizer.decode(out)

    return GenRes(text=decoded)
