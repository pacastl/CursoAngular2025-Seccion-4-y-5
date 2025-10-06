import { Component, computed, inject, signal } from '@angular/core';
import { CharacterListComponent } from "../../../components/dragonball/character-list/character-list.component";
import type { Character } from '../../../interfaces/character.interface';
import { CharacterAddComponent } from "../../../character-add/character-add.component";
import { DragonballService } from '../../../services/dragonball.service';

@Component({
  selector: 'dragonball-super-page',
  templateUrl: './dragonball-super-page.component.html',
  imports: [CharacterListComponent, CharacterAddComponent],
})
export class DragonballSuperPageComponent {

  public dragonballService = inject (DragonballService);
}
