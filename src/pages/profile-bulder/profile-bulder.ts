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
    name: '',
    designation: '',
    bio: '',
    profileImage: '',
  };

  name = '';
  bio = '';
  profileImage = '';
  designation = '';

  constructor() {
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
