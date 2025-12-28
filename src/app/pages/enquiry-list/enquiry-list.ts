import { Component, ElementRef, AfterViewInit, OnInit, inject } from '@angular/core';
import { MasterService } from '../../services/master-service';

@Component({
  selector: 'app-enquiry-list',
  imports: [],
  templateUrl: './enquiry-list.html',
  styleUrl: './enquiry-list.css',
})
export class EnquiryList implements AfterViewInit, OnInit {
  constructor(private elementRef: ElementRef) {}
  masterService = inject(MasterService);
  enquiryList: any[] = [];
  ngOnInit(): void {
    this.getAllEnquiries();
  }

  ngAfterViewInit() {
    this.elementRef.nativeElement.querySelectorAll('.btn-card').forEach((button: HTMLElement) => {
      button.addEventListener('click', (e: Event) => {
        e.preventDefault();
        console.log('Card action clicked:', button.title);
      });
    });
  }

  getAllEnquiries() {
    this.masterService.getAllEnquiry().subscribe({
      next:(result:any)=>{
        this.enquiryList = result.data;
      }
    });
  }
}
