import { Component, ElementRef, signal, ViewChild } from '@angular/core';
import { ToastrService } from '@iqx-limited/ngx-toastr';
// import * as L from 'leaflet';
// import 'leaflet.markercluster';
import { AppContextService } from '../../../../../core/app-context.service';
import { CoffeePlotService } from '../../../../../services/coffee-plot.service';
import * as L from 'leaflet';
import { MarkerClusterGroup } from 'leaflet.markercluster';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-locations',
  // imports: [],
  standalone: false,
  templateUrl: './locations.component.html',
  styleUrl: './locations.component.scss',
})
export class LocationsComponent {

  // variables
  itemForm:any
  mTotalPlots:any = 0
  mCategories:any
  mPlotRiskLevels:any

  mProgress = signal(false)
  // mPlots: any = {}
  mPlots: any[] = []


  @ViewChild('mapContainer') mapContainer!: ElementRef<HTMLDivElement>
  private map!: L.Map
  polygonLayer!: L.FeatureGroup
  markerCluster!: MarkerClusterGroup

  constructor(
    private mCoffeePlotService: CoffeePlotService,
    private mToastrService: ToastrService,
    public mAppContextService: AppContextService,
    private fb: FormBuilder
  ) {
    // validation
    this.itemForm = this.fb.group({
      category_id: ['', Validators.nullValidator],
      plot_risk_level_id: ['', Validators.nullValidator],
    });
   }


  ngOnInit(): void {
    // Set
    this.mCategories = [
      { id:1, name:'≥ 4 ha' },
      { id:2, name:'< 4 ha' }
    ];
    this.loadUnpaginatedItems()
  }

    // loadUnpaginatedItems
  loadUnpaginatedItems(){
    this.mProgress.set(true);
    this.mCoffeePlotService.unpaginatedItems().subscribe({
      next: (response) => {
        if(response){
          this.mPlotRiskLevels = (response as any).data.plot_risk_levels
          this.mProgress.set(false)
        }
      },
      error: (error) => {
        this.mToastrService.warning(error.error.message)
        this.mProgress.set(false)
      }
    });
  }

  // ngAfterViewInit(): void {
  //   this.map = L.map(this.mapContainer.nativeElement, {
  //     preferCanvas: true
  //   });
  //   L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  //     attribution: '&copy; OpenStreetMap contributors'
  //   }).addTo(this.map);

  //   this.mProgress.set(true);
  //   this.mCoffeePlotService.unpaginatedItems().subscribe({
  //     next: (response) => {
  //       if(response){
  //         this.mPlots = (response as any).data.coffee_plots
  //         console.log('mPlots', this.mPlots)
  //         const features = (response as any).data.coffee_plots.map((plot: any) => ({
  //           type: 'Feature',
  //           properties: {
  //             id: plot.id,
  //             owner_id: plot.owner_id,
  //             area_ha: plot.size,
  //             coffee_species: plot.coffee_species?.name ?? 'N/A',
  //             risk_level_id: plot.risk_level_id,
  //             status_id: plot.status_id
  //           },
  //           geometry: JSON.parse(plot.geo_json_geometry)
  //         }));

  //         const geoJsonData = {
  //           type: 'FeatureCollection',
  //           features
  //         };

  //         const parcels = L.geoJSON(geoJsonData as any, {
  //           // style: {
  //           //   color: '#224326',
  //           //   weight: 2,
  //           //   fillColor: '#62a66b',
  //           //   fillOpacity: 0.5
  //           // },
  //           style: (feature) => ({
  //             color: feature?.properties?.risk_level_id<=4 ? '#224326' : '#E2251D',
  //             weight: 2,
  //             fillColor: feature?.properties?.risk_level_id<=4 ? '#62a66b' : '#F5B6B3',
  //             fillOpacity: 0.5
  //           }),
  //           // onEachFeature: (feature, layer) => {
  //           //   const plot = feature.properties;
  //           //   layer.bindTooltip(
  //           //     `${plot.area_ha} ha`,
  //           //     {
  //           //       permanent: true,
  //           //       direction: 'center',
  //           //       className: 'parcel-label'
  //           //     }
  //           //   );
  //           //   layer.bindPopup(`
  //           //     <strong>Coffee Plot</strong><br>
  //           //     Area: ${plot.area_ha} ha<br>
  //           //     Species: ${plot.coffee_species}
  //           //   `);
  //           // }
  //         }).addTo(this.map);

