from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy import create_engine, Column, Integer, String, Text
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# --- DATABASE CONFIGURATION ---
DATABASE_URL = "sqlite:///./niwarika.db"
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# Define how the data looks in the Database (The Table)
class Inquiry(Base):
    __tablename__ = "inquiries"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    email = Column(String)
    message = Column(Text)

# Create the database file and table immediately
Base.metadata.create_all(bind=engine)

# --- FASTAPI SETUP ---
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ContactForm(BaseModel):
    name: str
    email: str
    message: str

@app.get("/")
async def read_root():
    return {"status": "NIWARIKA Backend & Database Active"}

# --- THE SAVING LOGIC ---
@app.post("/api/contact")
async def handle_contact(data: ContactForm):
    db = SessionLocal()
    try:
        # 1. Create a new database entry
        new_entry = Inquiry(name=data.name, email=data.email, message=data.message)
        # 2. Add it to the session
        db.add(new_entry)
        # 3. Save it to the .db file
        db.commit()
        db.refresh(new_entry)
        print(f"✅ PERMANENTLY SAVED: {data.name}")
        return {"status": "success", "id": new_entry.id}
    finally:
        db.close()

# --- THE VIEWER ---
@app.get("/view")
async def view_data():
    db = SessionLocal()
    # Pull everything from the database to show in Safari
    items = db.query(Inquiry).all()
    db.close()
    return {"database_content": items}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)