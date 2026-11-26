import * as tipos from "./tipos.ts";

export function direitoAMeia(pessoa: tipos.Pessoa): boolean {
    if (pessoa.idade >= 60 || pessoa.estudante || pessoa.pcd){
        return true;
    }
    else{
        return false;
    }

}