  //         if (parcels.getBounds().isValid()) {
  //           this.map.fitBounds(parcels.getBounds());
  //         }

  //         this.mProgress.set(false);
  //       }
  //     },
  //     error: (error) => {
  //       if(error.error.message){
  //         this.mToastrService.warning(error.error.message)
  //       }
  //       this.mProgress.set(false);
  //     }
  //   });

  // }


  // ngAfterViewInit(): void {
  //   this.map = L.map(this.mapContainer.nativeElement, {
  //     preferCanvas: true,
  //     zoomControl: true
  //   });
  //   L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  //     attribution: '&copy; OpenStreetMap contributors',
  //     maxZoom: 20
  //   }).addTo(this.map);
  //   // console.log('Leaflet:', L.version);
  //   // console.log('MarkerCluster:', (L as any).markerClusterGroup);

  //   // Separate layers for polygons and point clustering
  //   const polygonLayer = L.featureGroup().addTo(this.map);
  //   const markerCluster = new MarkerClusterGroup({
  //     chunkedLoading: true,
  //     maxClusterRadius: 60
  //   });
  //   this.map.addLayer(markerCluster as any)

  //   this.mProgress.set(true)
  //   this.mCoffeePlotService.locationsItem().subscribe({
  //     next: (response) => {
  //       if (!response) {
  //         this.mProgress.set(false)
  //         return
  //       }
  //       // this.mPlots = (response as any) ?? []
  //       this.mPlots = (response as any).data.coffee_plots ?? []
  //       // console.log('mPlots', this.mPlots)
  //       const bounds = L.latLngBounds([]);
  //       this.mPlots.forEach((plot: any) => {
  //         if (!plot.geo_json_geometry) return
  //         let geometry: any
  //         try{
  //           geometry = typeof plot.geo_json_geometry === 'string' ? JSON.parse(plot.geo_json_geometry) : plot.geo_json_geometry
  //         }catch{
  //           console.warn('Invalid geometry:', plot.id)
  //           return;
  //         }

  //         if (!geometry?.type || !geometry?.coordinates) return
  //         const properties = {
  //           id: plot.id,
  //           farmer: plot.farmer,
  //           // farmer_name: plot.farmer?.name ?? 'N/A',
  //           area_ha: plot.size ?? 0,
  //           risk_level_id: plot.risk_level_id ?? 0,
  //           risk_level: plot.risk_level ?? 'Unknown',
  //           tree_count: plot.tree_count
  //           // status_id: plot.status_id
  //         };

  //         // Point geometry: add to cluster
  //         if (geometry.type === 'Point') {
  //           const [lng, lat] = geometry.coordinates
  //           if (!Number.isFinite(lat) || !Number.isFinite(lng)) return
  //           const marker = L.marker([lat, lng], {
  //             icon: this.createPlotIcon(plot)
  //           });
  //           marker.bindPopup(this.createPlotPopup(properties))
  //           markerCluster.addLayer(marker)
  //           bounds.extend([lat, lng])
  //           return
  //         }

  //         // Polygon / MultiPolygon geometry
  //         const feature = {
  //           type: 'Feature',
  //           properties,
  //           geometry
  //         };
  //         const parcel = L.geoJSON(feature as any, {
  //           style: (feature: any) => {
  //             const riskId = Number(feature.properties.risk_level_id);
  //             return {
  //               color: riskId >= 4 ? '#224326' : '#E2251D',
  //               weight: 2,
  //               fillColor: riskId >= 4 ? '#62a66b' : '#F5B6B3',
  //               fillOpacity: 0.5
  //             };
  //           },

