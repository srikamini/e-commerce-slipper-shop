import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ApiService {

  baseUrl = "http://127.0.0.1:8000/newapp/";

  localStorage: any = {
    items: []
  };

  constructor(private http: HttpClient) {}

  callHttpPost(url: string, data: any) {
    return this.http.post(this.baseUrl + url, data);
  }

  callHttpGet(url: string) {
    return this.http.get(this.baseUrl + url);
  }

  // 👇 Add this
  callHttpPostFormData(url: string, data: FormData) {
    return this.http.post(this.baseUrl + url, data);
  }

}