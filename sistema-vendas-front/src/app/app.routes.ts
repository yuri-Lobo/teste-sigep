import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProdutoComponent } from './produto/produto.component';
import { VendaProdutoComponent } from './venda-produto/venda-produto.component';
import { VendaComponent } from './venda/venda.component';

export const routes: Routes = [
  { path: 'vendas', component: VendaComponent },
  { path: 'produtos', component: ProdutoComponent },
  { path: 'venda-produto', component: VendaProdutoComponent },
  { path: '', redirectTo: '/produtos', pathMatch: 'full' },
  { path: '**', redirectTo: '/produtos' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
