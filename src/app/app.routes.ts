import { Routes } from '@angular/router';
// import
import { AuthUIComponent } from './containers/auth-ui/auth-ui.component';
import { ErrPageComponent } from './containers/err-page/err-page.component';
import { DefaultLayoutComponent } from './containers/layout';
import { PublicPageComponent } from './containers/public-page/public-page.component';
import { AuthGuard } from './guards/auth.guard';
import { EmailVerifiedGuard } from './guards/email-verified.guard';
import { OtpVerifiedGuard } from './guards/otp-verified.guard';
import { WithProfileGuard } from './guards/with-profile.guard';

export const routes: Routes = [

  { path: '', redirectTo: '/home', pathMatch: 'full' },

  // PublicPage
  {
    path: '',
    component: PublicPageComponent,
    data: {
      title: 'Home'
    },
    children: [
      {
        path: 'home',
        loadChildren: () =>
          import('./components/home/home.module').then((m) => m.HomeModule)
      },
    ]
  },

  // AuthUI
  {
    path: '',
    component: AuthUIComponent,
    data: {
      title: 'Auth'
    },
    children: [
      {
        path: 'auth',
        loadChildren: () =>
          import('./components/auth/auth.module').then((m) => m.AuthModule)
      },
    ]
  },

  // CoreUI
  {
    path: '',
    component: DefaultLayoutComponent,
    canActivate: [AuthGuard,EmailVerifiedGuard,OtpVerifiedGuard],
    data: {
      title: 'Dashboard',
    },
    children: [
      {
        path: 'dashboard',
        loadChildren: () => import('./components/dashboard/dashboard.module').then((m) => m.DashboardModule),
        canActivate: [WithProfileGuard],
      },
      {
        path: 'users',
        loadChildren: () => import('./components/users/user.module').then((m) => m.UserModule),
        canActivate: [WithProfileGuard],
      },
      {
        path: 'licenses',
        loadChildren: () => import('./components/licenses/license.module').then((m) => m.LicenseModule),
        canActivate: [WithProfileGuard],
      },
      {
        path: 'movement-permits',
        loadChildren: () => import('./components/movement-permits/permit.module').then((m) => m.PermitModule),
        canActivate: [WithProfileGuard],
      },
      {
        path: 'traceabilities',
        loadChildren: () => import('./components/traceabilities/traceability.module').then((m) => m.TraceabilityModule),
        canActivate: [WithProfileGuard],
      },
      {
        path: 'coffee-operations',
        loadChildren: () => import('./components/coffee-operations/coffee-operation.module').then((m) => m.CoffeeOperationModule),
        canActivate: [WithProfileGuard],
      },
      {
        path: 'coffee-deliveries',
        loadChildren: () => import('./components/coffee-deliveries/coffee-delivery.module').then((m) => m.CoffeeDeliveryModule),
        canActivate: [WithProfileGuard],
      },
      {
        path: 'coffee-plots',
        loadChildren: () => import('./components/coffee-plots/coffee-plot.module').then((m) => m.CoffeePlotModule),
        canActivate: [WithProfileGuard],
      },
      {
        path: 'farmers',
        loadChildren: () => import('./components/farmers/farmer.module').then((m) => m.FarmerModule),
        canActivate: [WithProfileGuard],
      },
      {
        path: 'traceabilities',
        loadChildren: () => import('./components/traceabilities/traceability.module').then((m) => m.TraceabilityModule),
        canActivate: [WithProfileGuard],
      },
      {
        path: 'dealer-registrations',
        loadChildren: () => import('./components/dealer-registrations//dealer-registration.module').then((m) => m.DealerRegistrationModule),
        canActivate: [WithProfileGuard],
      },
      {
        path: 'payments',
        loadChildren: () => import('./components/payments/payment.module').then((m) => m.PaymentModule),
        canActivate: [WithProfileGuard],
      },
      {
        path: 'committees',
        loadChildren: () => import('./components/committees/committee.module').then((m) => m.CommitteeModule),
        canActivate: [WithProfileGuard],
      },
      {
        path: 'forms-and-resources',
        loadChildren: () => import('./components/forms-and-resources/forms-and-resources.module').then((m) => m.FormsAndResourcesModule),
        canActivate: [WithProfileGuard],
      },
      {
        path: 'roles',
        loadChildren: () => import('./components/roles/role.module').then((m) => m.RoleModule),
        canActivate: [WithProfileGuard],
      },
      {
        path: 'profile',
        loadChildren: () => import('./components/profile/profile.module').then((m) => m.ProfileModule),
      }
    ]
  },

  // ErrorLayout
  {
    path: '',
    component: ErrPageComponent,
    data: {
      title: 'Error'
    },
    children: [
      {
        path: 'error',
        loadChildren: () =>
          import('./components/errors/error.module').then((m) => m.ErrorModule)
      },
    ]
  },

  // Other
  { path: '**', redirectTo: '/home' }

];