  //           onEachFeature: (feature, layer) => {
  //             layer.bindPopup(
  //               this.createPlotPopup(feature.properties)
  //             );
  //             layer.on({
  //               mouseover: (event) => {
  //                 event.target.setStyle({
  //                   weight: 3,
  //                   fillOpacity: 0.75
  //                 });
  //               },
  //               mouseout: (event) => {
  //                 event.target.setStyle({
  //                   weight: 2,
  //                   fillOpacity: 0.5
  //                 });
  //               }
  //             });
  //           }
  //         });
  //         polygonLayer.addLayer(parcel);
  //         bounds.extend(parcel.getBounds());
  //       });

  //       if(bounds.isValid()){
  //         this.map.fitBounds(bounds,{
  //           padding: [30, 30],
  //           maxZoom: 14
  //         });
  //       }
  //       this.mProgress.set(false);
  //     },

  //     error:(error) => {
  //       if (error.error?.message) {
  //         this.mToastrService.warning(error.error.message);
  //       }
  //       this.mProgress.set(false);
  //     }
  //   });

  // }

    // ngOnDestroy(): void {
    //   this.map?.remove();
    // }

    // // createPlotIcon
    // createPlotIcon(plot: any): L.DivIcon {
    //   const riskColors: Record<string, string> = {
    //     'Very Low': '#224326',
    //     'Low': '#62a66b',
    //     'Moderate': '#F9A825',
    //     'High': '#E2251D',
    //     'Very High': '#8B0000',
    //     'Unknown': '#64748b'
    //   };
    //   const color = riskColors[plot.risk_level?.name ?? 'Unknown'] ?? '#64748b';
    //   return L.divIcon({
    //     className: 'coffee-plot-marker',
    //     html: `
    //       <div style="
    //         width: 16px;
    //         height: 16px;
    //         background: ${color};
    //         border: 2px solid white;
    //         border-radius: 50%;
    //         box-shadow: 0 1px 5px rgba(0,0,0,.4);
    //       "></div>
    //     `,
    //     iconSize: [16, 16],
    //     iconAnchor: [8, 8]
    //   });
    // }

    // // createPlotPopup
    // createPlotPopup(plot: any): string {
    //   return `
    //     <div style="min-width:220px;font-family:Arial">
    //       <h4 style="margin:0 0 10px;color:#224326">
    //         ${plot.farmer?.name}
    //       </h4>
    //       <table style="width:100%;font-size:12px">
    //         <tr>
    //           <td><b>Plot Area</b></td>
    //           <td>${plot.area_ha} Ha</td>
    //         </tr>
    //         <tr>
    //           <td><b>Tree Count</b></td>
    //           <td>${plot.tree_count}</td>
    //         </tr>
    //         <tr>
    //           <td><b>Risk Level</b></td>
    //           <td>${plot.risk_level?.name}</td>
    //         </tr>
    //       </table>
    //     </div>
    //   `;
    // }


  ngAfterViewInit(): void {
    this.map = L.map(this.mapContainer.nativeElement, {
      preferCanvas: true,
      zoomControl: true
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 20
    }).addTo(this.map);

    this.polygonLayer = L.featureGroup().addTo(this.map);
    this.markerCluster = new MarkerClusterGroup({
      chunkedLoading: true,
      maxClusterRadius: 60
    });
    this.map.addLayer(this.markerCluster as any);

    // default
    const item: any = {
      category_id: 'size >=4',
      plot_risk_level_id: null,
    }
    this.loadPlots(item)
  }

  ngOnDestroy(): void {
    this.map?.remove();
  }

  // loadCoffeePlots
  onFilter(mCategoryId:any, mPlotRiskLevel:any): void {
    // const mCategoryId = (event.target as HTMLSelectElement).value;
    const item: any = {
      category_id: mCategoryId,
      plot_risk_level_id: mPlotRiskLevel,
    }
    // console.log(item)
    // call
    this.loadPlots(item)
  }

  // loadPlots
  loadPlots(item:any){
    this.mProgress.set(true);
    this.mCoffeePlotService.filterItems(item).subscribe({
      next: (response) => {
        this.mPlots = (response as any).data?.coffee_plots ?? [];
        this.mTotalPlots = this.mPlots.length;
        // Refresh map with database results
        this.renderCoffeePlots(this.mPlots)
        this.mProgress.set(false)
      },
      error: (error) => {
        this.mProgress.set(false)
        if (error.error?.message) {
          this.mToastrService.warning(error.error.message)
        }
      }
    });
  }

