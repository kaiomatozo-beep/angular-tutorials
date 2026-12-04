import { Component, computed, linkedSignal, signal } from '@angular/core';

type UserStatus = 'online' | 'away' | 'offline';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly userStatus = signal<UserStatus>('offline');
  readonly notificationsEnabled = linkedSignal(() => this.userStatus() === 'online');

  readonly statusMessage = computed(() => {
    switch (this.userStatus()) {
      case 'online': return 'Available for meetings and messages';
      case 'away': return 'Temporarily away, will respond soon';
      case 'offline': return 'Not available, check back later';
    }
  });

  readonly isWithinWorkingHours = computed(() => {
    const now = new Date();
    const hour = now.getHours();
    const isWeekday = now.getDay() > 0 && now.getDay() < 6;
    return this.userStatus() !== 'offline' && isWeekday && hour >= 9 && hour < 17;
  });

  setStatus(status: UserStatus) { this.userStatus.set(status); }
  toggleStatus() { this.userStatus.update((status) => status === 'online' ? 'offline' : 'online'); }
  toggleNotifications() { this.notificationsEnabled.set(!this.notificationsEnabled()); }
}
