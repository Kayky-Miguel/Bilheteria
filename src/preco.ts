import type { Ingresso, Pessoa, TipoIngresso } from "./tipos.ts";
import * as regras from "./regras.ts";



export function valorDoIngresso(precoBase: number) {
    return(tipo: TipoIngresso): number => 
        tipo === "meia" ? Math.round((precoBase / 2 * 100) / 100) : precoBase;
}

export function aplicarTaxa(percentual: number) {
  return (valor:number): number => Math.round((valor * 100) / 100) + (valor * percentual);
}

export function montarIngressos(
    precoBase: number,
    pessoas: readonly Pessoa[],
    temDireitoAMeia: (pessoa: Pessoa) => boolean
): Ingresso[] {
    const valorPorTipo = valorDoIngresso(precoBase);
    return pessoas.map((pessoa) => {
        const tipo: TipoIngresso = temDireitoAMeia(pessoa) ? "meia" : "inteira";
        return {
            nome: pessoa.nome,
            poltrona: pessoa.poltrona,
            tipo,
            valor: valorPorTipo(tipo),
        };
    });

}

export function calcularTotal(ingressos: readonly Ingresso[]): number {
  const soma = ingressos.reduce((total, ingresso) => total + ingresso.valor, 0);
  return aplicarTaxa(0.1)(soma);
}