import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Todo {
  text: string;
  completed: boolean;
}

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo.html',
  styleUrls: ['./todo.css']
})
export class TodoComponent {
  todos: Todo[] = [];
  newTodo: string = '';
  isDarkMode: boolean = false;
  toasts: { message: string; type: string; id: number }[] = [];
  toastIdCounter = 0;

  constructor() {
    // Load todos from localStorage
    const saved = localStorage.getItem('todos');
    if (saved) {
      this.todos = JSON.parse(saved);
    }

    // Load theme from localStorage
    const savedTheme = localStorage.getItem('theme');
    this.isDarkMode = savedTheme === 'dark';
    if (this.isDarkMode) {
      document.body.classList.add('dark-theme');
    }
  }

  saveTodos() {
    localStorage.setItem('todos', JSON.stringify(this.todos));
  }

  showToast(message: string, type: string = 'error') {
    const id = this.toastIdCounter++;
    this.toasts.push({ message, type, id });
    setTimeout(() => {
      this.toasts = this.toasts.filter(t => t.id !== id);
    }, 3000);
  }

  addTodo() {
    if (this.newTodo.trim() !== '') {
      this.todos.push({ text: this.newTodo, completed: false });
      this.newTodo = '';
      this.saveTodos();
    } else {
      this.showToast('Please enter a task description!');
    }
  }

  deleteTodo(index: number) {
    this.todos.splice(index, 1);
    this.saveTodos();
  }

  toggleTodo(todo: Todo) {
    todo.completed = !todo.completed;
    this.saveTodos();
  }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    if (this.isDarkMode) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
    localStorage.setItem('theme', this.isDarkMode ? 'dark' : 'light');
  }

  clearAll() {
    this.todos = [];
    this.saveTodos();
  }

  remainingTasks(): number {
    return this.todos.filter(todo => !todo.completed).length;
  }

  getCompletionPercentage(): number {
    if (this.todos.length === 0) return 0;
    const completed = this.todos.filter(todo => todo.completed).length;
    return Math.round((completed / this.todos.length) * 100);
  }

}
