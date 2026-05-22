import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FilterViewModel } from '../../viewModels/filterViewModel';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-filter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './filter.component.html',
  styleUrl: './filter.component.css'
})
export class FilterComponent {
  filters: FilterViewModel = new FilterViewModel();
  @Input() tags: string[] = [];
  @Output() onFilterApplied: EventEmitter<FilterViewModel> = new EventEmitter<FilterViewModel>();

  constructor() {
  }

  ngOnInit() {
  }

  applyFilters() {
    this.onFilterApplied.emit(this.filters);
  }
}
