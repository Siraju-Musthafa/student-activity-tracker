from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database.models import Activity


# CREATE ACTIVITY
def create_activity_service(data, db: Session):

    new_activity = Activity(
        name=data.name,
        activity=data.activity,
        hours=data.hours
    )

    db.add(new_activity)

    db.commit()

    db.refresh(new_activity)

    return new_activity


# GET ALL ACTIVITIES
def get_activities_service(db: Session):

    return db.query(Activity).all()


# DELETE ACTIVITY
def delete_activity_service(id: int, db: Session):

    activity = db.query(Activity).filter(
        Activity.id == id
    ).first()

    if activity:

        db.delete(activity)

        db.commit()

        return True

    return False


# GET SUMMARY
def get_summary_service(db: Session):

    activities = db.query(Activity).all()

    total_entries = len(activities)

    total_hours = sum(
        activity.hours for activity in activities
    )

    most_active_user = None

    if activities:

        result = (
            db.query(
                Activity.name,
                func.sum(Activity.hours).label("total")
            )
            .group_by(Activity.name)
            .order_by(func.sum(Activity.hours).desc())
            .first()
        )

        if result:
            most_active_user = result.name

    return {
        "total_entries": total_entries,
        "total_hours": total_hours,
        "most_active_user": most_active_user
    }