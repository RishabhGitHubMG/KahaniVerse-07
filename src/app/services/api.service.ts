import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { MockDataService } from './mock-data.service';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = (typeof window !== 'undefined' && window.location.origin) || '';
  private baseApi = '/api';

  constructor(
    private http: HttpClient,
    private mockDataService: MockDataService
  ) {
    // Try to get backend URL from environment
    if (typeof window !== 'undefined' && (window as any).__BACKEND_URL__) {
      this.baseApi = (window as any).__BACKEND_URL__ + '/api';
    }
  }

  // Audiobooks
  getAudiobooks(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseApi}/audiobooks`).pipe(
      catchError((error) => {
        console.error('API Error - Using mock audiobooks:', error.message || error.status);
        return of(this.mockDataService.getMockAudiobooks());
      })
    );
  }

  getAudiobookById(id: string): Observable<any> {
    return this.http.get<any>(`${this.baseApi}/audiobooks/${id}`);
  }

  createAudiobook(data: any): Observable<any> {
    return this.http.post<any>(`${this.baseApi}/admin/audiobooks`, data, {
      headers: this.getAuthHeaders()
    });
  }

  updateAudiobook(id: string, data: any): Observable<any> {
    return this.http.put<any>(`${this.baseApi}/admin/audiobooks/${id}`, data, {
      headers: this.getAuthHeaders()
    });
  }

  deleteAudiobook(id: string): Observable<any> {
    return this.http.delete<any>(`${this.baseApi}/admin/audiobooks/${id}`, {
      headers: this.getAuthHeaders()
    });
  }

  bulkDeleteAudiobooks(ids: string[]): Observable<any> {
    return this.http.post<any>(`${this.baseApi}/admin/audiobooks/bulk-delete`, { ids }, {
      headers: this.getAuthHeaders()
    });
  }

  incrementAudiobookView(id: string): Observable<any> {
    return this.http.post<any>(`${this.baseApi}/audiobooks/${id}/view`, {});
  }

  // Blogs
  getBlogs(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseApi}/blogs`).pipe(
      catchError((error) => {
        console.error('API Error - Using mock blogs:', error.message || error.status);
        return of(this.mockDataService.getMockBlogs());
      })
    );
  }

  getBlogById(id: string): Observable<any> {
    return this.http.get<any>(`${this.baseApi}/blogs/${id}`);
  }

  createBlog(data: any): Observable<any> {
    return this.http.post<any>(`${this.baseApi}/admin/blogs`, data, {
      headers: this.getAuthHeaders()
    });
  }

  updateBlog(id: string, data: any): Observable<any> {
    return this.http.put<any>(`${this.baseApi}/admin/blogs/${id}`, data, {
      headers: this.getAuthHeaders()
    });
  }

  deleteBlog(id: string): Observable<any> {
    return this.http.delete<any>(`${this.baseApi}/admin/blogs/${id}`, {
      headers: this.getAuthHeaders()
    });
  }

  bulkDeleteBlogs(ids: string[]): Observable<any> {
    return this.http.post<any>(`${this.baseApi}/admin/blogs/bulk-delete`, { ids }, {
      headers: this.getAuthHeaders()
    });
  }

  incrementBlogView(id: string): Observable<any> {
    return this.http.post<any>(`${this.baseApi}/blogs/${id}/view`, {});
  }

  // Categories
  getCategories(): Observable<any> {
    return this.http.get<any>(`${this.baseApi}/categories`).pipe(
      catchError((error) => {
        console.error('API Error - Using mock categories:', error.message || error.status);
        return of(this.mockDataService.getMockCategories());
      })
    );
  }

  // Contact
  submitContact(data: any): Observable<any> {
    return this.http.post<any>(`${this.baseApi}/contact`, data);
  }

  getContacts(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseApi}/admin/contacts`, {
      headers: this.getAuthHeaders()
    });
  }

  deleteContact(id: string): Observable<any> {
    return this.http.delete<any>(`${this.baseApi}/admin/contacts/${id}`, {
      headers: this.getAuthHeaders()
    });
  }

  bulkDeleteContacts(ids: string[]): Observable<any> {
    return this.http.post<any>(`${this.baseApi}/admin/contacts/bulk-delete`, { ids }, {
      headers: this.getAuthHeaders()
    });
  }

  exportContacts(): Observable<Blob> {
    return this.http.get(`${this.baseApi}/admin/contacts/export`, {
      headers: this.getAuthHeaders(),
      responseType: 'blob'
    });
  }

  // Newsletter
  subscribeNewsletter(email: string): Observable<any> {
    return this.http.post<any>(`${this.baseApi}/newsletter`, { email });
  }

  getNewsletters(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseApi}/admin/newsletters`, {
      headers: this.getAuthHeaders()
    });
  }

  deleteNewsletter(id: string): Observable<any> {
    return this.http.delete<any>(`${this.baseApi}/admin/newsletters/${id}`, {
      headers: this.getAuthHeaders()
    });
  }

  bulkDeleteNewsletters(ids: string[]): Observable<any> {
    return this.http.post<any>(`${this.baseApi}/admin/newsletters/bulk-delete`, { ids }, {
      headers: this.getAuthHeaders()
    });
  }

  exportNewsletters(): Observable<Blob> {
    return this.http.get(`${this.baseApi}/admin/newsletters/export`, {
      headers: this.getAuthHeaders(),
      responseType: 'blob'
    });
  }

  // Admin Auth
  adminLogin(credentials: any): Observable<any> {
    return this.http.post<any>(`${this.baseApi}/admin/login`, credentials);
  }

  changePassword(data: any): Observable<any> {
    return this.http.post<any>(`${this.baseApi}/admin/change-password`, data, {
      headers: this.getAuthHeaders()
    });
  }

  // Analytics
  getAnalytics(): Observable<any> {
    return this.http.get<any>(`${this.baseApi}/admin/analytics`, {
      headers: this.getAuthHeaders()
    });
  }

  private getAuthHeaders() {
    const token = localStorage.getItem('admin_token');
    return {
      'Authorization': `Bearer ${token}`
    };
  }
}
