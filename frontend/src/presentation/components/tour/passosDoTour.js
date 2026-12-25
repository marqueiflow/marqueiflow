// Passos dos tours do painel (Figma · Telas — Profissional · 6 a 6f; Desktop · 7 a 7f).
// alvo: o valor de data-tour do que fica iluminado (sem alvo = abertura no meio da tela).
// O tour só mostra os passos cujo alvo está na tela: no celular não há o calendário ao lado,
// na lista não há a grade. texto pode ser função do número de passos que vão aparecer.

/** Agenda vazia do primeiro dia. computador: "clique" e menu lateral. nome: primeiro nome. */
export function passosDoPrimeiroAcesso({ computador, nome }) {
  const toque = computador ? "Clique" : "Toque";
  return [
    {
      id: "boas-vindas",
      titulo: nome ? `Bem-vindo, ${nome}!` : "Bem-vindo!",
      texto: (n) =>
        `Sua agenda está pronta. Em ${n} passos rápidos a gente mostra onde fica cada coisa.`,
      botao: "Começar",
    },
    {
      id: "link",
      alvo: "link",
      titulo: "Este é o seu link",
      texto:
        "Mande para os clientes. Eles escolhem o horário sozinhos, sem baixar nada e sem criar conta.",
    },
    {
      id: "criar",
      alvo: "criar",
      raio: "50%",
      titulo: "Marcar e bloquear",
      texto: `Cliente ligou ou mandou mensagem? ${toque} no + para marcar por ele. Também dá para bloquear um horário.`,
    },
    {
      id: "avisos",
      alvo: "avisos",
      raio: "50%",
      titulo: "Avisos de agendamento",
      texto: computador
        ? "Quando alguém agenda, remarca ou cancela, aparece aqui. Para divulgar, use Compartilhar agenda no canto da tela."
        : "Quando alguém agenda, remarca ou cancela, aparece aqui. Ao lado, o botão de compartilhar a agenda.",
    },
    {
      id: "abas",
      alvo: "abas",
      titulo: computador ? "Tudo no menu" : "Tudo a um toque",
      texto:
        "Clientes guarda quem já veio. Resumo mostra quanto você fez no mês. WhatsApp tem as mensagens prontas. Ajustes tem serviços e horários.",
    },
    {
      id: "passos",
      alvo: "passos",
      titulo: "Comece por aqui",
      texto:
        "Siga os primeiros passos para receber seus primeiros clientes. Dá para rever este tour em Ajustes › Ajuda.",
      botao: "Começar a usar",
      semPular: true,
    },
  ];
}

/** Agenda do dia com horários: como mexer nela. */
export function passosDaAgenda({ computador }) {
  return [
    {
      id: "abertura",
      titulo: "Sua agenda começou a encher",
      texto: (n) => `Chegaram os primeiros horários. Veja em ${n} passos como mexer na agenda.`,
      botao: "Começar",
    },
    {
      id: "visao",
      alvo: "visao",
      titulo: "Dia, semana ou mês",
      texto: "Troque a visão para planejar. No mês, os pontinhos mostram os dias que têm horário.",
    },
    {
      id: "modo",
      alvo: "modo",
      titulo: "Lista ou calendário",
      texto:
        "No calendário, os horários ficam na linha do tempo. Na lista, um embaixo do outro, com os horários livres.",
    },
    {
      id: "resumo",
      alvo: "resumo-dia",
      raio: 10,
      titulo: "O dia num relance",
      texto: "Quantos atendimentos, quanto deve entrar e quantos sinais ainda faltam receber.",
    },
    {
      id: "horario",
      alvo: "horario",
      raio: 10,
      titulo: computador ? "Clique num horário" : "Toque num horário",
      texto: computador
        ? "Abre os detalhes do cliente: marcar se foi atendido ou faltou, confirmar o sinal, mandar lembrete, remarcar ou cancelar. Cada coluna é um profissional."
        : "Abre os detalhes do cliente: marcar se foi atendido ou faltou, confirmar o sinal, mandar lembrete, remarcar ou cancelar.",
    },
    {
      id: "agora",
      alvo: "agora",
      raio: 10,
      titulo: "A linha laranja é agora",
      texto: `Ela anda com o relógio. Passou o horário? ${computador ? "Clique" : "Toque"} no cliente e marque se ele foi atendido ou faltou.`,
    },
    {
      id: "calendario",
      alvo: "calendario",
      titulo: "Pule para qualquer dia",
      texto:
        "Clique num dia do calendário para abrir a agenda dele. Os pontinhos são dias com horário.",
    },
  ];
}

