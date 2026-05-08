import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class FetcherService {
  private http = inject(HttpClient);
  private url = 'https://webbutveckling.miun.se/files/ramschema.json';

  getCourses(): Observable<Course[]> {
    return this.http.get<Course[]>(this.url);
  }
}
