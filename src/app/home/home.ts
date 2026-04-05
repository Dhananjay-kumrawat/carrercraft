import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as pdfjsLib from 'pdfjs-dist';
import { GlobalWorkerOptions } from 'pdfjs-dist';
import { GeminiService } from '../services/gemini'

// PDF worker setup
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
  response: string = '';
  loading: boolean = false;

  constructor(private geminiService: GeminiService) {}

  async onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (!file) return;

    const fileType = file.name.split('.').pop()?.toLowerCase();

    if (fileType === 'txt') {
      this.readTextFile(file);
    } else if (fileType === 'pdf') {
      await this.readPdfFile(file);
    } else {
      alert('Only TXT or PDF supported!');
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
    if (!this.jobDescription || !this.fileContent) {
      alert('Please enter job description and upload resume!');
      return;
    }

    this.loading = true;
    this.response = '';

    this.geminiService
      .analyzeResume(this.jobDescription, this.fileContent)
      .subscribe({
        next: (res: any) => {
          console.log('FULL RESPONSE:', res);
        
          const text = res?.candidates?.[0]?.content?.parts?.[0]?.text;
        
          console.log('EXTRACTED TEXT:', text);
        
          this.response = text || 'No response from AI';
        
          this.loading = false;
        },
        // next: (res: any) => {
        //   console.log(res);

        //   this.response =
        //     res.candidates?.[0]?.content?.parts?.[0]?.text || 'No response';

        //   this.loading = false;
        // },
        error: (err) => {
          console.error('API Error:', err);
          this.loading = false;
          alert('Error calling Gemini API');
        }
      });
  }
}