import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService } from '../services/api.service';
import { ToastService } from '../services/toast.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  mobileMenuOpen = signal(false);
  audiobooks = signal<any[]>([]);
  blogs = signal<any[]>([]);
  categories = signal<any>({ audiobook_categories: [], blog_categories: [] });
  
  audiobookSearch = signal('');
  blogSearch = signal('');
  audiobookCategory = signal('');
  blogCategory = signal('');
  
  contactForm = signal({ name: '', email: '', message: '' });
  newsletterEmail = signal('');
  isSubmitting = signal(false);

  constructor(
    private apiService: ApiService,
    private toastService: ToastService
  ) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.apiService.getCategories().subscribe({
      next: (data) => this.categories.set(data),
      error: (err) => console.error('Failed to load categories:', err)
    });

    this.apiService.getAudiobooks().subscribe({
      next: (data) => this.audiobooks.set(data),
      error: (err) => console.error('Failed to load audiobooks:', err)
    });

    this.apiService.getBlogs().subscribe({
      next: (data) => this.blogs.set(data),
      error: (err) => console.error('Failed to load blogs:', err)
    });
  }

  get filteredAudiobooks() {
    return this.audiobooks().filter(book => {
      const matchesSearch = !this.audiobookSearch() || 
        book.title.toLowerCase().includes(this.audiobookSearch().toLowerCase());
      const matchesCategory = !this.audiobookCategory() || book.category === this.audiobookCategory();
      return matchesSearch && matchesCategory;
    });
  }

  get filteredBlogs() {
    return this.blogs().filter(blog => {
      const matchesSearch = !this.blogSearch() || 
        blog.title.toLowerCase().includes(this.blogSearch().toLowerCase()) ||
        blog.excerpt.toLowerCase().includes(this.blogSearch().toLowerCase());
      const matchesCategory = !this.blogCategory() || blog.category === this.blogCategory();
      return matchesSearch && matchesCategory;
    });
  }

  toggleMobileMenu() {
    this.mobileMenuOpen.set(!this.mobileMenuOpen());
  }

  scrollToSection(id: string) {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      this.mobileMenuOpen.set(false);
    }
  }

  incrementAudiobookView(id: string) {
    this.apiService.incrementAudiobookView(id).subscribe({
      next: () => {
        const updated = this.audiobooks().map(book =>
          book.id === id ? { ...book, view_count: (book.view_count || 0) + 1 } : book
        );
        this.audiobooks.set(updated);
      }
    });
  }

  incrementBlogView(id: string) {
    this.apiService.incrementBlogView(id).subscribe({
      next: () => {
        const updated = this.blogs().map(blog =>
          blog.id === id ? { ...blog, view_count: (blog.view_count || 0) + 1 } : blog
        );
        this.blogs.set(updated);
      }
    });
  }

  shareContent(title: string, url: string) {
    if (navigator.share) {
      navigator.share({ title, url });
    } else {
      navigator.clipboard.writeText(url);
      this.toastService.success('Link copied to clipboard!');
    }
  }

  shareOnWhatsApp(title: string, url: string) {
    const text = `${title} - ${url}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  }

  shareOnTwitter(title: string, url: string) {
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
      '_blank'
    );
  }

  shareOnFacebook(url: string) {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
  }

  handleContactSubmit(e: Event) {
    e.preventDefault();
    
    if (!this.contactForm().name || !this.contactForm().email || !this.contactForm().message) {
      this.toastService.error('Please fill in all fields');
      return;
    }

    this.isSubmitting.set(true);
    this.apiService.submitContact(this.contactForm()).subscribe({
      next: () => {
        this.toastService.success('Message sent successfully!');
        this.contactForm.set({ name: '', email: '', message: '' });
      },
      error: () => {
        this.toastService.error('Failed to send message. Please try again.');
      },
      complete: () => this.isSubmitting.set(false)
    });
  }

  handleNewsletterSubmit(e: Event) {
    e.preventDefault();
    
    if (!this.newsletterEmail()) {
      this.toastService.error('Please enter your email');
      return;
    }

    this.apiService.subscribeNewsletter(this.newsletterEmail()).subscribe({
      next: () => {
        this.toastService.success('Successfully subscribed to newsletter!');
        this.newsletterEmail.set('');
      },
      error: (err) => {
        if (err.status === 400) {
          this.toastService.error('Email already subscribed');
        } else {
          this.toastService.error('Failed to subscribe. Please try again.');
        }
      }
    });
  }

  updateContactForm(field: string, value: string) {
    const form = this.contactForm();
    form[field as keyof typeof form] = value;
    this.contactForm.set({ ...form });
  }
}
