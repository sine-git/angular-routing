import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class SkillService {

  baseUrl = environment.apiUrl;
  constructor(private http: HttpClient) {
  }

  findAll() {
    return this.http.get(`${this.baseUrl}/skill`);
  }


}
