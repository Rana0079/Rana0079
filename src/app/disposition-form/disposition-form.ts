import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-disposition-form',
  standalone: true,
  templateUrl: './disposition-form.html',
  styleUrls: ['./disposition-form.css'],
})
export class DispositionFormComponent {
  constructor(private router: Router) {}
  backToDashboard() { this.router.navigateByUrl('/'); }
}
