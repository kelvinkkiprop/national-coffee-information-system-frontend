import { Injectable } from '@angular/core';
// import
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { AppContextService } from '../core/app-context.service';
import { MovementPermit } from '../interfaces/movement-permit';


@Injectable({
  providedIn: 'root',
})
export class MovementPermitService {


constructor(
  private mAppContextService: AppContextService,
  private http: HttpClient
) { }

  allItems():Observable<MovementPermit[]>{
    const url = `${environment.base_url}/movement-permits`;
    return this.http.get<MovementPermit[]>(url, this.mAppContextService.getHttpOptions());
  }

  createItem(item: MovementPermit): Observable<MovementPermit>{
    const url = `${environment.base_url}/movement-permits`;
    // return this.http.post<MovementPermit>(url, item, this.mAppContextService.getHttpOptions());
    return this.http.post<MovementPermit>(url, item);
  }

  getOneItem(id:number){
    const url = `${environment.base_url}/movement-permits/${id}`;
    return this.http.get<MovementPermit[]>(url, this.mAppContextService.getHttpOptions());
  }

  updateItem(item: MovementPermit, id:any): Observable<MovementPermit>{
    const url = `${environment.base_url}/movement-permits/${id}`;
    // return this.http.put<MovementPermit>(url, item, this.mAppContextService.getHttpOptions());
        return this.http.post<MovementPermit>(url, item);
  }

  deleteItem(item: MovementPermit): Observable<MovementPermit>{
    const url = `${environment.base_url}/movement-permits/${item.id}`;
    return this.http.delete<MovementPermit>(url, this.mAppContextService.getHttpOptions());
  }

  paginateItems(url:any):Observable<MovementPermit[]>{
    return this.http.get<MovementPermit[]>(url, this.mAppContextService.getHttpOptions());
  }

  searchItems(item: MovementPermit): Observable<MovementPermit>{
    const url = `${environment.base_url}/search-movement-permits`;
    return this.http.post<MovementPermit>(url, item, this.mAppContextService.getHttpOptions());
  }

  unpaginatedItems():Observable<MovementPermit[]>{
    const url = `${environment.base_url}/unpaginated-items-movement-permits`;
    return this.http.get<MovementPermit[]>(url, this.mAppContextService.getHttpOptions());
  }


  filterPermitTypes(id:number){
    const url = `${environment.base_url}/filter-permit-types/${id}`;
    return this.http.get<MovementPermit[]>(url, this.mAppContextService.getHttpOptions());
  }


  nextPreviousStatusItem(id:any){
    const url = `${environment.base_url}/next-previous-status-process-movement-permits/${id}`;
    return this.http.get<MovementPermit[]>(url, this.mAppContextService.getHttpOptions());
  }
  reviewApplicationItem(item: any): Observable<MovementPermit>{
    const url = `${environment.base_url}/review-process-movement-permits/${item.id}`;
    return this.http.post<MovementPermit>(url, item, this.mAppContextService.getHttpOptions());
  }
  approvalApplicationItem(item: any): Observable<MovementPermit>{
    const url = `${environment.base_url}/approve-process-movement-permits/${item.id}`;
    return this.http.post<MovementPermit>(url, item, this.mAppContextService.getHttpOptions());
  }


  onDownloadPermit(item: any): Observable<any>{
    let headers = new HttpHeaders();
    headers = headers.set('Accept', 'application/pdf');
    const url = `${environment.base_url}/movement-permits-pdf/${item.id}`;
    return this.http.get(url, { headers: headers, responseType: 'blob' });
  }

}

