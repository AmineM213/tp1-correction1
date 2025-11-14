import { Component, OnInit } from '@angular/core';
import { FormationsService, Formation } from '../../services/formations.service';

@Component({
  selector: 'app-formations-list',
  templateUrl: './formations-list.component.html'
})
export class FormationsListComponent implements OnInit {
  formations: Formation[] = [];
  constructor(private service: FormationsService) {}
  ngOnInit(): void { this.formations = this.service.getAll(); }
}