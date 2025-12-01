import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home} from './Home/home';
import { Navbar } from './Home/navbar/navbar';
import { Footer } from './Home/footer/footer';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet ,Navbar , Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('day1');
}
