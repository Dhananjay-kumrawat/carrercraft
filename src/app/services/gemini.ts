import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class GeminiService {

  private apiKey = 'AIzaSyCEz9PCTU5h4NRPRm-YMwRtUrnRLUJkytw';

  private apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=' + this.apiKey;

  constructor(private http: HttpClient) {}

  analyzeResume(jobDesc: string, resumeText: string) {

    const body = {
      contents: [
        {
          parts: [
            {
              text: `
You are an advanced AI Applicant Tracking System (ATS).

Analyze the resume against the job description.
also keep in 200 words.

JOB DESCRIPTION:
${jobDesc}

RESUME:
${resumeText}

TASKS:
1. Match Score (0-100%)
2. Matched Skills
3. Missing Skills
4. Suggestions

OUTPUT FORMAT:

Match Score: XX%

Matched Skills:
- ...

Missing Skills:
- ...

Suggestions:
- ...
`
            }
          ]
        }
      ]
    };

    return this.http.post(this.apiUrl, body);
  }
}