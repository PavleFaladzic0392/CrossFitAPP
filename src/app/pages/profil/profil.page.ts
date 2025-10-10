import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonLabel, IonItem, IonInput, IonCardTitle, IonCardHeader ,IonCard, IonDatetime, IonButton} from '@ionic/angular/standalone';




@Component({
  selector: 'app-profil',
  templateUrl: './profil.page.html',
  styleUrls: ['./profil.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonLabel,
    IonItem,
    IonInput,
    IonCardTitle,
    IonCardHeader,
    IonCard,
    IonDatetime,
    IonButton
  ],
})
export class ProfilPage implements OnInit {
  constructor() {}

  ngOnInit() {}
}

