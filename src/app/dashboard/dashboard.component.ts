import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Task } from '../models/task.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {

  tasks: Task[] = [];

  ngOnInit() {
    const storedTasks = localStorage.getItem('tasks');

    if (storedTasks) {
      this.tasks = JSON.parse(storedTasks);
    } else {
      // sample tasks
      this.tasks = [
        { id: 1, title: 'Task 1', description: 'Demo', priority: 'High', status: 'To Do' },
        { id: 2, title: 'Task 2', description: 'Demo', priority: 'Medium', status: 'Done' },
        { id: 3, title: 'Task 3', description: 'Demo', priority: 'Low', status: 'In Progress' }
      ];
      localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }
  }

  get totalTasks() {
    return this.tasks.length;
  }

  get completedTasks() {
    return this.tasks.filter(t => t.status === 'Done').length;
  }

  get pendingTasks() {
    return this.tasks.filter(t => t.status !== 'Done').length;
  }
}
