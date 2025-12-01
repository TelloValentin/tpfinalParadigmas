import { Task } from '../models/Task.js';
import { TaskRepository } from '../repositories/TaskRepository.js';

export class TaskService {
  constructor(private repo: TaskRepository){}

  create(title: string, difficulty: any){
    const t = new Task(title, difficulty);
    this.repo.add(t);
    return t;
  }

  list(){
    return this.repo.list();
  }
}