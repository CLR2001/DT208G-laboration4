import { Component, computed, inject, signal, ViewEncapsulation } from '@angular/core';
import { FetcherService } from '../../services/fetcher.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  encapsulation: ViewEncapsulation.Emulated
})
export class Home {
  private fetcherService = inject(FetcherService);
  courses = toSignal(this.fetcherService.getCourses(), {initialValue: []});

  searchInput = signal('');

  
  sortConfig = signal({column: 'coursename',  direction: 'asc'});
  
  updateSortConfig(column: string) {
    this.sortConfig.update(currentConfig => ({
      column,
      direction: currentConfig.column === column && currentConfig.direction === 'asc' ? 'desc' : 'asc'
    }));   
  }

  filteredCourses = computed(() => {
    const input = this.searchInput().toLowerCase();
    let result = this.courses().filter(course => 
      course.code.toLowerCase().includes(input) || course.coursename.toLowerCase().includes(input)
    );
    
    const { column, direction } = this.sortConfig();

    result.sort((a, b) => {
      const valueA = String(a[column as keyof typeof a]);
      const valueB = String(b[column as keyof typeof b]);
      const result = valueA.localeCompare(valueB);
      return direction === 'asc' ? result : -result;
    });

    return result;
  });

}
