import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ConfigurationService {

  constructor() {
  }

  public footerConfig() {
    return {
      author: 'Alex Damian',
      group: 'JavaRemoteRo78',
      projectTitle: 'Car Dealership'
    }
  }

}
