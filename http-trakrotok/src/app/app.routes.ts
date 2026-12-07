import { Routes } from '@angular/router';
import { MegjelenitComponents } from './components/megjelenit/megjelenit.components';
import { ModositComponents } from './components/modosit/modosit.components';

export const routes: Routes = [
    {
        path : "megjelenit",
        component : MegjelenitComponents
    },
    {
        path : "modosit",
        component : ModositComponents
    },
    {
        path : "modosit/:id",
        component : ModositComponents
    },
    {
        path : "**",
        component : MegjelenitComponents
    }
];
