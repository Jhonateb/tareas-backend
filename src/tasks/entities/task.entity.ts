// src/tasks/entities/task.entity.ts

import { User } from '../../auth/entities/user.entity'; // Importamos la entidad User
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';

@Entity({ name: 'tasks' }) // La tabla se llamará 'tasks'
export class Task {
  @PrimaryGeneratedColumn('increment') // Llave primaria autoincremental numérica
  id: number;

  @Column() // El título de la tarea
  title: string;

  @Column({ type: 'text', nullable: true }) // Descripción opcional
  description: string;

  @Column({ default: false }) // Por defecto, una tarea no está completada
  done: boolean;

  // --- Relación Muchos a Uno con User ---
  // Muchas tareas pertenecen a un solo usuario.
  @ManyToOne(() => User, (user) => user.tasks)
  user: User;
}