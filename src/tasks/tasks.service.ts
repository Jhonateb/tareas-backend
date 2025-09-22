// src/tasks/tasks.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './entities/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { User } from '../auth/entities/user.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,
  ) {}

  async create(createTaskDto: CreateTaskDto, user: User): Promise<Task> {
    const newTask = this.taskRepository.create({
      ...createTaskDto,
      user, // Asocia la tarea con el usuario autenticado
    });
    return this.taskRepository.save(newTask);
  }

  async findAll(user: User): Promise<Task[]> {
    return this.taskRepository.find({
      where: { user: { id: user.id } },
    });
  }

  async findOne(id: number, user: User): Promise<Task> {
    const task = await this.taskRepository.findOne({
      where: { id, user: { id: user.id } },
    });
    if (!task) {
      throw new NotFoundException(`Tarea con el ID "${id}" no encontrada.`);
    }
    return task;
  }

  async update(id: number, updateTaskDto: UpdateTaskDto, user: User): Promise<Task> {
    const task = await this.findOne(id, user); 
    const updatedTask = this.taskRepository.merge(task, updateTaskDto);
    return this.taskRepository.save(updatedTask);
  }

  async remove(id: number, user: User): Promise<void> {
    const result = await this.taskRepository.delete({ id, user: { id: user.id } });
    if (result.affected === 0) {
      throw new NotFoundException(`Tarea con el ID "${id}" no encontrada.`);
    }
  }
}