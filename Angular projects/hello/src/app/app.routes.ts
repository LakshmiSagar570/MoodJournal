import { Routes } from '@angular/router';
import { Test } from './test/test';
import { DiceComponent } from './dice/dice';
import { CoinComponent } from './coin/coin';
import { CardComponent } from './card/card';
import { Uno } from './uno/uno';
import { Number } from './number/number';
import { Yn } from './yn/yn';
import { Color } from './color/color';
import { Rock } from './rock/rock';
import { Random } from './random/random';
import { Magic } from './magic/magic';
import { Password } from './password/password';
import { Emoji } from './emoji/emoji';
import { Team } from './team/team';
import { JokeTeller } from './joke/joke';
import { SpinWheel } from './spin-wheel/spin-wheel';

export const routes: Routes = [
  { path: '', component: Test },
  { path: 'coin', component: CoinComponent },
  { path: 'dice', component: DiceComponent },
  { path: 'card', component: CardComponent },
  { path: 'uno', component: Uno },
  { path: 'number', component: Number },
  { path: 'yn', component: Yn },
  { path: 'color', component: Color },
  { path: 'rock', component: Rock },
  { path: 'random', component: Random },
  { path: 'magic', component: Magic },
  { path: 'password', component: Password },
  { path: 'emoji', component: Emoji },
  { path: 'team', component: Team},
  { path: 'joke', component: JokeTeller }
];