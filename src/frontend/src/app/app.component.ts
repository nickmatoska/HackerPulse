import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoriesListComponent } from './components/stories-list/stories-list.component';

/**
 * Main app component
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, StoriesListComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'HackerPulse';
}
