import { Component } from '@angular/core';
import { ActivatedRoute, Route } from '@angular/router';
import { Router } from 'express';

@Component({
  selector: 'app-role-list',
  imports: [],
  templateUrl: './role-list.component.html',
  styleUrl: './role-list.component.scss'
})
export class RoleListComponent {
  constructor(private route: ActivatedRoute) {
    route.queryParams.subscribe((params) => {
      console.log('The query list is', params)
    })
    const id = route.snapshot.paramMap.get('id')
    console.log('The role id %d', id);
  }
}
