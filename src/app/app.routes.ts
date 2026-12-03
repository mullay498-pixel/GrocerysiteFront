import { Routes } from '@angular/router';

// Layouts
import { GuestlayoutComponent } from './layout/guestlayout/guestlayout.component';
import { UserlayoutComponent } from './layout/userlayout/userlayout.component';
import { AdminlayoutComponent } from './layout/adminlayout/adminlayout.component';

// Guest
import { HomeComponent } from './guest/home/home.component';
import { ProductsComponent } from './guest/products/products.component';
import { CategoriesComponent } from './guest/categories/categories.component';
import { AboutUsComponent } from './guest/about-us/about-us.component';
import { RegisterComponent } from './guest/register/register.component';
import { LoginComponent } from './guest/login/login.component';
import { ContactUsComponent } from './guest/contactus/contactus.component';
import { FeedbackComponent } from './guest/feedback/feedback.component';

// User (same naam clash na ho mhanun alias)
import { HomeComponent as UserHomeComponent } from './user/home/home.component';
import { ProductsComponent as UserProductsComponent } from './user/products/products.component';
import { MycartComponent } from './user/mycart/mycart.component';
import { CheckoutComponent } from './user/checkout/checkout.component';
import { MyOrdersComponent } from './user/myorder/myorder.component';
import { ProfileComponent } from './user/profile/profile.component';
import { UserContactUsComponent } from './user/contactus/contactus.component';
import { UserFeedbackComponent } from './user/feedback/feedback.component';
import { PaymentComponent } from './user/payment/payment.component';

// Admin
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { ManageProductsComponent } from './admin/manage-products/manage-products.component';
import { ManageCategoriesComponent } from './admin/manage-categories/manage-categories.component';
import { ManageOrderComponent } from './admin/manage-order/manage-order.component';
import { ManageUserComponent } from './admin/manage-user/manage-user.component';
import { ManageFeedbackComponent } from './admin/manage-feedback/manage-feedback.component';
import { ManageContactComponent } from './admin/manage-contact/manage-contact.component';
import { ManagePaymentComponent } from './admin/manage-payment/manage-payment.component';

export const routes: Routes = [
  {
    path: '',
    component: GuestlayoutComponent,
    children: [
      { path: '', component: HomeComponent },
      { path: 'products', component: ProductsComponent },
      { path: 'categories', component: CategoriesComponent },
      { path: 'about-us', component: AboutUsComponent },
      { path: 'contactus', component: ContactUsComponent },
      { path: 'feedback', component: FeedbackComponent },
      { path: 'register', component: RegisterComponent },
      { path: 'login', component: LoginComponent },
    ],
  },
  {
    path: 'user',
    component: UserlayoutComponent,
    children: [
      { path: '', component: UserHomeComponent },
      { path: 'products', component: UserProductsComponent },
      { path: 'mycart', component: MycartComponent },
      { path: 'checkout', component: CheckoutComponent },
      { path: 'myorder', component: MyOrdersComponent },
      { path: 'profile', component: ProfileComponent },
      { path: 'contactus', component: UserContactUsComponent },
      { path: 'feedback', component: UserFeedbackComponent },
      { path: 'payment', component: PaymentComponent },
      { path: 'payment/:id', component: PaymentComponent },
    ],
  },
  {
    path: 'admin',
    component: AdminlayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'manage-products', component: ManageProductsComponent },
      { path: 'manage-categories', component: ManageCategoriesComponent },
      { path: 'manage-order', component: ManageOrderComponent },
      { path: 'manage-user', component: ManageUserComponent },
      { path: 'manage-feedback', component: ManageFeedbackComponent },
      { path: 'manage-contact', component: ManageContactComponent },
      { path: 'manage-payment', component: ManagePaymentComponent },
    ],
  },
];