  // renderCoffeePlots
  renderCoffeePlots(plots: any[]): void {
    // Remove previously rendered features
    this.polygonLayer.clearLayers();
    this.markerCluster.clearLayers();

    const bounds = L.latLngBounds([]);
    plots.forEach((plot: any) => {
      if(!plot.geo_json_geometry) return
      let geometry: any
      try{
        geometry = typeof plot.geo_json_geometry === 'string' ? JSON.parse(plot.geo_json_geometry) : plot.geo_json_geometry
      }catch{
        console.warn('Invalid geometry:', plot.id)
        return
      }
      if(!geometry?.type || !geometry?.coordinates) return

      const properties = {
        id: plot.id,
        farmer: plot.farmer,
        area_ha: plot.size ?? 0,
        risk_level_id: plot.risk_level_id ?? 0,
        risk_level: plot.risk_level ?? 'Unknown',
        tree_count: plot.tree_count
      };

      // Point geometry
      if (geometry.type === 'Point') {
        const [lng, lat] = geometry.coordinates;
        if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;

        const marker = L.marker([lat, lng], {
          icon: this.createPlotIcon(plot)
        });

        marker.bindPopup(this.createPlotPopup(properties));
        this.markerCluster.addLayer(marker);
        bounds.extend([lat, lng]);
        return;
      }

      // Polygon / MultiPolygon
      const feature = {
        type: 'Feature',
        properties,
        geometry
      };

      const parcel = L.geoJSON(feature as any, {
        style: (feature: any) => {
          const riskId = Number(feature.properties.risk_level_id);
          return {
            color: riskId >= 4 ? '#224326' : '#E2251D',
            weight: 2,
            fillColor: riskId >= 4 ? '#62a66b' : '#F5B6B3',
            fillOpacity: 0.5
          };
        },
        onEachFeature: (feature, layer) => {
          layer.bindPopup(
            this.createPlotPopup(feature.properties)
          );
          layer.on({
            mouseover: (event) => {
              event.target.setStyle({
                weight: 3,
                fillOpacity: 0.75
              });
            },
            mouseout: (event) => {
              event.target.setStyle({
                weight: 2,
                fillOpacity: 0.5
              });
            }
          });
        }
      });

      this.polygonLayer.addLayer(parcel);
      bounds.extend(parcel.getBounds());
    });

    // Adjust map bounds
    if (bounds.isValid()) {
      this.map.fitBounds(bounds, {
        padding: [30, 30],
        maxZoom: 14
      });
    }
  }

  // createPlotIcon
  createPlotIcon(plot: any): L.DivIcon {
    const riskColors: Record<string, string> = {
      'Very Low': '#224326',
      'Low': '#62a66b',
      'Moderate': '#F9A825',
      'High': '#E2251D',
      'Very High': '#8B0000',
      'Unknown': '#64748b'
    };
    const color = riskColors[plot.risk_level?.name ?? 'Unknown'] ?? '#64748b';
    return L.divIcon({
      className: 'coffee-plot-marker',
      html: `
        <div style="
          width: 16px;
          height: 16px;
          background: ${color};
          border: 2px solid white;
          border-radius: 50%;
          box-shadow: 0 1px 5px rgba(0,0,0,.4);
        "></div>
      `,
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    });
  }

  // createPlotPopup
  createPlotPopup(plot: any): string {
    return `
      <div style="min-width:220px;font-family:Arial">
        <h4 style="margin:0 0 10px;color:#224326">
          ${plot.farmer?.name}
        </h4>
        <table style="width:100%;font-size:12px">
          <tr>
            <td><b>Plot Area</b></td>
            <td>${plot.area_ha} Ha</td>
          </tr>
          <tr>
            <td><b>Tree Count</b></td>
            <td>${plot.tree_count}</td>
          </tr>
          <tr>
            <td><b>Risk Level</b></td>
            <td>${plot.risk_level?.name}</td>
          </tr>
        </table>
      </div>
    `;
  }


}


