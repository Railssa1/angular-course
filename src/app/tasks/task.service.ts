import { Injectable } from "@angular/core";
import { NewTaskData } from "./task/task.model";

@Injectable({ providedIn: 'root' })
export class TaskService {
  private tasks = [
    {
      id: "t1",
      userId: "u1",
      title: "Aprender angular",
      summary: "Estudando angular 20",
      dueDate: "2025-12-12"
    },
    {
      id: "t2",
      userId: "u2",
      title: "Aprender Java",
      summary: "Estudando java e angular",
      dueDate: "2025-12-12"
    },
    {
      id: "t3",
      userId: "u2",
      title: "Entendo arquitetura",
      summary: "Estudando arquitetura de sistemas",
      dueDate: "2025-12-12"
    },
  ];

  constructor() {
    const tasks = localStorage.getItem("tasks");

    if (tasks) {
      this.tasks = JSON.parse(tasks);
    }
  }

  getUserTask(userId: string) {
    return this.tasks.filter((task) => task.userId === userId);
  }

  addTask(taskData: NewTaskData, userId: string) {
    this.tasks.unshift({
      id: new Date().getDate().toString(),
      userId: userId,
      title: taskData.title,
      summary: taskData.summary,
      dueDate: taskData.dueDate
    });

    this.saveTasks()
  }

  removeTask(id: string) {
    this.tasks = this.tasks.filter((task) => task.id !== id);
    this.saveTasks();
  }

  private saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(this.tasks))
  }
}
