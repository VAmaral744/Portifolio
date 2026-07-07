import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PORTFOLIO_DATA } from '../../portfolio-config';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  portfolioData = PORTFOLIO_DATA;

  contactForm = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  isSubmitting = false;
  submitSuccess = false;
  submitError = false;

  onSubmit() {
    if (!this.contactForm.name || !this.contactForm.email || !this.contactForm.message) {
      this.submitError = true;
      setTimeout(() => this.submitError = false, 4000);
      return;
    }

    this.isSubmitting = true;
    
    // Simulate API request send
    setTimeout(() => {
      this.isSubmitting = false;
      this.submitSuccess = true;
      
      // Reset Form
      this.contactForm = {
        name: '',
        email: '',
        subject: '',
        message: ''
      };

      setTimeout(() => this.submitSuccess = false, 5000);
    }, 1500);
  }
}
