import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { socialLinks } from '../../../data/portfolio-data';

@Component({
  selector: 'app-social-links',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './social-links.component.html',
  styleUrls: ['./social-links.component.scss']
})
export class SocialLinksComponent {
  socialLinks = socialLinks;
}
