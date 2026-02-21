import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { APP_CONFIG } from '@errormanagement/shared/util-config';
import { User } from '@errormanagement/shared/domain';
import { PagedResponse } from '../paged-response';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private http = inject(HttpClient);
  private config = inject(APP_CONFIG);

  getUsers(
    page: number,
    pageSize: number,
    searchText = '',
    category = '',
  ): Observable<PagedResponse> {
    // Validate pagination parameters
    if (!Number.isInteger(page) || page < 1) {
      return throwError(() => new Error('Invalid page number'));
    }
    if (!Number.isInteger(pageSize) || pageSize < 1 || pageSize > 100) {
      return throwError(() => new Error('Invalid page size'));
    }

    let params = new HttpParams()
      .set('page', page.toString())
      .set('pageSize', pageSize.toString());

    // Sanitize search text
    if (searchText && searchText.trim().length > 0) {
      const sanitizedSearch = searchText
        .trim()
        .substring(0, 255) // Max length
        .replace(/[<>"']/g, ''); // Remove special chars
      params = params.set('search', sanitizedSearch);
    }

    // Validate category against whitelist
    const VALID_CATEGORIES = ['admin', 'user', 'moderator'];
    if (category && VALID_CATEGORIES.includes(category)) {
      params = params.set('role', category);
    }

    return this.http.get<PagedResponse>(`${this.config.apiUrl}/users`, {
      params,
    });
  }
  // /**
  //  * Get paginated users from API
  //  * Backend handle filtering, sorting, and pagination
  //  */
  // getUsers(
  //   page: number,
  //   pageSize: number,
  //   searchText = '',
  //   category = '',
  // ): Observable<PagedResponse> {
  //   //Build query parameters
  //   let params = new HttpParams()
  //     .set('page', page.toString())
  //     .set('pageSize', pageSize.toString());

  //   if (searchText) {
  //     params = params.set('search', searchText);
  //   }

  //   if (category) {
  //     params = params.set('role', category);
  //   }

  //   //Call backend API
  //   return this.http.get<PagedResponse>(`${this.config.apiUrl}/users`, {
  //     params,
  //   });
  // }

  /**
   * Get single user by ID
   */
  getUserById(id: number): Observable<User> {
    // Validate ID is a positive integer
    if (!Number.isInteger(id) || id <= 0) {
      return throwError(() => new Error('Invalid user ID'));
    }

    // Use encodeURIComponent for extra safety (though number is safer)
    const safeId = encodeURIComponent(id.toString());
    return this.http.get<User>(`${this.config.apiUrl}/users/${safeId}`);
  }

  /**
   * Create new user
   */
  createUser(user: Partial<User>): Observable<User> {
    return this.http.post<User>(`${this.config.apiUrl}/users`, user);
  }

  /**
   * Update existing user
   */
  updateUser(id: number, user: Partial<User>): Observable<User> {
    return this.http.put<User>(`${this.config.apiUrl}/users/${id}`, user);
  }

  /**
   * Delete user
   */
  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.config.apiUrl}/users/${id}`);
  }

  /**
   * Update user status
   */
  updateUserStatus(
    id: number,
    status: 'Active' | 'Inactive',
  ): Observable<User> {
    return this.http.patch<User>(`${this.config.apiUrl}/users/${id}/status`, {
      status,
    });
  }
}
