from pydantic import BaseModel, Field


class ActivitySchema(BaseModel):
    name: str = Field(..., min_length=2)
    activity: str = Field(..., min_length=2)
    hours: float = Field(..., gt=0)