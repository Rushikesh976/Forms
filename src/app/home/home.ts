import { Component } from '@angular/core';
import { TemplateForm } from "../Components/template-form/template-form";
import { ReactiveForm } from "../Components/reactive-form/reactive-form";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

}
