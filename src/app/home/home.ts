


import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as pdfjsLib from 'pdfjs-dist';

import { GlobalWorkerOptions } from 'pdfjs-dist';

// Tell PDF.js where the worker is
GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
  jobDescription: string = '';
  fileContent: string = '';

  async onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (!file) return;

    const fileType = file.name.split('.').pop()?.toLowerCase();

    if (fileType === 'txt') {
      this.readTextFile(file);
    } else if (fileType === 'pdf') {
      await this.readPdfFile(file);
    } 
     
    else {
      alert('Unsupported file type! Please upload TXT, PDF, or DOCX.');
    }
  }

  readTextFile(file: File) {
    const reader = new FileReader();
    reader.onload = () => {
      this.fileContent = reader.result as string;
    };
    reader.readAsText(file);
  }

  async readPdfFile(file: File) {
    const reader = new FileReader();
    reader.onload = async () => {
      const typedArray = new Uint8Array(reader.result as ArrayBuffer);
      const pdf = await pdfjsLib.getDocument(typedArray).promise;
      let text = '';
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        text += content.items.map((item: any) => item.str).join(' ') + '\n';
      }
      this.fileContent = text;
    };
    reader.readAsArrayBuffer(file);
  }



  onSubmit() {
    console.log('Job Description:', this.jobDescription);
    console.log('File Content:', this.fileContent);
    alert('Data captured successfully!');
  }
}
