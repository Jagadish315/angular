import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
//import { FormsModule } from '@angular/forms';
import {FormBuilder, ReactiveFormsModule, FormGroup} from '@angular/forms';
import { Card } from './card/card';
@Component({
  selector: 'app-root',
    standalone: true,
  imports: [ReactiveFormsModule, CommonModule, Card],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  // name = signal('');
  // email = signal('');

  // submitForm() {
  //   console.log('Name:', this.name());
  //   console.log('Email:', this.email());
  // }
  userSignal = signal({name: '', email: ''});

  form: any;
  constructor(private fb: FormBuilder) {
    this.form= this.fb.group({
      name: [''],
      email: ['']
    })
    this.form.valueChanges.subscribe((value: any) => {
      this.userSignal.set(value);
    });
   }
     submitForm() {
      console.log(`Name: ${this.userSignal().name}, Email: ${this.userSignal().email}`);
  }
}
