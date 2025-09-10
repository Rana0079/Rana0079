// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-excursion-form',
//   standalone: true,
//   templateUrl: './excursion-form.html'
// })
// export class ExcursionFormComponent {}
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

type Category = 'receiving' | 'warehouse' | 'outbound' | null;

@Component({
  standalone: true,
  selector: 'app-excursion-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './excursion-form.html',
  styleUrls: ['./excursion-form.css'],
})
export class ExcursionFormComponent {
  constructor(private router: Router) {}

  selectedCategory: Category = null;
  selectedSubtype: string | null = null;

  receivingOptions = ['Courier', 'Vendor', 'Employee - Receiving(Not Stored withhin 2 Houurs)', 'Employee - Receiving(Not Stored withhin 4 Houurs)',
    'Employee - Receiving(Wrong Location)','Return'];
  warehouseOptions = ['Employee Handling(Left Out)', 'Equipment'];
  outboundOptions = ['Employee - Shipping(Packed/Shipped incorrectly)','Courier','Weather'];

  chooseCategory(cat: Exclude<Category, null>) {
    this.selectedCategory = cat;
    this.selectedSubtype = null;
  }

  backToDashboard() {
    this.router.navigateByUrl('/');
  }

  continue() {
    if (!this.selectedCategory || !this.selectedSubtype) return;
    this.router.navigate(
      ['/excursion', this.selectedCategory],
      { queryParams: { type: this.selectedSubtype } }
    );
  }

  get optionsForSelected(): string[] {
    switch (this.selectedCategory) {
      case 'receiving': return this.receivingOptions;
      case 'warehouse': return this.warehouseOptions;
      case 'outbound': return this.outboundOptions;
      default: return [];
    }
  }
}
