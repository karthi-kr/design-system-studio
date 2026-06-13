import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  private apiUrl =
    'http://localhost:5000/api/projects';

  constructor(
    private http: HttpClient
  ) {}

  getProjects(): Observable<any> {

    const token =
      localStorage.getItem('token');

    return this.http.get(
      this.apiUrl,
      {
        headers: {
          Authorization:
            `Bearer ${token}`
        }
      }
    );

  }
  createProject(data: any): Observable<any> {

  const token =
    localStorage.getItem('token');

  return this.http.post(
    this.apiUrl,
    data,
    {
      headers: {
        Authorization:
          `Bearer ${token}`
      }
    }
  );

}

}