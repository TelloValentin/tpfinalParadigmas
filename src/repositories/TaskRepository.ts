import { Task } from '../models/Task.js';

export class TaskRepository {
  tasks: Task[] = [];

  add(task: Task){
    this.tasks.push(task);
  }

  list(){
    return this.tasks;
  }
}