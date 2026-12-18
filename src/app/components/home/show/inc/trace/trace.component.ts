import { Component, ElementRef, signal, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from '@iqx-limited/ngx-toastr';
import * as L from 'leaflet';
import { AppContextService } from '../../../../../core/app-context.service';
import { CoffeeOperationService } from '../../../../../services/coffee-operation.service';
import { TraceabilityService } from '../../../../../services/traceability.service';

@Component({
  selector: 'app-trace',
  // imports: [],
  standalone: false,
  templateUrl: './trace.component.html',
  styleUrl: './trace.component.scss',
})
export class TraceComponent {

  // variables
  @ViewChild('mapContainer') mapContainer!: ElementRef<HTMLDivElement>
  private map!: L.Map

  item:any ={}
  mProgress = signal(false)

  mTraceabilityMarkOrOutturnNumber:any
  mPlots: any = {}
  mBatches:any

  constructor(
    // private mTraceabilityService: CoffeeOperationService,
    private mTraceabilityService: TraceabilityService,
    private mToastrService: ToastrService,
    public mAppContextService: AppContextService,
    private route: ActivatedRoute,
  ) {  }

  ngOnInit(): void {
    // Call
    // this.getItem()
    this.mTraceabilityMarkOrOutturnNumber = this.route.snapshot.paramMap.get(decodeURIComponent('traceability_mark_or_outturn_number')) || '';
  }

  ngAfterViewInit(): void {
    this.map = L.map(this.mapContainer.nativeElement, {
      preferCanvas: true
    });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(this.map);

    const item: any = {
      traceability_mark_or_outturn_number: this.mTraceabilityMarkOrOutturnNumber,
    }
    this.mProgress.set(true);
    this.mTraceabilityService.traceItem(item).subscribe({
      next: (response) => {
        if(response){
          // this.mBatches = null
          // const mStageId = (response as any).data.stage_id
          // if (mStageId === 1) {
          //   this.mBatches = (response as any).data.batch
          //   // this.mBatches = (response as any).data.batch ? [(response as any).data] : [];
          // }else if (mStageId === 2) {
          //   this.mBatches = (response as any).data.batch?.parent_batches
          // // }else if (mStageId === 3) {
          // //    this.mBatches = (response as any).data.batch?.parent_batches?.flatMap(
          // //     (parent: any) => parent.parent_batches ?? []
          // //   ) ?? []
          // // }else if (mStageId === 4) {
          // //   this.mBatches = (response as any).data.batch?.parent_batches?.flatMap(
          // //     (parent: any) => parent.parent_batches?.flatMap(
          // //       (child: any) => child.parent_batches ?? []
          // //     ) ?? []
          // //   ) ?? [];
          // // }
          //   }else{
          //     // Recursive
          //     const getNestedBatches = (lots: any[]): any[] => {
          //       return lots.flatMap((batch: any) => [
          //         ...(batch.parent_batches ?? []),
          //         ...getNestedBatches(batch.parent_batches ?? [])
          //       ])
          //     }
          //     this.mBatches = getNestedBatches((response as any).data.batch?.parent_batches ?? [])
          // }

          // // console.log(this.mBatches)
          // // console.log((response as any).data.batch)
          // // const mBatches = (response as any).data.batch.parent_batches
          // if(mStageId===1){
          //   this.mPlots = this.mBatches.deliveries
          // }else{
          //   this.mPlots = this.mBatches.map((batch: any) => {
          //     return batch.deliveries
          //   });
          // }

          const mData = (response as any).data;
          const mStageId = mData.stage_id;
          const mBatch = mData.batch;
          // Recursively collect all batches and their parent batches
          const getNestedBatches = (batch: any): any[] => {
            if(!batch) return [];
            return [
              batch,
              ...(batch.parent_batches ?? []).flatMap(
                (parent: any) => getNestedBatches(parent)
              )
            ];
          };
          // Get all batches
          this.mBatches = getNestedBatches(mBatch);

          // Collect deliveries from all batches
          this.mPlots = this.mBatches.flatMap(
            (batch: any) => batch.deliveries ?? []
          );
          const features = this.mPlots
          // console.log('mPlots:', mPlots)
          //  let mPlots = this.mBatches.map((batch: any) => {
          //   return batch.deliveries
          // });
          // const features = mPlots
            .flat()
            .filter((delivery: any) => delivery.plot?.geo_json_geometry)
            .map((delivery: any) => {
              const plot = delivery.plot;
              return {
                type: 'Feature',
                properties: {
                  id: plot.id,
                  owner_id: plot.owner_id,
                  area_ha: plot.size,
                  coffee_species: plot.coffee_species?.name ?? 'N/A',
                  deforestation_status_id: plot.deforestation_status_id,
                  status_id: plot.status_id
                },
                geometry: JSON.parse(plot.geo_json_geometry)
              };
            });

          const geoJsonData = {
            type: 'FeatureCollection',
            features
          };

          const parcels = L.geoJSON(geoJsonData as any, {
            style: {
              color: '#224326',
              weight: 2,
              fillColor: '#62a66b',
              fillOpacity: 0.5
            },
            onEachFeature: (feature, layer) => {
              const plot = feature.properties;
              layer.bindTooltip(
                `${plot.area_ha} ha`,
                {
                  permanent: true,
                  direction: 'center',
                  className: 'parcel-label'
                }
              );
              // layer.bindPopup(`
              //   <strong>Coffee Plot</strong><br>
              //   Area: ${plot.area_ha} ha<br>
              //   Coffee Species: ${plot.coffee_species}
              // `);
            }
          }).addTo(this.map);

          if (parcels.getBounds().isValid()) {
            this.map.fitBounds(parcels.getBounds());
          }
          this.mProgress.set(false);
        }
      },
      error: (error) => {
        if(error.error.message){
          this.mToastrService.warning(error.error.message)
        }
        this.mProgress.set(false);
      }
    });

  }

  ngOnDestroy(): void {
    this.map?.remove();
  }


}


