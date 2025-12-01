import { TaskRepository } from './repositories/TaskRepository.js';
import { TaskService } from './services/TaskService.js';

const repo = new TaskRepository();
const service = new TaskService(repo);

console.log("CLI parcial (70%)");
service.create("Ejemplo", "media");
console.log(service.list());
