import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { Hero } from '../../interfaces/hero';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-hero-edit',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './hero-edit.html',
  styleUrl: './hero-edit.css',
})
export class HeroEdit implements OnChanges {

  
  @Input() hero: Hero = {
    id:-1,
    name:"",
    power:"",
    quest_completed:false
  }
  
  @Output() saveHero = new EventEmitter<Hero>();
  @Output() cancelEdit = new EventEmitter<void>();

  heroForm = new FormGroup({
    id: new FormControl(-1),
    name: new FormControl('', [Validators.required]),
    power: new FormControl('', [Validators.required]),
    quest_completed: new FormControl(false)
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['hero'] && this.hero) {
      this.heroForm.patchValue({
        id: this.hero.id,
        name: this.hero.name,
        power: this.hero.power,
        quest_completed: this.hero.quest_completed
      });
    }
  }

  save(): void {
    if (this.heroForm.valid) {
      const hero: Hero = this.heroForm.value as Hero;
      this.saveHero.emit(hero);
      console.log('Dati inviati:', hero);
      // Reset to default new hero state
      this.heroForm.reset({ id: -1, name: '', power: '', quest_completed: false });
    } else {
      this.heroForm.markAllAsTouched();
    }
  }

  cancel(): void {
    this.heroForm.reset({ id: -1, name: '', power: '', quest_completed: false });
    this.cancelEdit.emit();
  }
}
