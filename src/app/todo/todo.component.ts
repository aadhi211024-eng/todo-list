import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.css']
})
export class TodoComponent {

  // Input field
  taskInput: string = '';

  // Task arrays
  tasks: any[] = [];
  completedTasks: any[] = [];

  // Active tab
  activeTab: string = 'pending';


  // Add Task
  addTask() {

    if (this.taskInput.trim() === '') return;

    this.tasks.push({
      name: this.taskInput,
      date: new Date(),
      completed: false
    });

    this.taskInput = '';

  }


  // Move task to completed
  completeTask(index: number) {

    const task = this.tasks.splice(index, 1)[0];

    task.completed = true;

    this.completedTasks.push(task);

    // Save to history
    this.saveHistory(task);

  }


  // Move back to pending
  withdrawTask(index: number) {

    const task = this.completedTasks.splice(index, 1)[0];

    task.completed = false;

    this.tasks.push(task);

  }


  // Delete completed task
  deleteTask(index: number) {

    this.completedTasks.splice(index, 1);

  }


  // Save completed task to history
  saveHistory(task: any) {

    const history = JSON.parse(localStorage.getItem('todoHistory') || '[]');

    const historyItem = {
      date: new Date(),
      task: task.name,
      status: 'Completed'
    };

    history.push(historyItem);

    localStorage.setItem('todoHistory', JSON.stringify(history));

  }

}