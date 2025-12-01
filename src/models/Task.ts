export type Difficulty = 'baja' | 'media' | 'alta';
export type Status = 'pendiente' | 'en_progreso' | 'completada';

import { v4 as uuid } from 'uuid';

export class Task {
  id: string;
  title: string;
  difficulty: Difficulty;
  createdAt: Date;

  constructor(title: string, difficulty: Difficulty){
    this.id = uuid();
    this.title = title;
    this.difficulty = difficulty;
    this.createdAt = new Date();
  }
}