import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';
import { ToastService } from '../services/toast.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {
  activeTab = signal<'analytics' | 'contacts' | 'newsletters' | 'audiobooks' | 'blogs'>('analytics');
  
  // Data
  contacts = signal<any[]>([]);
  newsletters = signal<any[]>([]);
  audiobooks = signal<any[]>([]);
  blogs = signal<any[]>([]);
  analytics = signal<any>(null);
  categories = signal<any>({ audiobook_categories: [], blog_categories: [] });
  
  // UI State
  isLoading = signal(false);
  showModal = signal(false);
  modalType = signal<'audiobook' | 'blog'>('audiobook');
  modalMode = signal<'add' | 'edit'>('add');
  editingItem = signal<any>(null);
  formData = signal<any>({});
  
  showPasswordModal = signal(false);
  passwordData = signal({ current_password: '', new_password: '', confirm_password: '' });
  
  // Search and filters
  searchContacts = signal('');
  searchNewsletters = signal('');
  searchAudiobooks = signal('');
  searchBlogs = signal('');
  
  selectedContacts = signal<string[]>([]);
  selectedNewsletters = signal<string[]>([]);
  selectedAudiobooks = signal<string[]>([]);
  selectedBlogs = signal<string[]>([]);

  constructor(
    private apiService: ApiService,
    private toastService: ToastService,
    private router: Router
  ) {}

  ngOnInit() {
    const token = localStorage.getItem('admin_token');
    if (!token) {
      this.toastService.error('Session expired. Please login again.');
      this.router.navigate(['/admin/login']);
      return;
    }
    this.loadData();
  }

  loadData() {
    this.isLoading.set(true);
    Promise.all([
      this.apiService.getContacts().toPromise(),
      this.apiService.getNewsletters().toPromise(),
      this.apiService.getAudiobooks().toPromise(),
      this.apiService.getBlogs().toPromise(),
      this.apiService.getAnalytics().toPromise(),
      this.apiService.getCategories().toPromise()
    ]).then(([contacts, newsletters, audiobooks, blogs, analytics, categories]) => {
      this.contacts.set(contacts || []);
      this.newsletters.set(newsletters || []);
      this.audiobooks.set(audiobooks || []);
      this.blogs.set(blogs || []);
      this.analytics.set(analytics);
      this.categories.set(categories);
      this.isLoading.set(false);
    }).catch(error => {
      if (error.status === 401) {
        this.toastService.error('Session expired. Please login again.');
        localStorage.removeItem('admin_token');
        this.router.navigate(['/admin/login']);
      } else {
        this.toastService.error('Failed to load data');
      }
      this.isLoading.set(false);
    });
  }

  handleLogout() {
    localStorage.removeItem('admin_token');
    this.toastService.success('Logged out successfully');
    this.router.navigate(['/admin/login']);
  }

  // Contacts
  toggleContactSelection(id: string) {
    const selected = this.selectedContacts();
    const index = selected.indexOf(id);
    if (index > -1) {
      selected.splice(index, 1);
    } else {
      selected.push(id);
    }
    this.selectedContacts.set([...selected]);
  }

  toggleAllContacts() {
    const selected = this.selectedContacts();
    const allIds = this.contacts().map(c => c.id);
    if (selected.length === allIds.length) {
      this.selectedContacts.set([]);
    } else {
      this.selectedContacts.set(allIds);
    }
  }

  deleteContact(id: string) {
    if (!confirm('Are you sure you want to delete this contact?')) return;
    
    this.apiService.deleteContact(id).subscribe({
      next: () => {
        this.toastService.success('Contact deleted');
        this.loadData();
      },
      error: () => this.toastService.error('Failed to delete contact')
    });
  }

  bulkDeleteContacts() {
    if (this.selectedContacts().length === 0) {
      this.toastService.error('No contacts selected');
      return;
    }
    if (!confirm(`Delete ${this.selectedContacts().length} contacts?`)) return;
    
    this.apiService.bulkDeleteContacts(this.selectedContacts()).subscribe({
      next: () => {
        this.toastService.success('Contacts deleted');
        this.selectedContacts.set([]);
        this.loadData();
      },
      error: () => this.toastService.error('Failed to delete contacts')
    });
  }

  exportContacts() {
    this.apiService.exportContacts().subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `contacts-${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
        window.URL.revokeObjectURL(url);
      },
      error: () => this.toastService.error('Failed to export contacts')
    });
  }

  // Newsletters
  toggleNewsletterSelection(id: string) {
    const selected = this.selectedNewsletters();
    const index = selected.indexOf(id);
    if (index > -1) {
      selected.splice(index, 1);
    } else {
      selected.push(id);
    }
    this.selectedNewsletters.set([...selected]);
  }

  toggleAllNewsletters() {
    const selected = this.selectedNewsletters();
    const allIds = this.newsletters().map(n => n.id);
    if (selected.length === allIds.length) {
      this.selectedNewsletters.set([]);
    } else {
      this.selectedNewsletters.set(allIds);
    }
  }

  deleteNewsletter(id: string) {
    if (!confirm('Are you sure?')) return;
    
    this.apiService.deleteNewsletter(id).subscribe({
      next: () => {
        this.toastService.success('Newsletter subscription deleted');
        this.loadData();
      },
      error: () => this.toastService.error('Failed to delete')
    });
  }

  bulkDeleteNewsletters() {
    if (this.selectedNewsletters().length === 0) {
      this.toastService.error('No newsletters selected');
      return;
    }
    if (!confirm(`Delete ${this.selectedNewsletters().length} subscriptions?`)) return;
    
    this.apiService.bulkDeleteNewsletters(this.selectedNewsletters()).subscribe({
      next: () => {
        this.toastService.success('Subscriptions deleted');
        this.selectedNewsletters.set([]);
        this.loadData();
      },
      error: () => this.toastService.error('Failed to delete subscriptions')
    });
  }

  exportNewsletters() {
    this.apiService.exportNewsletters().subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `newsletters-${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
        window.URL.revokeObjectURL(url);
      },
      error: () => this.toastService.error('Failed to export newsletters')
    });
  }

  // Audiobooks
  toggleAudiobookSelection(id: string) {
    const selected = this.selectedAudiobooks();
    const index = selected.indexOf(id);
    if (index > -1) {
      selected.splice(index, 1);
    } else {
      selected.push(id);
    }
    this.selectedAudiobooks.set([...selected]);
  }

  toggleAllAudiobooks() {
    const selected = this.selectedAudiobooks();
    const allIds = this.audiobooks().map(a => a.id);
    if (selected.length === allIds.length) {
      this.selectedAudiobooks.set([]);
    } else {
      this.selectedAudiobooks.set(allIds);
    }
  }

  openAudiobookModal(mode: 'add' | 'edit' = 'add', item: any = null) {
    this.modalType.set('audiobook');
    this.modalMode.set(mode);
    this.editingItem.set(item);
    if (mode === 'add') {
      this.formData.set({
        title: '',
        duration: '',
        thumbnail: '',
        link: '',
        category: this.categories().audiobook_categories[0] || '',
        featured: false
      });
    } else {
      this.formData.set({ ...item });
    }
    this.showModal.set(true);
  }

  deleteAudiobook(id: string) {
    if (!confirm('Are you sure?')) return;
    
    this.apiService.deleteAudiobook(id).subscribe({
      next: () => {
        this.toastService.success('Audiobook deleted');
        this.loadData();
      },
      error: () => this.toastService.error('Failed to delete audiobook')
    });
  }

  bulkDeleteAudiobooks() {
    if (this.selectedAudiobooks().length === 0) {
      this.toastService.error('No audiobooks selected');
      return;
    }
    if (!confirm(`Delete ${this.selectedAudiobooks().length} audiobooks?`)) return;
    
    this.apiService.bulkDeleteAudiobooks(this.selectedAudiobooks()).subscribe({
      next: () => {
        this.toastService.success('Audiobooks deleted');
        this.selectedAudiobooks.set([]);
        this.loadData();
      },
      error: () => this.toastService.error('Failed to delete audiobooks')
    });
  }

  // Blogs
  toggleBlogSelection(id: string) {
    const selected = this.selectedBlogs();
    const index = selected.indexOf(id);
    if (index > -1) {
      selected.splice(index, 1);
    } else {
      selected.push(id);
    }
    this.selectedBlogs.set([...selected]);
  }

  toggleAllBlogs() {
    const selected = this.selectedBlogs();
    const allIds = this.blogs().map(b => b.id);
    if (selected.length === allIds.length) {
      this.selectedBlogs.set([]);
    } else {
      this.selectedBlogs.set(allIds);
    }
  }

  openBlogModal(mode: 'add' | 'edit' = 'add', item: any = null) {
    this.modalType.set('blog');
    this.modalMode.set(mode);
    this.editingItem.set(item);
    if (mode === 'add') {
      this.formData.set({
        title: '',
        excerpt: '',
        date: new Date().toISOString().split('T')[0],
        category: this.categories().blog_categories[0] || '',
        featured: false
      });
    } else {
      this.formData.set({ ...item });
    }
    this.showModal.set(true);
  }

  deleteBlog(id: string) {
    if (!confirm('Are you sure?')) return;
    
    this.apiService.deleteBlog(id).subscribe({
      next: () => {
        this.toastService.success('Blog deleted');
        this.loadData();
      },
      error: () => this.toastService.error('Failed to delete blog')
    });
  }

  bulkDeleteBlogs() {
    if (this.selectedBlogs().length === 0) {
      this.toastService.error('No blogs selected');
      return;
    }
    if (!confirm(`Delete ${this.selectedBlogs().length} blogs?`)) return;
    
    this.apiService.bulkDeleteBlogs(this.selectedBlogs()).subscribe({
      next: () => {
        this.toastService.success('Blogs deleted');
        this.selectedBlogs.set([]);
        this.loadData();
      },
      error: () => this.toastService.error('Failed to delete blogs')
    });
  }

  closeModal() {
    this.showModal.set(false);
    this.formData.set({});
    this.editingItem.set(null);
  }

  handleModalSubmit(e: Event) {
    e.preventDefault();
    
    if (this.modalType() === 'audiobook') {
      const data = this.formData();
      if (!data.title || !data.category || !data.duration || !data.thumbnail || !data.link) {
        this.toastService.error('Please fill in all required fields');
        return;
      }

      if (this.modalMode() === 'add') {
        this.apiService.createAudiobook(data).subscribe({
          next: () => {
            this.toastService.success('Audiobook created');
            this.closeModal();
            this.loadData();
          },
          error: () => this.toastService.error('Failed to create audiobook')
        });
      } else {
        this.apiService.updateAudiobook(this.editingItem().id, data).subscribe({
          next: () => {
            this.toastService.success('Audiobook updated');
            this.closeModal();
            this.loadData();
          },
          error: () => this.toastService.error('Failed to update audiobook')
        });
      }
    } else if (this.modalType() === 'blog') {
      const data = this.formData();
      if (!data.title || !data.excerpt || !data.date || !data.category) {
        this.toastService.error('Please fill in all required fields');
        return;
      }

      if (this.modalMode() === 'add') {
        this.apiService.createBlog(data).subscribe({
          next: () => {
            this.toastService.success('Blog created');
            this.closeModal();
            this.loadData();
          },
          error: () => this.toastService.error('Failed to create blog')
        });
      } else {
        this.apiService.updateBlog(this.editingItem().id, data).subscribe({
          next: () => {
            this.toastService.success('Blog updated');
            this.closeModal();
            this.loadData();
          },
          error: () => this.toastService.error('Failed to update blog')
        });
      }
    }
  }

  openPasswordModal() {
    this.showPasswordModal.set(true);
  }

  closePasswordModal() {
    this.showPasswordModal.set(false);
    this.passwordData.set({ current_password: '', new_password: '', confirm_password: '' });
  }

  handleChangePassword(e: Event) {
    e.preventDefault();
    
    const data = this.passwordData();
    if (!data.current_password || !data.new_password || !data.confirm_password) {
      this.toastService.error('Please fill in all fields');
      return;
    }

    if (data.new_password.length < 6) {
      this.toastService.error('New password must be at least 6 characters');
      return;
    }

    if (data.new_password !== data.confirm_password) {
      this.toastService.error('Passwords do not match');
      return;
    }

    this.apiService.changePassword({
      current_password: data.current_password,
      new_password: data.new_password
    }).subscribe({
      next: () => {
        this.toastService.success('Password changed successfully');
        this.closePasswordModal();
      },
      error: (err) => {
        if (err.status === 401) {
          this.toastService.error('Current password is incorrect');
        } else {
          this.toastService.error('Failed to change password');
        }
      }
    });
  }

  updateFormData(field: string, value: any) {
    const data = this.formData();
    data[field] = value;
    this.formData.set({ ...data });
  }

  updatePasswordData(field: string, value: string) {
    const data = this.passwordData();
    data[field as keyof typeof data] = value;
    this.passwordData.set({ ...data });
  }

  setActiveTab(tab: 'analytics' | 'contacts' | 'newsletters' | 'audiobooks' | 'blogs') {
    this.activeTab.set(tab);
  }

  get filteredContacts() {
    return this.contacts().filter(c => 
      !this.searchContacts() || c.name.toLowerCase().includes(this.searchContacts().toLowerCase())
    );
  }

  get filteredNewsletters() {
    return this.newsletters().filter(n =>
      !this.searchNewsletters() || n.email.toLowerCase().includes(this.searchNewsletters().toLowerCase())
    );
  }

  get filteredAudiobooks() {
    return this.audiobooks().filter(a =>
      !this.searchAudiobooks() || a.title.toLowerCase().includes(this.searchAudiobooks().toLowerCase())
    );
  }

  get filteredBlogs() {
    return this.blogs().filter(b =>
      !this.searchBlogs() || b.title.toLowerCase().includes(this.searchBlogs().toLowerCase())
    );
  }
}
