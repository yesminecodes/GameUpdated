import { Routes } from '@angular/router';
import { Games } from './games/games';
import { AddGame } from './add-game/add-game';
import { UpdateGame } from './update-game/update-game';

export const routes: Routes = [
    {path: "games", component : Games},
    {path: "add-game", component : AddGame},
    {path: "", redirectTo: "games", pathMatch: "full"},
    {path: "updateGame/:id",  component: UpdateGame}
];
