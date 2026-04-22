import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Hero } from '../../interfaces/hero';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-hero-card',
  imports: [RouterModule],
  templateUrl: './hero-card.html',
  styleUrl: './hero-card.css',
})
export class HeroCard {
  @Input() hero: Hero = {
    id:-1,
    name:"",
    power:"",
    quest_completed:false
  }
  @Output() onQuestCompleted: EventEmitter<Hero> = new EventEmitter

  complete_quest() {
    this.onQuestCompleted.emit(this.hero)
  }
}
