// import { Component } from '@angular/core';
// import { ItemsStore } from './store/items.store';

// @Component({
//   selector: 'app-items',
//   template: `
//   <div style="padding:20px">
//     <mat-card>
//       <h3>Items</h3>
//       <mat-progress-spinner *ngIf="(loading$ | async)" diameter="36" mode="indeterminate"></mat-progress-spinner>
//       <mat-list *ngIf="!(loading$ | async)">
//         <mat-list-item *ngFor="let it of (items$ | async)">{{ it.name }} - {{ it.description }}</mat-list-item>
//       </mat-list>
//       <div *ngIf="(error$ | async) as err">Error: {{err}}</div>
//     </mat-card>
//   </div>
//   `
// })
// export class ItemsComponent {
//   items$ = this.itemsStore.items$;
//   loading$ = this.itemsStore.loading$;
//   error$ = this.itemsStore.error$;
//   constructor(private itemsStore: ItemsStore) { this.itemsStore.loadItems(); }
// }


import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-items',
  template: `
    <div class="items-container">
      <mat-toolbar color="primary">
        <span>📦 Items List</span>
      </mat-toolbar>

      <div *ngIf="loading" class="loading">
        <mat-progress-spinner diameter="50" mode="indeterminate"></mat-progress-spinner>
        <p>Loading items...</p>
      </div>

      <div *ngIf="!loading && items.length > 0" class="items-grid">
        <mat-card *ngFor="let item of items" class="item-card">
          <mat-card-title>{{ item.name }}</mat-card-title>
          <mat-card-content>
            <p>{{ item.description }}</p>
          </mat-card-content>
        </mat-card>
      </div>

      <div *ngIf="!loading && items.length === 0" class="empty">
        <mat-icon color="warn" style="font-size: 40px;">info</mat-icon>
        <p>No items found</p>
      </div>
    </div>
  `,
  styles: [`
    .items-container {
      background: #f5f7fb;
      min-height: 100vh;
      padding: 20px;
    }
    .loading {
      text-align: center;
      margin-top: 50px;
    }
    .items-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1rem;
      margin-top: 1rem;
    }
    .item-card {
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }
    .empty {
      text-align: center;
      margin-top: 50px;
      color: #888;
    }
  `]
})
export class ItemsComponent implements OnInit {
  items: any[] = [];
  loading = true;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    console.log('🔹 Fetching items from:', `${environment.apiBase}/api/items`);
    this.http.get<any[]>(`${environment.apiBase}/api/items`).subscribe({
      next: (data) => {
        console.log('✅ API Response:', data);
        this.items = data || [];
        this.loading = false;
      },
      error: (err) => {
        console.error('❌ Error fetching items:', err);
        this.loading = false;
      }
    });
  }
}
