import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-tags-filter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tags-filter.component.html',
  styleUrl: './tags-filter.component.css'
})
export class TagsFilterComponent {
  @Input() tags: string[] = [];
  @Output() selectedTags: EventEmitter<string> = new EventEmitter<string>();
  isActiveTag: string = '';
  constructor() { }

  onSelectTag(tag: string) {
    this.isActiveTag = tag;
    this.selectedTags.emit(tag);
  }

}
