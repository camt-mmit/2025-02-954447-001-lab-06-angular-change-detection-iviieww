import { Routes } from '@angular/router';
import { TrialOne } from './trial-one/trial-one';
import { TrialTwo } from './trial-two/trial-two';
import { TrialThree } from './trial-three/trial-three';
import { DynamicSection } from './dynamic-section/dynamic-section';

export const routes: Routes = [
  { path: 'trial-one', component: TrialOne },
  { path: 'trial-two', component: TrialTwo },
  { path: 'trial-three', component: TrialThree },
  { path: 'dynamic-section', component: DynamicSection },
];
