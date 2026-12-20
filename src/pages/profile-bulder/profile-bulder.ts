import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile-bulder',
  imports: [FormsModule],
  templateUrl: './profile-bulder.html',
  styleUrl: './profile-bulder.css',
})
export class ProfileBulder {
  firstProfile = {
    name: 'Oleg',
    designation: 'Frontend developer GURU',
    bio: 'I am a software developer.',
    profileImage:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSG_5khnqJFRwrrfh7DVrh1V3m2-Ix1LLrk8zSzlQVdK2R6TxYot7Neg9E&s=10',
  };

  name = '';
  bio = '';
  profileImage = '';
  designation = '';

  ngOnInit() {
    this.addedDefaultProfile();
  }
  addedDefaultProfile() {
    this.name = this.firstProfile.name;
    this.bio = this.firstProfile.bio;
    this.profileImage = this.firstProfile.profileImage;
    this.designation = this.firstProfile.designation;
  }
  resetProfile() {
    this.addedDefaultProfile();
  }
}
