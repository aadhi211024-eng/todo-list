import { Routes } from '@angular/router';
import { TodoComponent } from './todo/todo.component';
import { HistoryComponent } from './history/history.component';

export const routes: Routes = [
  { path: '', component: TodoComponent },
  { path: 'history', component: HistoryComponent }
];