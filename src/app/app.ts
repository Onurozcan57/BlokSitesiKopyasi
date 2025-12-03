import { Component, signal } from '@angular/core';
import { Navbar } from './navbar/navbar';
import { Section } from './section/section';
import { Section2 } from './section2/section2';
import { RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-root',
  imports:[RouterOutlet,Navbar,Section,Section2],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Blok_Sitesi');
  
}
