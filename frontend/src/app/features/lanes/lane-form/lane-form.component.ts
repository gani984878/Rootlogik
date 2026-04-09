import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { LaneService } from '../../../core/services/lane.service';
import { ToastService } from '../../../core/services/toast.service';
import { ApiError } from '../../../core/models/lane.model';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-lane-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="form-page">
      <div class="page-header">
        <div class="breadcrumb">
          <a routerLink="/lanes">Lanes</a>
          <span class="breadcrumb__sep">›</span>
          <span>{{ isEditMode ? 'Edit Lane' : 'New Lane' }}</span>
        </div>
      </div>

      <div class="card form-card">
        <div class="form-heading-bar">
          <span class="form-heading-bar__icon">{{ isEditMode ? '✏️' : '➕' }}</span>
          <h2 class="form-heading">{{ isEditMode ? 'Edit Lane' : 'Create New Lane' }}</h2>
        </div>

        <div class="form-body">
        <form [formGroup]="form" (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label for="name">Name <span class="required">*</span></label>
            <input
              id="name"
              type="text"
              class="form-control"
              [class.invalid]="isFieldInvalid('name')"
              formControlName="name"
              placeholder="e.g. Chicago — Dallas Express"
              autocomplete="off"
            />
            @if (isFieldInvalid('name')) {
              <span class="error-message">{{ getFieldError('name') }}</span>
            }
            @if (serverFieldErrors['name']) {
              <span class="error-message">{{ serverFieldErrors['name'] }}</span>
            }
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="originCity">Origin City</label>
              <input
                id="originCity"
                type="text"
                class="form-control"
                formControlName="originCity"
                placeholder="e.g. Chicago"
                autocomplete="off"
              />
            </div>

            <div class="form-group">
              <label for="destinationCity">Destination City</label>
              <input
                id="destinationCity"
                type="text"
                class="form-control"
                formControlName="destinationCity"
                placeholder="e.g. Dallas"
                autocomplete="off"
              />
            </div>
          </div>

          <div class="form-actions">
            <a routerLink="/lanes" class="btn btn-ghost">Cancel</a>
            <button type="submit" class="btn btn-primary" [disabled]="form.invalid || isSubmitting">
              {{ isSubmitting ? 'Saving...' : (isEditMode ? 'Save Changes' : 'Create Lane') }}
            </button>
          </div>
        </form>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      padding: 32px;
      max-width: 680px;
      margin: 0 auto;
    }

    .breadcrumb {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      color: var(--color-text-muted);
      margin-bottom: 20px;
    }

    .breadcrumb a {
      color: var(--color-text-muted);
    }

    .breadcrumb a:hover {
      color: var(--color-text);
    }

    .breadcrumb__sep {
      color: var(--color-border);
    }

    .form-card {
      overflow: hidden;
      border-radius: 16px;
      box-shadow: var(--shadow-lg);
    }

    .form-heading-bar {
      background: linear-gradient(135deg, #312e81 0%, #4f46e5 50%, #7c3aed 100%);
      padding: 22px 28px;
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .form-heading-bar__icon {
      font-size: 22px;
      line-height: 1;
    }

    .form-heading {
      font-size: 17px;
      font-weight: 700;
      color: #fff;
      letter-spacing: -0.02em;
    }

    .form-body {
      padding: 28px;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    @media (max-width: 560px) {
      .form-row {
        grid-template-columns: 1fr;
      }
    }

    .form-actions {
      display: flex;
      justify-content: flex-end;
      gap: 10px;
      margin-top: 8px;
      padding-top: 20px;
      border-top: 1px solid var(--color-border);
    }
  `]
})
export class LaneFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private laneService = inject(LaneService);
  private toastService = inject(ToastService);

  isEditMode = false;
  isSubmitting = false;
  laneId: number | null = null;
  serverFieldErrors: Record<string, string> = {};

  form = this.fb.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    originCity: ['', Validators.maxLength(100)],
    destinationCity: ['', Validators.maxLength(100)]
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.laneId = Number(id);
      this.loadLane(this.laneId);
    }
  }

  private loadLane(id: number): void {
    this.laneService.getById(id).subscribe({
      next: (lane) => {
        this.form.patchValue({
          name: lane.name,
          originCity: lane.originCity ?? '',
          destinationCity: lane.destinationCity ?? ''
        });
      },
      error: () => {
        this.toastService.error('Lane not found.');
        this.router.navigate(['/lanes']);
      }
    });
  }

  isFieldInvalid(field: string): boolean {
    const control = this.form.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  getFieldError(field: string): string {
    const control = this.form.get(field);
    if (!control?.errors) return '';
    if (control.errors['required']) return 'This field is required.';
    if (control.errors['maxlength']) return `Must not exceed ${control.errors['maxlength'].requiredLength} characters.`;
    return 'Invalid value.';
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.serverFieldErrors = {};

    const payload = {
      name: this.form.value.name!,
      originCity: this.form.value.originCity || null,
      destinationCity: this.form.value.destinationCity || null
    };

    const request$ = this.isEditMode && this.laneId !== null
      ? this.laneService.update(this.laneId, payload)
      : this.laneService.create(payload);

    request$.subscribe({
      next: (lane) => {
        const msg = this.isEditMode
          ? `Lane "${lane.name}" updated.`
          : `Lane "${lane.name}" created.`;
        this.toastService.success(msg);
        this.router.navigate(['/lanes']);
      },
      error: (err: HttpErrorResponse) => {
        this.isSubmitting = false;
        const apiError = err.error as ApiError;

        if (apiError?.fieldErrors) {
          // Map first error per field for inline display
          Object.entries(apiError.fieldErrors).forEach(([field, msgs]) => {
            this.serverFieldErrors[field] = msgs[0];
          });
        } else {
          this.toastService.error(apiError?.message ?? 'Save failed. Please try again.');
        }
      }
    });
  }
}
