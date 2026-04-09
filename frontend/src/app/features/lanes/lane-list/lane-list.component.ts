import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LaneService } from '../../../core/services/lane.service';
import { ToastService } from '../../../core/services/toast.service';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { Lane } from '../../../core/models/lane.model';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-lane-list',
  standalone: true,
  imports: [CommonModule, RouterModule, ConfirmDialogComponent],
  template: `
    <!-- Hero banner -->
    <div class="hero">
      <div class="hero__bg">
        <div class="hero__blob hero__blob--1"></div>
        <div class="hero__blob hero__blob--2"></div>
        <div class="hero__blob hero__blob--3"></div>
        <div class="hero__grid"></div>
      </div>
      <div class="hero__content">
        <div class="hero__icon">🛣️</div>
        <div class="hero__text">
          <h1 class="hero__title">Lane Management</h1>
          <p class="hero__subtitle">Define and manage origin-to-destination shipping routes</p>
        </div>
        <a routerLink="/lanes/new" class="btn btn-primary hero__cta">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          New Lane
        </a>
      </div>

      <!-- Stat strip -->
      <div class="stats">
        <div class="stat">
          <span class="stat__value">{{ lanes.length }}</span>
          <span class="stat__label">Total Lanes</span>
        </div>
        <div class="stat-divider"></div>
        <div class="stat">
          <span class="stat__value">{{ uniqueCities }}</span>
          <span class="stat__label">Unique Cities</span>
        </div>
        <div class="stat-divider"></div>
        <div class="stat">
          <span class="stat__value">{{ activePairs }}</span>
          <span class="stat__label">Active Pairs</span>
        </div>
      </div>
    </div>

    <!-- Table / empty state -->
    <div class="list-section">
      @if (lanes.length === 0 && !isLoading) {
        <div class="empty-state">
          <div class="empty-state__illustration">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
              <circle cx="32" cy="32" r="32" fill="#ede9fe"/>
              <path d="M18 40 Q32 20 46 40" stroke="#4f46e5" stroke-width="2.5" stroke-linecap="round" fill="none"/>
              <circle cx="18" cy="40" r="4" fill="#4f46e5"/>
              <circle cx="46" cy="40" r="4" fill="#7c3aed"/>
              <circle cx="32" cy="28" r="3" fill="#a78bfa" stroke="white" stroke-width="1.5"/>
            </svg>
          </div>
          <h3 class="empty-state__title">No lanes yet</h3>
          <p class="empty-state__body">Create your first lane to start mapping routes between cities.</p>
          <a routerLink="/lanes/new" class="btn btn-primary">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Create Your First Lane
          </a>
        </div>
      }

      @if (lanes.length > 0) {
        <div class="table-card">
          <div class="table-header">
            <div class="table-header__left">
              <span class="table-header__count">{{ lanes.length }} lane{{ lanes.length !== 1 ? 's' : '' }}</span>
            </div>
          </div>
          <div class="table-scroll">
            <table class="table">
              <thead>
                <tr>
                  <th class="col-id">#</th>
                  <th>Name</th>
                  <th>Origin</th>
                  <th>
                    <span class="route-arrow">→</span>
                    Destination
                  </th>
                  <th class="col-actions">Actions</th>
                </tr>
              </thead>
              <tbody>
                @for (lane of lanes; track lane.id) {
                  <tr class="table-row">
                    <td class="col-id">
                      <span class="id-badge">{{ lane.id }}</span>
                    </td>
                    <td>
                      <span class="lane-name">{{ lane.name }}</span>
                    </td>
                    <td>
                      @if (lane.originCity) {
                        <span class="city-chip city-chip--origin">
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                            <circle cx="12" cy="12" r="5"/>
                          </svg>
                          {{ lane.originCity }}
                        </span>
                      } @else {
                        <span class="text-muted">—</span>
                      }
                    </td>
                    <td>
                      @if (lane.destinationCity) {
                        <span class="city-chip city-chip--dest">
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                            <polygon points="12,2 22,22 12,17 2,22"/>
                          </svg>
                          {{ lane.destinationCity }}
                        </span>
                      } @else {
                        <span class="text-muted">—</span>
                      }
                    </td>
                    <td class="col-actions">
                      <div class="action-group">
                        <a [routerLink]="['/lanes', lane.id, 'edit']" class="btn-icon" title="Edit lane">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                          </svg>
                        </a>
                        <button class="btn-icon danger" (click)="confirmDelete(lane)" title="Delete lane">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="3 6 5 6 21 6"/>
                            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                            <path d="M10 11v6M14 11v6"/>
                            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      }
    </div>

    <app-confirm-dialog
      [isOpen]="showDeleteDialog"
      title="Delete Lane"
      [message]="'Delete lane &quot;' + (pendingDelete?.name ?? '') + '&quot;? This cannot be undone.'"
      confirmLabel="Delete"
      (confirmed)="onDeleteConfirmed()"
      (cancelled)="onDeleteCancelled()"
    />
  `,
  styles: [`
    /* ── Hero ─────────────────────────────────────────── */
    .hero {
      position: relative;
      background: linear-gradient(135deg, #312e81 0%, #4f46e5 40%, #7c3aed 100%);
      overflow: hidden;
      padding: 0 32px;
    }

    .hero__bg {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }

    .hero__blob {
      position: absolute;
      border-radius: 50%;
      filter: blur(60px);
      opacity: 0.35;
    }

    .hero__blob--1 {
      width: 400px; height: 400px;
      background: #818cf8;
      top: -100px; left: -80px;
    }

    .hero__blob--2 {
      width: 320px; height: 320px;
      background: #a78bfa;
      top: -60px; right: 10%;
    }

    .hero__blob--3 {
      width: 250px; height: 250px;
      background: #38bdf8;
      bottom: -60px; right: -40px;
      opacity: 0.2;
    }

    .hero__grid {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px);
      background-size: 40px 40px;
    }

    .hero__content {
      position: relative;
      z-index: 1;
      display: flex;
      align-items: center;
      gap: 20px;
      padding: 40px 0 24px;
      max-width: 960px;
      margin: 0 auto;
    }

    .hero__icon {
      font-size: 40px;
      line-height: 1;
      filter: drop-shadow(0 4px 12px rgba(0,0,0,0.3));
      flex-shrink: 0;
    }

    .hero__text {
      flex: 1;
    }

    .hero__title {
      font-size: 26px;
      font-weight: 800;
      color: #fff;
      letter-spacing: -0.03em;
      line-height: 1.15;
    }

    .hero__subtitle {
      font-size: 14px;
      color: rgba(255,255,255,0.72);
      margin-top: 4px;
      font-weight: 400;
    }

    .hero__cta {
      flex-shrink: 0;
      background: rgba(255,255,255,0.15) !important;
      backdrop-filter: blur(8px);
      border: 1px solid rgba(255,255,255,0.25);
      color: #fff !important;
      box-shadow: none !important;
    }

    .hero__cta:hover {
      background: rgba(255,255,255,0.25) !important;
      text-decoration: none;
    }

    /* ── Stats strip ──────────────────────────────────── */
    .stats {
      position: relative;
      z-index: 1;
      display: flex;
      align-items: center;
      gap: 0;
      max-width: 960px;
      margin: 0 auto;
      padding: 16px 0 28px;
    }

    .stat {
      display: flex;
      flex-direction: column;
      gap: 1px;
      padding: 0 24px 0 0;
    }

    .stat__value {
      font-size: 22px;
      font-weight: 800;
      color: #fff;
      letter-spacing: -0.03em;
      line-height: 1;
    }

    .stat__label {
      font-size: 11px;
      color: rgba(255,255,255,0.6);
      text-transform: uppercase;
      letter-spacing: 0.08em;
      font-weight: 500;
    }

    .stat-divider {
      width: 1px;
      height: 32px;
      background: rgba(255,255,255,0.2);
      margin: 0 24px 0 0;
      flex-shrink: 0;
    }

    /* ── List section ─────────────────────────────────── */
    .list-section {
      max-width: 960px;
      margin: 0 auto;
      padding: 28px 32px 48px;
    }

    /* ── Empty state ──────────────────────────────────── */
    .empty-state {
      text-align: center;
      padding: 64px 24px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
      background: #fff;
      border-radius: 16px;
      border: 1px solid var(--color-border);
      box-shadow: var(--shadow-md);
    }

    .empty-state__illustration {
      margin-bottom: 4px;
    }

    .empty-state__title {
      font-size: 18px;
      font-weight: 700;
      color: var(--color-text);
      letter-spacing: -0.02em;
    }

    .empty-state__body {
      color: var(--color-text-muted);
      font-size: 14px;
      max-width: 320px;
      line-height: 1.6;
    }

    /* ── Table card ───────────────────────────────────── */
    .table-card {
      background: #fff;
      border: 1px solid var(--color-border);
      border-radius: 16px;
      box-shadow: var(--shadow-md);
      overflow: hidden;
    }

    .table-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 20px;
      border-bottom: 1px solid var(--color-border);
      background: #fafafa;
    }

    .table-header__count {
      font-size: 13px;
      font-weight: 600;
      color: var(--color-text-muted);
    }

    .table-scroll {
      overflow-x: auto;
    }

    .table {
      width: 100%;
      border-collapse: collapse;
    }

    .table thead tr {
      background: #fafafa;
    }

    .table th {
      text-align: left;
      padding: 11px 18px;
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.07em;
      color: var(--color-text-muted);
      border-bottom: 1px solid var(--color-border);
      white-space: nowrap;
    }

    .table td {
      padding: 14px 18px;
      border-bottom: 1px solid #f1f5f9;
      vertical-align: middle;
    }

    .table tbody .table-row:last-child td {
      border-bottom: none;
    }

    .table tbody .table-row {
      transition: background-color 0.1s;
    }

    .table tbody .table-row:hover {
      background-color: #f8f9ff;
    }

    /* ── Table cell contents ──────────────────────────── */
    .col-id {
      width: 56px;
    }

    .id-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 26px;
      height: 26px;
      background: #f1f5f9;
      color: var(--color-text-muted);
      border-radius: 7px;
      font-size: 11px;
      font-weight: 700;
    }

    .lane-name {
      font-weight: 600;
      color: var(--color-text);
      font-size: 14px;
    }

    .city-chip {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 3px 10px 3px 8px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 500;
    }

    .city-chip--origin {
      background: #ede9fe;
      color: #5b21b6;
    }

    .city-chip--dest {
      background: #dbeafe;
      color: #1d4ed8;
    }

    .route-arrow {
      margin-right: 4px;
      opacity: 0.5;
    }

    .text-muted {
      color: #cbd5e1;
      font-size: 16px;
    }

    .col-actions {
      width: 90px;
      text-align: right;
    }

    .action-group {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 2px;
    }
  `]
})
export class LaneListComponent implements OnInit {
  private laneService = inject(LaneService);
  private toastService = inject(ToastService);

