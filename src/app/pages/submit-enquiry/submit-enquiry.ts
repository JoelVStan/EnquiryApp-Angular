import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MasterService } from '../../services/master-service';
import { FormsModule } from '@angular/forms';
import { EnquiryModel } from '../../models/class/enquiry.model';

@Component({
  selector: 'app-submit-enquiry',
  imports: [FormsModule],
  templateUrl: './submit-enquiry.html',
  styleUrl: './submit-enquiry.css',
})
export class SubmitEnquiry implements OnInit {
  masterService = inject(MasterService);
  router = inject(Router);
  statusList: any[] = [];
  categoryList: any[] = [];

  newEnquiryObj: EnquiryModel = new EnquiryModel();

  ngOnInit(): void {
    this.getStatus();
    this.getCategory();
  }

  getStatus() {
    this.masterService.getAllStatus().subscribe({
      next:(result:any)=>{
        this.statusList = result.data;
      }
    });
  }

  getCategory() {
    this.masterService.getAllCategory().subscribe({
      next:(result:any)=>{
        this.categoryList = result.data;
      }
    });
  }

  onSaveEnquiry() {
    console.log(this.newEnquiryObj);
    this.newEnquiryObj.statusId = '1'; // Default to 'New' status
    this.masterService.savenewEnquiry(this.newEnquiryObj).subscribe({
      next:(result:any)=>{
        alert('Enquiry saved successfully!');
        this.router.navigate(['/']);
      },
      error:(error:any)=>{
        alert('Error saving enquiry. Please try again.');
      }
    });
  }
}