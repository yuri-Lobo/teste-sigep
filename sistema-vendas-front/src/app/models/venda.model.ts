import { Produto } from './produto.model';
import { VendaProduto } from './venda-produto.model';

export interface Venda {
  id?: number;
  cliente: string;
  valorTotal: number;
  produtos?: VendaProduto[];
}
