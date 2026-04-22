import { Component, OnInit } from '@angular/core';
import { Hero } from '../../interfaces/hero';
import { HeroCard } from '../hero-card/hero-card';
import { CommonModule } from '@angular/common';

export const HEROES: Hero[] = [
  {
    id: 0,
    name: "Mario",
    power: "Java",
    quest_completed: false
  },
  {
    id: 1,
    name: "Luigi",
    power: "C++",
    quest_completed: false
  }
];

@Component({
  selector: 'app-hero-list',
  imports: [HeroCard, CommonModule],
  templateUrl: './hero-list.html',
  styleUrl: './hero-list.css',
})
export class HeroList implements OnInit {
  heroes: Hero[] = HEROES;
  totalCompleted: number = 0;

  constructor() {}

  ngOnInit(): void {
    this.updateStats();
  }

  markAsDone(hero: Hero) {
    hero.quest_completed = true;
    this.updateStats();
  }

  updateStats() {
    this.totalCompleted = this.heroes.filter(h => h.quest_completed).length;
  }
}

