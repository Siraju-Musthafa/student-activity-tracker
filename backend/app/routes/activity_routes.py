from fastapi import APIRouter, HTTPException, Depends

from sqlalchemy.orm import Session

from app.schemas.activity_schema import ActivitySchema

from app.services.activity_service import (
    create_activity_service,
    get_activities_service,
    get_summary_service,
    delete_activity_service
)

from app.database.db import get_db


router = APIRouter()


# CREATE ACTIVITY
@router.post("/activities", status_code=201)
def create_activity(
    data: ActivitySchema,
    db: Session = Depends(get_db)
):

    activity = create_activity_service(data, db)

    return {
        "message": "Activity created successfully",
        "data": activity
    }


# GET ACTIVITIES
@router.get("/activities")
def get_activities(
    db: Session = Depends(get_db)
):

    activities = get_activities_service(db)

    return {
        "data": activities
    }


# DELETE ACTIVITY
@router.delete("/activities/{id}")
def delete_activity(
    id: int,
    db: Session = Depends(get_db)
):

    deleted = delete_activity_service(id, db)

    if not deleted:

        raise HTTPException(
            status_code=404,
            detail="Activity not found"
        )

    return {
        "message": "Activity deleted successfully"
    }


# GET SUMMARY
@router.get("/summary")
def get_summary(
    db: Session = Depends(get_db)
):

    return get_summary_service(db)