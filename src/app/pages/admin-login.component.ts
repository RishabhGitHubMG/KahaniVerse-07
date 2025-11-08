import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../services/api.service';
import { ToastService } from '../services/toast.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './admin-login.component.html',
  styleUrl: './admin-login.component.css'
})
export class AdminLoginComponent {
  credentials = signal({ username: '', password: '' });
  isLoading = signal(false);

  constructor(
    private apiService: ApiService,
    private toastService: ToastService,
    private router: Router
  ) {}

  handleLogin(e: Event) {
    e.preventDefault();
    
    if (!this.credentials().username || !this.credentials().password) {
      this.toastService.error('Please enter both username and password');
      return;
    }

    this.isLoading.set(true);
    this.apiService.adminLogin(this.credentials()).subscribe({
      next: (response) => {
        localStorage.setItem('admin_token', response.access_token);
        this.toastService.success('Login successful!');
        setTimeout(() => {
          this.router.navigate(['/admin/dashboard']);
        }, 500);
      },
      error: (error) => {
        if (error.status === 401) {
          this.toastService.error('Invalid username or password');
        } else {
          this.toastService.error('Login failed. Please try again.');
        }
        this.isLoading.set(false);
      }
    });
  }

  updateCredentials(field: string, value: string) {
    const creds = this.credentials();
    creds[field as keyof typeof creds] = value;
    this.credentials.set({ ...creds });
  }
}
