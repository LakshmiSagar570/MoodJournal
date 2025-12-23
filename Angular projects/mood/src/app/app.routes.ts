import { Routes } from '@angular/router';
import { Home } from './home/home';
import { LoginComponent } from './login/login';
import { ForgotPasswordComponent } from './forgot-password/forgot-password';
import { SignupComponent } from './signup/signup';
import { MainComponent } from './main/main';
import { HistoryComponent } from './history/history';
import { InsightsComponent } from './insights/insights';
import { SettingsComponent } from './settings/settings';
import { ResetPasswordComponent } from './reset-password/reset-password';
import { LogoutComponent } from './logout/logout';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'login', component: LoginComponent },
    { path: 'forgot-password', component: ForgotPasswordComponent },
    { path: 'signup', component: SignupComponent },
    { path: 'main', component: MainComponent },
    { path: 'history', component: HistoryComponent },
    { path: 'insights', component: InsightsComponent },
    { path: 'settings', component: SettingsComponent },
    { path: 'reset-password', component: ResetPasswordComponent },
    { path: 'logout', component: LogoutComponent }
];
