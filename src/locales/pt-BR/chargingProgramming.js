export default {
  'chargingProgramming.title': 'Programação de Carregamento Ferroviário',

  // #region modal add
  'chargingProgramming.add.title': 'Programar novo carregamento ferroviário',
  'chargingProgramming.add.success': 'Programação adicionada com sucesso',
  'chargingProgramming.add.error': 'Erro ao criar programação',

  'chargingProgramming.select.file.to.import':
    'Selecione uma arquivo para importar',
  'chargingProgramming.error.when.importing.wagons': 'Existem vagões com erro',
  'chargingProgramming.check.before.continuing': 'Verifique antes de continuar',
  'chargingProgramming.date.end.is.before.date.start':
    'A data final não pode ser menor que a data inicial',
  'chargingProgramming.date.start.is.after.date.end':
    'A data inicial não pode ser maior que a data final',
  'chargingProgramming.select.loading.sources':
    'Selecione as origens do carregamento',
  'chargingProgramming.headers.value.error':
    'Os seguintes cabeçalhos possuem dados incorretos',
  'chargingProgramming.enter.a.value': 'Informe um valor',
  'chargingProgramming.error.already.exists.train':
    'Já existe uma programação com este Código de Planejamento',
  'chargingProgramming.value.greater.than.wagons':
    'O valor não pode ser maior que quantidade de vagões',
  // #end region

  // #region modal update
  'chargingProgramming.update.title':
    'Editar Programação de carregamento ferroviário',
  'chargingProgramming.update.success': 'Programação alterada com sucesso',
  'chargingProgramming.update.error': 'Erro ao editar programação',
  // #end region

  // #region modal edit
  'chargingProgramming.edit.title': 'Editar vagão',
  'chargingProgramming.insert.value': 'Insira um valor',
  'chargingProgramming.conflict': 'Valor em conflito com outro registro',
  'chargingProgramming.range.max.less.than.range.min':
    'Range Max menor que Range Min',
  'chargingProgramming.range.min.greater.than.range.max':
    'Range Min maior que Range Max',
  'chargingProgramming.error.edit': 'Erro ao editar vagão',
  'chargingProgramming.success.edit': 'Vagão editado com sucesso',
  // #end region

  // #region Controles de programação
  'chargingProgramming.start.success': 'Programação iniciada com sucesso',
  'chargingProgramming.finish.success': 'Programação finalizada com sucesso',
  'chargingProgramming.canceled.success': 'Programação cancelada com sucesso',

  'chargingProgramming.start.error': 'Erro ao iniciar programação',
  'chargingProgramming.error.there.is.already.a.program.in.progress':
    'Já existe uma programação em andamento',
  'chargingProgramming.error.there.are.scheduled.wagons.that.are.in.use':
    'Alguns vagões desta programação já estão alocados em outras programações em execução.',
  'chargingProgramming.error.final.identification':
    'Identificador final da composição',
  'chargingProgramming.digits.that.the.final.identification.must.have':
    'O identificador final da composição deve ter {quantityDigits} dígitos',
  'chargingProgramming.error.enter.the.final.identification.to.finalize':
    'Insira o identificador final da composição para finalizar a programação',

  'chargingProgramming.scale.data.not.found':
    'Não foi possível localizar as informações de peso da balança para o identificador informado.',
  'chargingProgramming.wagons.not.found.in.scale.data':
    'As informações de peso referentes ao identificador informado não correspondem à esta programação.',
  'chargingProgramming.error.checking.final.identifier':
    'Houve um erro ao verificar o identificador final.',
  'chargingProgramming.finish.anyway': 'Deseja finalizar mesmo assim?',
  // #end region

  // #region controle
  'chargingProgramming.start': 'Iniciar',
  'chargingProgramming.finish': 'Finalizar',
  'chargingProgramming.cancel': 'Cancelar',
  'chargingProgramming.schedule': 'Programar',
  // #end region

  'chargingProgramming.start.charging': 'Iniciar Carregamento',
  'chargingProgramming.select.schedule': 'Selecione uma programação',
  'chargingProgramming.label.schedule': 'Programação de Carregamento',

  // #region confirmações
  'chargingProgramming.cancel.schedule':
    'Tem certeza que deseja cancelar a programação',
  'chargingProgramming.finish.schedule':
    'Tem certeza que deseja finalizar a programação',
  'chargingProgramming.start.schedule':
    'Tem certeza que deseja iniciar a programação',
  // #end region

  // #region label colunas
  'chargingProgramming.contamination': 'Contaminação',
  'chargingProgramming.schedule.code': 'Código de Planejamento',
  'chargingProgramming.number.of.wagons': 'Quantidade de Vagões',
  'chargingProgramming.number.of.adjusted.wagons':
    'Quantidade de Vagões Ajustado',
  'chargingProgramming.number.of.compositions': 'Quantidade de Locomotivas',
  'chargingProgramming.wagons.tb.minimum': 'Vagões TB Miníma',
  'chargingProgramming.label.train.type': 'Tipo Trem',
  'chargingProgramming.label.composition': 'Composição',
  'chargingProgramming.label.field.error': 'Linha com erro',
  'chargingProgramming.label.table': 'Tabela',
  'chargingProgramming.label.length': 'Comprimento',
  'chargingProgramming.label.tu.wagons': 'TU Vagões',
  'chargingProgramming.label.tare.wagons': 'Tara Vagões',
  'chargingProgramming.label.train.weight': 'Peso Trem',
  'chargingProgramming.label.table.capacity': 'Capacidade tabela',
  'chargingProgramming.label.train.resume': 'Resumo da Locomotiva',
  'chargingProgramming.label.repeated': 'repetido',
  // #end region

  // #region menu
  'menu.Basic.freightTerminal.controls.chargingProgramming':
    'Programação de Carregamento',
  // #end region menu
  'chargingProgramming.error.invalid.params': 'Parâmetros inválidos',
  'chargingProgramming.success.machine.allocated':
    'Máquina alocada com sucesso',
  'chargingProgramming.success.machine.deallocated':
    'Máquina desalocada com sucesso',
  'chargingProgramming.error.machine.not.has.occurrence.rail.operation':
    'Máquina não possui ocorrência de operação ferroviária',
  'chargingProgramming.error.machine.not.has.occurrence.rail.waiting':
    'Máquina não possui ocorrência de "Aguardando Atividade"',

  // #region Update Vagões
  'chargingProgramming.update.waggon.success': 'Vagão atualizado com sucesso',
  'chargingProgramming.update.waggon.error': 'Erro ao atualizar vagão',
  'chargingProgramming.error.invalid.param.VagaoID': 'Erro ao atualizar vagão',
  // #end region Update Vagões
}
