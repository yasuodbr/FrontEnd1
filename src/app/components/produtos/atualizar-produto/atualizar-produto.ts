//import { Component, inject } from '@angular/core';
import { IProduto } from '../../../model/Produto.model';
import { Produtos } from '../../../services/produtos';
import { ActivatedRoute, Router } from '@angular/router';
import {ChangeDetectorRef, Component, inject} from '@angular/core';
@Component({
  selector: 'app-atualizar-produto',
  standalone: false,
  templateUrl: './atualizar-produto.html',
  styleUrl: './atualizar-produto.css',
})
export class AtualizarProduto {
  produto: IProduto = {
    nome: '',
    validade: new Date(),
    precoProduto: 0
  }

  private produtosServices = inject(Produtos);
  private router = inject(Router);
  activaRouter = inject(ActivatedRoute);
  private cd = inject(ChangeDetectorRef);


 ngOnInit(): void {
  const id = Number(this.activaRouter.snapshot.paramMap.get('id'));
  this.produtosServices.buscasPorId(id).subscribe(retorno => {
    this.produto = retorno;
    this.cd.detectChanges();
  })
}

salvarProduto(): void {
  this.produtosServices.atualizar(this.produto).subscribe(retorno => {
    this.produto = retorno;
    this.produtosServices.exibirMensagem(
      'Sistema',
      `${this.produto.nome} foi cadastrado com sucesso. ID: ${this.produto.id}`,
      'toast-success'
    );

    this.router.navigate(['/produtos']);
  });
}


}
