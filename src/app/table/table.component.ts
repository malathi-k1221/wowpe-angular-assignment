import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task } from '../models/task.model';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.css']
})
export class TableComponent implements OnInit {

  tasks: Task[] = [];
  filteredTasks: Task[] = [];

  // form model
  currentTask: Task = this.getEmptyTask();
  isEditMode = false;

  searchText = '';
  selectedStatus = '';
  selectedPriority = '';

  ngOnInit() {
    this.tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    this.applyFilters();
  }

  getEmptyTask(): Task {
    return {
      id: 0,
      title: '',
      description: '',
      priority: 'Low',
      status: 'To Do'
    };
  }

  applyFilters() {
    this.filteredTasks = this.tasks.filter(task => {
      const matchesSearch =
        task.title.toLowerCase().includes(this.searchText.toLowerCase());

      const matchesStatus =
        this.selectedStatus ? task.status === this.selectedStatus : true;

      const matchesPriority =
        this.selectedPriority ? task.priority === this.selectedPriority : true;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }

  saveTask() {
    if (this.isEditMode) {
      const index = this.tasks.findIndex(t => t.id === this.currentTask.id);
      this.tasks[index] = { ...this.currentTask };
      alert('Task updated successfully');
    } else {
      this.currentTask.id = Date.now();
      this.tasks.push({ ...this.currentTask });
      alert('Task added successfully');
    }

    this.resetForm();
    this.persist();
  }

  editTask(task: Task) {
    this.currentTask = { ...task };
    this.isEditMode = true;
  }

  deleteTask(id: number) {
    if (confirm('Are you sure you want to delete this task?')) {
      this.tasks = this.tasks.filter(t => t.id !== id);
      this.persist();
      alert('Task deleted successfully');
    }
  }

  resetForm() {
    this.currentTask = this.getEmptyTask();
    this.isEditMode = false;
  }

  persist() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
    this.applyFilters();
  }
}
