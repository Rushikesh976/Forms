import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-template-form',
  imports: [FormsModule],
  templateUrl: './template-form.html',
  styleUrl: './template-form.scss',
})
export class TemplateForm {
  studentObj: any ={
    firstName: '',
    lastName: '',
    userName: '',
    city: '',
    isCheck: false
  }


  onSubmit(form: any) {
    console.log('Form Value:', form.value);
    console.log('Student Object:', this.studentObj);
  }
}
