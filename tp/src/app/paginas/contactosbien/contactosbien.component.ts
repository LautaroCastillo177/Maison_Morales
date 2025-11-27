
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
selector: 'app-contactosbien',
imports:[ReactiveFormsModule,CommonModule],
templateUrl: './contactosbien.component.html',
styleUrls: ['./contactosbien.component.css']
})
export class ContactosbienComponent {
formularioContacto: FormGroup;
formularioEnviado: boolean = false;

constructor(private fb: FormBuilder) {
this.formularioContacto = this.fb.group({
nombre: ['', Validators.required],
email: ['', [Validators.required, Validators.email]],
mensaje: ['', Validators.required]
});
}

enviar() {
if (this.formularioContacto.valid) {
console.log('Formulario enviado:', this.formularioContacto.value);

this.formularioEnviado = true;
this.formularioContacto.reset();
}
}
}