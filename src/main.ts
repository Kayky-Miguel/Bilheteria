import { Evento } from "./dominio.ts";
import { criarPagamentoFalso } from "./pagamento.ts";
import { criarBilheteria } from "./bilheteria.ts";
import { criarServidor } from "./servidor.ts";

const eventos = [
  new Evento(1, "Show de Rock", 80, 100),
  new Evento(2, "Peça de Teatro", 60, 50),
  new Evento(3, "Stand-up", 45.5, 30),
];

const pagar = criarPagamentoFalso({ latenciaMs: 80, taxaDeFalha: 0.1 });

const bilheteria = criarBilheteria({ eventos, pagar, limitePagamentoMs: 500 });

criarServidor(bilheteria).listen(3000, () => {
  console.log("Servidor no ar em http://localhost:3000");
});