import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ClientApiService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // Expenses endpoints
  getExpenses(): Observable<any> {
    return this.http.get(`${this.apiUrl}/expenses`);
  }

  // Dashboard endpoints
  getDashboard(): Observable<any> {
    return this.http.get(`${this.apiUrl}/dashboard`);
  }

  // Project details endpoints
  getProjectDetails(): Observable<any> {
    return this.http.get(`${this.apiUrl}/project-detail`);
  }

  // Feedback endpoints
  getFeedback(): Observable<any> {
    return this.http.get(`${this.apiUrl}/feedback`);
  }

  sendFeedback(feedbackData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/feedback`, feedbackData);
  }
}