  lanes: Lane[] = [];
  isLoading = false;
  showDeleteDialog = false;
  pendingDelete: Lane | null = null;

  get uniqueCities(): number {
    const cities = new Set<string>();
    this.lanes.forEach(l => {
      if (l.originCity) cities.add(l.originCity);
      if (l.destinationCity) cities.add(l.destinationCity);
    });
    return cities.size;
  }

  get activePairs(): number {
    return this.lanes.filter(l => l.originCity && l.destinationCity).length;
  }

  ngOnInit(): void {
    this.loadLanes();
  }

  private loadLanes(): void {
    this.isLoading = true;
    this.laneService.getAll().subscribe({
      next: (data) => {
        this.lanes = data;
        this.isLoading = false;
      },
      error: () => {
        this.toastService.error('Failed to load lanes.');
        this.isLoading = false;
      }
    });
  }

  confirmDelete(lane: Lane): void {
    this.pendingDelete = lane;
    this.showDeleteDialog = true;
  }

  onDeleteConfirmed(): void {
    if (!this.pendingDelete) return;
    const { id, name } = this.pendingDelete;
    this.showDeleteDialog = false;

    this.laneService.delete(id).subscribe({
      next: () => {
        this.lanes = this.lanes.filter(l => l.id !== id);
        this.toastService.success(`Lane "${name}" deleted.`);
        this.pendingDelete = null;
      },
      error: (err: HttpErrorResponse) => {
        this.toastService.error(err.error?.message ?? 'Failed to delete lane.');
        this.pendingDelete = null;
      }
    });
  }

  onDeleteCancelled(): void {
    this.showDeleteDialog = false;
    this.pendingDelete = null;
  }
}
