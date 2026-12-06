import { Injectable } from '@angular/core';
// import
import { Observable } from 'rxjs';
import { AppContextService } from '../core/app-context.service';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Farmer } from '../interfaces/farmer';

@Injectable({
  providedIn: 'root',
})
export class FarmerService {



constructor(
  private mAppContextService: AppContextService,
  private http: HttpClient
) { }

  allItems():Observable<Farmer[]>{
    const url = `${environment.base_url}/farmers`;
    return this.http.get<Farmer[]>(url, this.mAppContextService.getHttpOptions());
  }

  createItem(item: Farmer): Observable<Farmer>{
    const url = `${environment.base_url}/farmers`;
    return this.http.post<Farmer>(url, item, this.mAppContextService.getHttpOptions());
  }

  getOneItem(id:number){
    const url = `${environment.base_url}/farmers/${id}`;
    return this.http.get<Farmer[]>(url, this.mAppContextService.getHttpOptions());
  }

  updateItem(item: Farmer): Observable<Farmer>{
    const url = `${environment.base_url}/farmers/${item.id}`;
    return this.http.put<Farmer>(url, item, this.mAppContextService.getHttpOptions());
  }

  deleteItem(item: Farmer): Observable<Farmer>{
    const url = `${environment.base_url}/farmers/${item.id}`;
    return this.http.delete<Farmer>(url, this.mAppContextService.getHttpOptions());
  }

  paginateItems(url:any):Observable<Farmer[]>{
    return this.http.get<Farmer[]>(url, this.mAppContextService.getHttpOptions());
  }

  searchItems(item: Farmer): Observable<Farmer>{
    const url = `${environment.base_url}/search-farmers`;
    return this.http.post<Farmer>(url, item, this.mAppContextService.getHttpOptions());
  }

  unpaginatedItems():Observable<Farmer[]>{
    const url = `${environment.base_url}/unpaginated-items-farmers`;
    return this.http.get<Farmer[]>(url, this.mAppContextService.getHttpOptions());
  }


  importRegisteredFarmersItems(item: any): Observable<Farmer[]>{
    const url = `${environment.base_url}/import-farmer-items-farmers`;
    return this.http.post<Farmer[]>(url, item);
  }
  syncFarmerItems():Observable<Farmer[]>{
    const url = `${environment.base_url}/sync-farmers`;
    return this.http.get<Farmer[]>(url, this.mAppContextService.getHttpOptions());
  }

}
