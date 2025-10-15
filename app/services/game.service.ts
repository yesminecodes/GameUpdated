import { Injectable } from '@angular/core';
import { Game } from '../model/game.model';
import { Type } from '../model/type.model';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  games: Game[]; //un tableau de Game
  type!: Type[]; 

   
  constructor() {
    this.type = [ {idType : 1, nomType : "RPG"}, 
                        {idType : 2, nomType : "MOBA"},
                        {idType : 3, nomType : "Survival Horror"} ]; 
    this.games = [
      { idGame: 1, nomGame: "League Of Legends", prixGame: 0, dateCreation: new Date("2009-10-27"),type : {idType : 2, nomType : "MOBA"}},
      { idGame: 2, nomGame: "Elden Ring", prixGame: 59.99, dateCreation: new Date("2022-02-25"), type : {idType : 1, nomType : "RPG"} },
      { idGame: 3, nomGame: "Resident Evil 7: Biohazard", prixGame: 19.99, dateCreation: new Date("2017-01-24"), type : {idType : 3, nomType : "Survival Horror"} }
    ];
  }

  listeGames(): Game[] {
    return this.games;
  }

  ajouterGame(game: Game) {
    this.games.push(game);
  }

  supprimerGame(game: Game) {
    const index = this.games.indexOf(game, 0);
    if (index > -1) {
      this.games.splice(index, 1);
    }
  }
  game!: Game;
  consulterGame(id: number): Game {
    this.game = this.games.find(g => g.idGame == id)!;
    return this.game;
  }
  updateGame(game: Game) {
    const index = this.games.indexOf(game, 0);
    if (index > -1) {
      this.games.splice(index, 1); //supprimer l'ancien éléments 
      this.games.splice(index, 0, game); // insérer le nouvel élément 
    }
  }
  listeTypes(): Type[] {
    return this.type;
  }
  consulterType(id:number): Type{     
    return this.type.find(type=> type.idType  == id)!; 
  } 

} 
