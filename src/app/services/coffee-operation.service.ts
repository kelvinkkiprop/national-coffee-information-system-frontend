import { Injectable } from '@angular/core';
// import
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { AppContextService } from '../core/app-context.service';
import { CoffeeOperation } from '../interfaces/coffee-operation';


@Injectable({
  providedIn: 'root',
})
export class CoffeeOperationService {


constructor(
  private mAppContextService: AppContextService,
  private http: HttpClient
) { }

  allItems():Observable<CoffeeOperation[]>{
    const url = `${environment.base_url}/coffee-operations`;
    return this.http.get<CoffeeOperation[]>(url, this.mAppContextService.getHttpOptions());
  }

  createItem(item: CoffeeOperation): Observable<CoffeeOperation>{
    const url = `${environment.base_url}/coffee-operations`;
    return this.http.post<CoffeeOperation>(url, item, this.mAppContextService.getHttpOptions());
  }

  getOneItem(id:number){
    const url = `${environment.base_url}/coffee-operations/${id}`;
    return this.http.get<CoffeeOperation[]>(url, this.mAppContextService.getHttpOptions());
  }

  updateItem(item: CoffeeOperation): Observable<CoffeeOperation>{
    const url = `${environment.base_url}/coffee-operations/${item.id}`;
    return this.http.put<CoffeeOperation>(url, item, this.mAppContextService.getHttpOptions());
  }

  deleteItem(item: CoffeeOperation): Observable<CoffeeOperation>{
    const url = `${environment.base_url}/coffee-operations/${item.id}`;
    return this.http.delete<CoffeeOperation>(url, this.mAppContextService.getHttpOptions());
  }

  paginateItems(url:any):Observable<CoffeeOperation[]>{
    return this.http.get<CoffeeOperation[]>(url, this.mAppContextService.getHttpOptions());
  }

  searchItems(item: CoffeeOperation): Observable<CoffeeOperation>{
    const url = `${environment.base_url}/search-coffee-operations`;
    return this.http.post<CoffeeOperation>(url, item, this.mAppContextService.getHttpOptions());
  }

  unpaginatedItems():Observable<CoffeeOperation[]>{
    const url = `${environment.base_url}/unpaginated-items-coffee-operations`;
    return this.http.get<CoffeeOperation[]>(url, this.mAppContextService.getHttpOptions());
  }


  filterBatchesAndDeliveries(item:any){
    const url = `${environment.base_url}/filter-batches-and-deliveries-coffee-operations`;
    return this.http.post<CoffeeOperation>(url, item, this.mAppContextService.getHttpOptions());
  }
  filterProcessingMethodTypes(id:any){
    const url = `${environment.base_url}/filter-coffee-processing-method-types/${id}`;
    return this.http.get<CoffeeOperation[]>(url, this.mAppContextService.getHttpOptions());
  }
  filterBulkingMillingBatches(item:any){
    const url = `${environment.base_url}/filter-coffee-bulking-milling-batches/${item.id}`;
    return this.http.post<CoffeeOperation[]>(url, item, this.mAppContextService.getHttpOptions());
  }

  aggregationItem(item:any, id:any){
    const url = `${environment.base_url}/aggregation-coffee-operations/${id}`;
    return this.http.post<CoffeeOperation[]>(url, item, this.mAppContextService.getHttpOptions());
  }
  processingItem(item:any, id:any){
    const url = `${environment.base_url}/processing-coffee-operations/${id}`;
    return this.http.post<CoffeeOperation[]>(url, item, this.mAppContextService.getHttpOptions());
  }
  millingItem(item:any, id:any){
    const url = `${environment.base_url}/milling-coffee-operations/${id}`;
    // return this.http.post<CoffeeOperation[]>(url, item, this.mAppContextService.getHttpOptions());
    return this.http.post<CoffeeOperation>(url, item);
  }

  warehousingItem(item:any, id:any){
    const url = `${environment.base_url}/warehousing-coffee-operations/${id}`;
    return this.http.post<CoffeeOperation[]>(url, item, this.mAppContextService.getHttpOptions());
  }
  dispatchingItem(item:any, id:any){
    const url = `${environment.base_url}/dispatching-coffee-operations/${id}`;
    return this.http.post<CoffeeOperation[]>(url, item, this.mAppContextService.getHttpOptions());
  }

  traceItem(item:any){
    const url = `${environment.base_url}/trace-coffee-operations`;
    return this.http.post<any[]>(url, item, this.mAppContextService.getHttpOptions());
  }

}