// Tours das outras abas: abrem só na primeira vez que a pessoa entra nela, sem abertura.
// A ordem é a da tela, de cima para baixo.

/** Aba Clientes. Sem clientes ainda, ficam só o cadastro e a busca. */
export function passosDeClientes({ computador }) {
  return [
    {
      id: "novo-cliente",
      alvo: "novo-cliente",
      raio: 18,
      titulo: "Cadastrar cliente",
      texto: "Cadastre quem marca por telefone ou chega sem agendar pelo link.",
    },
    {
      id: "buscar",
      alvo: "buscar-cliente",
      titulo: "Buscar e filtrar",
      texto:
        "Ache pelo nome ou WhatsApp. Em Sumidos ficam os clientes que não voltam há mais de 30 dias.",
    },
    {
      id: "sumidos",
      alvo: "chamar-sumidos",
      raio: 20,
      titulo: "Chame quem sumiu",
      texto: "Manda uma mensagem pronta no WhatsApp para os sumidos voltarem.",
    },
    {
      id: "ficha",
      alvo: "ficha-cliente",
      titulo: "Ficha do cliente",
      texto: `${computador ? "Clique" : "Toque"} para ver as visitas, quanto já gastou e as anotações, e falar com ele no WhatsApp.`,
    },
  ];
}

/** Aba Resumo (só o dono vê). */
export function passosDoResumo() {
  return [
    {
      id: "entradas",
      alvo: "entradas-saidas",
      titulo: "Entradas e saídas",
      texto: "Os atendimentos entram sozinhos. Anote vendas e gastos e veja quanto sobrou no mês.",
    },
    {
      id: "faturado",
      alvo: "faturado",
      titulo: "Quanto entrou",
      texto:
        "O faturado até hoje, comparado com o mesmo dia do mês passado. As setas no alto mostram outros meses.",
    },
    {
      id: "numeros",
      alvo: "numeros-mes",
      raio: 20,
      titulo: "Números do mês",
      texto:
        "Atendimentos, quantos clientes faltaram e o ticket médio: quanto cada um gasta, em média.",
    },
    {
      id: "dias",
      alvo: "dias-cheios",
      titulo: "Dias mais cheios",
      texto: "Veja os dias que lotam e os que sobram. Ajuda a escolher folgas e promoções.",
    },
  ];
}

/** Aba WhatsApp (só o dono vê): mensagens prontas, enviadas pelo WhatsApp da pessoa. */
export function passosDoWhatsApp({ computador }) {
  const toque = computador ? "Clique" : "Toque";
  return [
    {
      id: "para-enviar",
      alvo: "para-enviar",
      titulo: "Para enviar hoje",
      texto:
        "O MarqueiFlow escreve as confirmações e os lembretes do dia, com o horário e o link de cada cliente.",
    },
    {
      id: "enviar",
      alvo: "enviar",
      raio: 24,
      titulo: `${toque} em Enviar`,
      texto: "Abre o seu WhatsApp na conversa do cliente com a mensagem pronta. É só mandar.",
    },
    {
      id: "modelos",
      alvo: "modelos",
      titulo: "Do seu jeito",
      texto: `${toque} em Editar para mudar o texto de cada mensagem e quando o lembrete aparece.`,
    },
  ];
}

/** Aba Ajustes. dono: o profissional da equipe só tem o link, as folgas e a ajuda. */
export function passosDeAjustes({ computador, dono = true }) {
  return [
    {
      id: "link",
      alvo: "seu-link",
      raio: 20,
      titulo: "Seu link",
      texto: `O endereço que você manda para os clientes agendarem. ${computador ? "Clique" : "Toque"} no ícone para copiar.`,
    },
    {
      id: "atendimento",
      alvo: "atendimento",
      raio: 20,
      titulo: dono ? "Serviços e horários" : "Folgas e bloqueios",
      texto: dono
        ? "Mude preço e duração dos serviços, os dias que você atende e marque folgas."
        : "Marque suas folgas e bloqueie os horários em que você não atende.",
    },
    {
      id: "pagamento",
      alvo: "pagamento",
      raio: 20,
      titulo: "Pix e sinal",
      texto: "Sua chave Pix e quanto o cliente paga antes para garantir o horário.",
    },
    {
      id: "ajuda",
      alvo: "ajuda",
      raio: 20,
      titulo: "Ficou com dúvida?",
      texto: "Perguntas frequentes, suporte no WhatsApp e os tours para ver de novo.",
    },
  ];
}
