import { NgIf } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import emailjs, { EmailJSResponseStatus } from 'emailjs-com';
import { ContactmapComponent } from '../contactmap/contactmap.component';

interface ContactForm {
  firstName: string;
  lastName: string;
  email: string;
  number: string; // Added for company size
  message: string;
  service: string[]; // Change to accept an array of services
  company: string;
  industry: string;
  phone: string;
  [key: string]: unknown;
}

@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.css'],
  imports: [FormsModule, NgIf, ContactmapComponent],
  standalone: true,
})
export class ContactUsComponent implements OnInit {
  firstName: string = '';
  lastName: string = '';
  email: string = '';
  number: string = '';
  selectedServices: string[] = []; // Array to hold selected services
  message: string = '';
  phone: string = '';
  company: string = '';
  industry: string = '';
  isLoading: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  ngOnInit(): void {
    emailjs.init('Re2BpbVdhrQmZchl4');
  }

  clearState(): void {
    this.firstName = '';
    this.lastName = '';
    this.email = '';
    this.number = '';
    this.message = '';
    this.selectedServices = []; // Clear selected services
    this.company = '';
    this.phone = '';
    this.industry = '';
  }

  validateForm(): boolean {
    if (
      !this.firstName ||
      !this.lastName ||
      !this.email ||
      !this.number ||
      !this.message ||
      this.selectedServices.length === 0 || // Check if at least one service is selected
      !this.company ||
      !this.industry ||
      !this.phone
    ) {
      this.errorMessage = 'Please fill in all fields.';
      return false;
    }
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.email)) {
      this.errorMessage = 'Please enter a valid email address.';
      return false;
    }
    return true;
  }

  handleSubmit(): void {
    this.errorMessage = '';
    this.successMessage = '';
    if (!this.validateForm()) {
      return;
    }

    this.isLoading = true;

    const templateParams: ContactForm = {
      firstName: this.firstName,
      lastName: this.lastName,
      email: this.email,
      number: this.number, // Include company size
      message: this.message,
      service: this.selectedServices, // Include selected services
      company: this.company,
      industry: this.industry,
      phone: this.phone,
    };

    emailjs
      .send('service_5ie1h8n', 'template_8cyu3zm', templateParams)
      .then(
        (result: EmailJSResponseStatus) => {
          console.log(result.text);
          this.successMessage = 'Message sent successfully!';
          this.clearState();
        },
        (error: any) => {
          console.log(error.text);
          this.errorMessage = 'Failed to send message. Please try again.';
        }
      )
      .finally(() => {
        this.isLoading = false;
      });
  }
}
