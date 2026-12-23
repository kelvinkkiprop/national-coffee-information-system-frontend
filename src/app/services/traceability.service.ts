import { Injectable } from '@angular/core';
// import
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { AppContextService } from '../core/app-context.service';
import { Traceability } from '../interfaces/traceability';

@Injectable({
  providedIn: 'root',
})
export class TraceabilityService {


constructor(
  private mAppContextService: AppContextService,
  private http: HttpClient
) { }

  allItems():Observable<Traceability[]>{
    const url = `${environment.base_url}/traceabilities`;
    return this.http.get<Traceability[]>(url, this.mAppContextService.getHttpOptions());
  }

  createItem(item: Traceability): Observable<Traceability>{
    const url = `${environment.base_url}/traceabilities`;
    return this.http.post<Traceability>(url, item, this.mAppContextService.getHttpOptions());
  }

  getOneItem(id:number){
    const url = `${environment.base_url}/traceabilities/${id}`;
    return this.http.get<Traceability[]>(url, this.mAppContextService.getHttpOptions());
  }

  updateItem(item: Traceability): Observable<Traceability>{
    const url = `${environment.base_url}/traceabilities/${item.id}`;
    return this.http.put<Traceability>(url, item, this.mAppContextService.getHttpOptions());
  }

  deleteItem(item: Traceability): Observable<Traceability>{
    const url = `${environment.base_url}/traceabilities/${item.id}`;
    return this.http.delete<Traceability>(url, this.mAppContextService.getHttpOptions());
  }

  paginateItems(url:any):Observable<Traceability[]>{
    return this.http.get<Traceability[]>(url, this.mAppContextService.getHttpOptions());
  }

  searchItems(item: Traceability): Observable<Traceability>{
    const url = `${environment.base_url}/search-traceabilities`;
    return this.http.post<Traceability>(url, item, this.mAppContextService.getHttpOptions());
  }

  unpaginatedItems():Observable<Traceability[]>{
    const url = `${environment.base_url}/unpaginated-items-traceabilities`;
    return this.http.get<Traceability[]>(url, this.mAppContextService.getHttpOptions());
  }


  filterFactories(dealer:any){
    const url = `${environment.base_url}/filter-factories-traceabilities/${dealer}`;
    return this.http.get<Traceability>(url, this.mAppContextService.getHttpOptions());
  }
  filterDeliveriesAndBatches(item:any){
    const url = `${environment.base_url}/filter-deliveries-and-batches-traceabilities`;
    return this.http.post<Traceability>(url, item, this.mAppContextService.getHttpOptions());
  }
  filterProcessingMethodTypes(id:any){
    const url = `${environment.base_url}/filter-coffee-processing-method-types/${id}`;
    return this.http.get<Traceability[]>(url, this.mAppContextService.getHttpOptions());
  }
  filterBulkingMillingBatches(item:any){
    const url = `${environment.base_url}/filter-coffee-bulking-milling-batches/${item.id}`;
    return this.http.post<Traceability[]>(url, item, this.mAppContextService.getHttpOptions());
  }
  filterMarketDestinations(id:any){
    const url = `${environment.base_url}/filter-coffee-market-destinations/${id}`;
    return this.http.get<Traceability[]>(url, this.mAppContextService.getHttpOptions());
  }

  aggregationItem(item:any, id:any){
    const url = `${environment.base_url}/aggregation-traceabilities/${id}`;
    return this.http.post<Traceability[]>(url, item, this.mAppContextService.getHttpOptions());
  }
  processingItem(item:any, id:any){
    const url = `${environment.base_url}/processing-traceabilities/${id}`;
    return this.http.post<Traceability[]>(url, item, this.mAppContextService.getHttpOptions());
  }
  millingSchedulingItem(item:any, id:any){
    const url = `${environment.base_url}/milling-scheduling-traceabilities/${id}`;
    // return this.http.post<Traceability[]>(url, item, this.mAppContextService.getHttpOptions());
    return this.http.post<Traceability>(url, item);
  }
  millingItem(item:any, id:any){
    const url = `${environment.base_url}/milling-traceabilities/${id}`;
    // return this.http.post<Traceability[]>(url, item, this.mAppContextService.getHttpOptions());
    return this.http.post<Traceability>(url, item);
  }
  warehousingItem(item:any, id:any){
    const url = `${environment.base_url}/warehousing-traceabilities/${id}`;
    return this.http.post<Traceability[]>(url, item, this.mAppContextService.getHttpOptions());
  }
  warehousingSchedulingItem(item:any, id:any){
    const url = `${environment.base_url}/warehousing-scheduling-traceabilities/${id}`;
    // return this.http.post<Traceability[]>(url, item, this.mAppContextService.getHttpOptions());
    return this.http.post<Traceability>(url, item);
  }
  dispatchingItem(item:any, id:any){
    const url = `${environment.base_url}/dispatching-traceabilities/${id}`;
    return this.http.post<Traceability[]>(url, item, this.mAppContextService.getHttpOptions());
  }

  traceItem(item:any){
    const url = `${environment.base_url}/trace-traceabilities`;
    return this.http.post<any[]>(url, item, this.mAppContextService.getHttpOptions());
  }

}

