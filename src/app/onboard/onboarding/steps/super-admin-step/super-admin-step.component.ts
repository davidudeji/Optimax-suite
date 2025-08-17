import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-super-admin-step',
  templateUrl: './super-admin-step.component.html',
  styleUrl: './super-admin-step.component.scss'
})
export class SuperAdminStepComponent {
  @Output() completed = new EventEmitter<void>();
  @Output() back = new EventEmitter<void>();
  authForm!: FormGroup;
  errorMessage = '';
  isLoading = false;
  showPassword = false;

  passwordValidation = {
    minLength: false,
    hasUpperCase: false,
    hasLowerCase: false,
    hasNumbers: false,
    hasSpecialChar: false
  };


  constructor(private fb: FormBuilder){
     this.authForm = this.fb.group({
      email: [null, [Validators.email, Validators.required]],
          username: ['', [
            Validators.required,
            Validators.pattern('^[a-z0-9-]+$'),
            Validators.minLength(3)
          ]],
          password: [null, Validators.required]
        });

      this.authForm.get('password')?.valueChanges.subscribe(password => {
      this.updatePasswordValidation(password || '');
    });
  }

   private updatePasswordValidation(password: string) {
    this.passwordValidation.minLength = password.length >= 8;
    this.passwordValidation.hasUpperCase = /[A-Z]/.test(password);
    this.passwordValidation.hasLowerCase = /[a-z]/.test(password);
    this.passwordValidation.hasNumbers = /[0-9]/.test(password);
    this.passwordValidation.hasSpecialChar = /[^A-Za-z0-9]/.test(password);
  }

  submit(){

  }

  togglePasswordVisibility(){
    this.showPassword = !this.showPassword
  }

   goBack(){
    this.back.emit();
  }
}
