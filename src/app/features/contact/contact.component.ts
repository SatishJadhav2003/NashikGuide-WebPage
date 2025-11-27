import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styles: []
})
export class ContactComponent implements OnInit {
  contactForm: FormGroup;
  isSubmitted = false;
  showSuccess = false;

  constructor(
    private fb: FormBuilder,
    private titleService: Title,
    private metaService: Meta
  ) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  ngOnInit(): void {
    this.titleService.setTitle('Contact Us - NashikGuide');
    this.metaService.updateTag({ name: 'description', content: 'Get in touch with the NashikGuide team. We would love to hear from you.' });
  }

  onSubmit() {
    this.isSubmitted = true;

    if (this.contactForm.valid) {
      const { name, email, subject, message } = this.contactForm.value;
      
      // Construct mailto link
      const mailtoLink = `mailto:hello@nashikguide.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
      
      // Open mail client
      window.location.href = mailtoLink;
      
      // Show success message
      this.showSuccess = true;
      this.contactForm.reset();
      this.isSubmitted = false;
      
      // Hide success message after 5 seconds
      setTimeout(() => {
        this.showSuccess = false;
      }, 5000);
    }
  }
}
