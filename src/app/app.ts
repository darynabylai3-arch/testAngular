import { Component, signal } from '@angular/core';
//import { RouterOutlet } from '@angular/router';
import {Note} from './models/note.model';
import { CommonModule } from '@angular/common';
import { Header } from './header/header';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-root',
  imports: [CommonModule,Header,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  handleSubscribe(){
    console.log("all is working");
    alert("all is working");
  }
  title = "hello guys hru";
  showAlert(){
    alert("hahaha");
  }
  protected readonly notes = signal<Note[]>([
    {
      id: 1 ,
      title: "First note",
      content: "Hello , it's our first Note",
      createdAt: new Date()
    },
    {
      id: 2 ,
      title: "Second note",
      content: "Angular is awesome!!",
      createdAt: new Date()
    }
  ])
}
