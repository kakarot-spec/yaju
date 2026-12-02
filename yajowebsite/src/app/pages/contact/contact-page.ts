import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact-page',
  imports: [FormsModule],
  templateUrl: './contact-page.html',
  styleUrl: './contact-page.css',
})
export class ContactPage {
  protected readonly year = new Date().getFullYear();
  protected message = { name: '', email: '', subject: '', body: '' };
  protected isSubmitting = false;

  protected sendMessage(): void {
    // Prevent multiple clicks
    if (this.isSubmitting) return;

    this.isSubmitting = true;

    try {
      const body = `From: ${this.message.name} <${this.message.email}>%0D%0A%0D%0A${encodeURIComponent(this.message.body)}`;
      const subject = encodeURIComponent(this.message.subject);

      const mailto = `mailto:yajuflutistacharya@gmail.com?subject=${subject}&body=${body}`;

      // Open email client
      window.location.href = mailto;

      // Reset form after a short delay (gives time for mailto to trigger)
      setTimeout(() => {
        this.resetForm();
        this.isSubmitting = false;
      }, 1000);
    } catch (error) {
      console.error('Failed to open email:', error);
      this.isSubmitting = false;
      alert(
        'Could not open email client. Please email us directly at yajuflutistacharya@gmail.com',
      );
    }
  }

  private resetForm(): void {
    this.message = { name: '', email: '', subject: '', body: '' };
  }
}
