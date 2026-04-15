import { Component, Input } from '@angular/core';
import { Hero } from '../../interfaces/hero';
import { HeroCard } from '../hero-card/hero-card';
import { CommonModule } from '@angular/common';
import { HeroEdit } from "../hero-edit/hero-edit";
@Component({
  selector: 'app-hero-list',
  imports: [HeroCard, CommonModule, HeroEdit],
  templateUrl: './hero-list.html',
  styleUrl: './hero-list.css',
})
export class HeroList {
  @Input() heroes: Hero[] = [
    {
      id:0,
      name:"Mario",
      power:"Java",
      quest_completed:false
    },
    {
      id:1,
      name:"Luigi",
      power:"C++",
      quest_completed:false
    }
  ]

  totalCompleted: number = 0
  selectedHero: Hero = { id: -1, name: '', power: '', quest_completed: false };

  markAsDone(hero: Hero) {
    hero.quest_completed = true
    this.totalCompleted++
  }

  selectHero(hero: Hero) {
    this.selectedHero = { ...hero };
  }

  onSaveHero(savedHero: Hero) {
    if (savedHero.id === -1) {
      // Add a new hero
      const nextId = this.heroes.length > 0 ? Math.max(...this.heroes.map(h => h.id)) + 1 : 1;
      const newHero = { ...savedHero, id: nextId };
      this.heroes.push(newHero);
    } else {
      // Update existing hero
      const index = this.heroes.findIndex(h => h.id === savedHero.id);
      if (index !== -1) {
        this.heroes[index] = savedHero;
      }
    }
    // Deselect
    this.selectedHero = { id: -1, name: '', power: '', quest_completed: false };
  }

  onCancelEdit() {
    this.selectedHero = { id: -1, name: '', power: '', quest_completed: false };
  }
}
