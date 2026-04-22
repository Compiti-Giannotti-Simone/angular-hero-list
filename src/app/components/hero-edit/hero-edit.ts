import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Hero } from '../../interfaces/hero';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HEROES } from '../hero-list/hero-list';

@Component({
  selector: 'app-hero-edit',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './hero-edit.html',
  styleUrl: './hero-edit.css',
})
export class HeroEdit implements OnInit {

  title = 'Add hero';

  heroForm = new FormGroup({
    id: new FormControl(-1),
    name: new FormControl('', [Validators.required]),
    power: new FormControl('', [Validators.required]),
    quest_completed: new FormControl(false)
  });

  constructor(private router: Router) {
    const navigation = this.router.getCurrentNavigation();
    const stateHero = navigation?.extras.state?.['hero'] || history.state?.hero;
    
    if (stateHero && stateHero.id !== -1) {
      this.title = 'Edit hero';
      this.heroForm.patchValue({
        id: stateHero.id,
        name: stateHero.name,
        power: stateHero.power,
        quest_completed: stateHero.quest_completed
      });
    }
  }

  ngOnInit(): void {}

  save(): void {
    if (this.heroForm.valid) {
      const hero: Hero = this.heroForm.value as Hero;
      
      if (hero.id === -1 || hero.id === undefined || hero.id === null) {
        const nextId = HEROES.length > 0 ? Math.max(...HEROES.map(h => h.id)) + 1 : 1;
        const newHero = { ...hero, id: nextId, quest_completed: false };
        HEROES.push(newHero);
      } else {
        const index = HEROES.findIndex(h => h.id === hero.id);
        if (index !== -1) {
          HEROES[index] = hero;
        }
      }

      this.router.navigate(['/']);
    } else {
      this.heroForm.markAllAsTouched();
    }
  }

  cancel(): void {
    this.router.navigate(['/']);
  }
}

