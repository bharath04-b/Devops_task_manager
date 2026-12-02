
from sqlalchemy import select
from sqlalchemy.orm import Session

from models import Task
from schemas import TaskCreate, TaskUpdate


# CREATE
def create_task(db: Session, task: TaskCreate):

    new_task = Task(
        title=task.title,
        description=task.description
    )

    db.add(new_task)
    db.commit()
    db.refresh(new_task)

    return new_task


# READ ALL
def get_tasks(db: Session):

    return db.scalars(
        select(Task).order_by(Task.id)
    ).all()


# READ ONE
def get_task(db: Session, task_id: int):

    return db.get(Task, task_id)


# UPDATE
def update_task(
    db: Session,
    task_id: int,
    task: TaskUpdate
):

    existing_task = db.get(Task, task_id)

    if existing_task is None:
        return None

    existing_task.completed = task.completed

    db.commit()
    db.refresh(existing_task)

    return existing_task


# DELETE
def delete_task(db: Session, task_id: int):

    existing_task = db.get(Task, task_id)

    if existing_task is None:
        return False

    db.delete(existing_task)
    db.commit()

    return True

