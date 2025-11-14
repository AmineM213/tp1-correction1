import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormationsService, Formation } from '../../services/formations.service';

@Component({
  selector: 'app-formation-detail',
  templateUrl: './formation-detail.component.html'
})
export class FormationDetailComponent implements OnInit {
  formation?: Formation;
  constructor(private route: ActivatedRoute, private service: FormationsService) {}
  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!isNaN(id)) { this.formation = this.service.getById(id); }
  }
}