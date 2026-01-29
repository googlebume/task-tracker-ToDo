import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ionic-login',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  templateUrl: './ionic-login.component.html',
  styleUrls: ['./ionic-login.component.scss']
})
export class IonicLoginComponent {
  email = '';
  password = '';
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onLogin() {
    if (!this.email) {
      this.errorMessage = 'Please enter email';
      return;
    }

    this.authService.login(this.email, this.password).subscribe({
      next: () => {
        this.router.navigate(['/ionic/tasks']);
      },
      error: (error) => {
        this.errorMessage = 'Login failed';
        console.error(error);
      }
    });
  }
}
