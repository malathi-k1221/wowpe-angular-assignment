import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DragDropModule, CdkDragDrop, transferArrayItem } from '@angular/cdk/drag-drop';
import { Task } from '../models/task.model';

@Component({
  selector: 'app-kanban',
  standalone: true,
  imports: [CommonModule, DragDropModule],
  templateUrl: './kanban.component.html',
  styleUrls: ['./kanban.component.css']
})
export class KanbanComponent implements OnInit {

  todo: Task[] = [];
  inProgress: Task[] = [];
  done: Task[] = [];

  ngOnInit() {
    const tasks: Task[] = JSON.parse(localStorage.getItem('tasks') || '[]');

    this.todo = tasks.filter(t => t.status === 'To Do');
    this.inProgress = tasks.filter(t => t.status === 'In Progress');
    this.done = tasks.filter(t => t.status === 'Done');
  }

  drop(event: CdkDragDrop<Task[]>, newStatus: 'To Do' | 'In Progress' | 'Done') {
    transferArrayItem(
      event.previousContainer.data,
      event.container.data,
      event.previousIndex,
      event.currentIndex
    );

    event.container.data[event.currentIndex].status = newStatus;
    this.saveTasks();
  }

  saveTasks() {
    const allTasks = [...this.todo, ...this.inProgress, ...this.done];
    localStorage.setItem('tasks', JSON.stringify(allTasks));
  }
}
