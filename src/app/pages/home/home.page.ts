import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonMenuButton,
  IonButtons,
  IonAvatar,
  IonItem,
  IonList,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonIcon,
  IonButton,
  IonLabel
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonMenuButton,
    IonButtons,
    IonAvatar,
    IonItem,
    IonList,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonIcon,
    IonButton,
    IonLabel
  ]
})
export class HomePage implements OnInit {
  selectedDate: Date = new Date();

 days = Array.from({ length: 7 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() + i);
  return {
    label: date.toLocaleDateString('sr-Latn-RS', { weekday: 'short' }), 
    date: date.toISOString().split('T')[0], 
    displayDate: date.toLocaleDateString('sr-Latn-RS', {
      day: 'numeric',
      month: 'numeric'
    }), 
    selected: i === 0
  };
});

  sessions = [
    {
      title: 'CrossFit WOD',
      time: '10:00 - 11:00',
      startDateTime: this.getDateTimeForSession(10, 0),
      taken: 5,
      capacity: 10
    },
    {
      title: 'CrossFit WOD',
      time: '12:00 - 13:00',
      startDateTime: this.getDateTimeForSession(12, 0),
      taken: 8,
      capacity: 10
    }
  ];

  constructor() {}

  ngOnInit() {}

  getDateTimeForSession(hour: number, minute: number): Date {
    const date = new Date(this.selectedDate);
    date.setHours(hour, minute, 0, 0);
    return date;
  }

  onReserve(session: any) {
    if (session.taken < session.capacity) {
      session.taken++;
      alert(`Uspešno ste rezervisali termin: ${session.title}`);
    } else {
      alert('Termin je popunjen.');
    }
  }

  onCancel(session: any) {
    const now = new Date();
    const trainingStart = new Date(session.startDateTime);

    const timeDiffMs = trainingStart.getTime() - now.getTime();
    const oneHourMs = 60 * 60 * 1000;

    if (timeDiffMs >= oneHourMs) {
      if (session.taken > 0) {
        session.taken--;
        alert('Uspešno ste otkazali rezervaciju.');
      } else {
        alert('Nemate rezervaciju za ovaj termin.');
      }
    } else {
      alert('Otkazivanje je moguće najkasnije 1 sat pre početka treninga.');
    }
  }

  selectDay(selectedDay: any) {
    this.days.forEach(day => (day.selected = false));
    selectedDay.selected = true;

    this.selectedDate = new Date(selectedDay.date);

    this.sessions.forEach(session => {
     
      const timeRange = session.time.split(' - ')[0];
      const [hour, minute] = timeRange.split(':').map((x: string) => parseInt(x));
      session.startDateTime = this.getDateTimeForSession(hour, minute);
    });

    console.log('Odabrani dan:', selectedDay);
  }
}
