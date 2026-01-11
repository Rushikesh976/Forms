import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-reactive-form',
  imports: [ReactiveFormsModule ],
  templateUrl: './reactive-form.html',
  styleUrl: './reactive-form.scss',
})
export class ReactiveForm {
  userForm = new FormGroup({
    firstName: new FormControl,
    lastName: new FormControl,
    email: new FormControl,
  });
   onSubmit() {
    console.log(this.userForm.value);
  }
}
