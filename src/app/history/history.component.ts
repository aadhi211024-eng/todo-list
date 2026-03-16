import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ScrollingModule } from '@angular/cdk/scrolling';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule, FormsModule, ScrollingModule],
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.css']
})
export class HistoryComponent implements OnInit {

  selectedDate: string = '';

  historyList: any[] = [];
  filteredHistory: any[] = [];

  showNoHistoryCard = false;

  ngOnInit() {

    const data = localStorage.getItem('todoHistory');

    if (data) {
      const parsed = JSON.parse(data);

      // Ensure every item is an object with date/task/status
      this.historyList = parsed.map((item: any) => {

        if (typeof item === 'string') {
          return {
            date: item,
            task: 'Unknown Task',
            status: 'Completed'
          };
        }

        return item;
      });

    } else {
      this.historyList = [];
    }

    this.filteredHistory = [...this.historyList];
  }


  filterByDate() {

    if (!this.selectedDate) {
      this.filteredHistory = [...this.historyList];
      return;
    }

    this.filteredHistory = this.historyList.filter(item => {

      const taskDate = new Date(item.date)
        .toISOString()
        .split('T')[0];

      return taskDate === this.selectedDate;

    });

  }


  clearAllHistory() {

    if (this.historyList.length === 0) {

      this.showNoHistoryCard = true;

      setTimeout(() => {
        this.showNoHistoryCard = false;
      }, 2000);

      return;
    }

    const confirmClear = confirm("Clear all history?");

    if (confirmClear) {

      this.historyList = [];
      this.filteredHistory = [];

      localStorage.removeItem('todoHistory');

    }

  }

}