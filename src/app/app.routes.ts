import { Routes } from '@angular/router';
import { HeroEdit } from './components/hero-edit/hero-edit';
import { HeroList } from './components/hero-list/hero-list';

export const routes: Routes = [
    {path: 'edit', component: HeroEdit},
    {path: '', component:HeroList}
];
