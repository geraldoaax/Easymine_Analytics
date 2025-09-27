export default {
  'operation.drawer.timeline': 'Timeline de Operação',
  'operation.drawer.title': 'Operação',
  'operation.label.equipment': 'Equipamento',
  'operation.label.task': 'Atividade',
  'operation.label.addDestination': 'Adicionar mais destinos / materiais',
  'operation.label.startDateAndTime': 'Data hora início',
  'operation.label.startHourmeter': 'Horímetro Inicial',
  'operation.label.observation': 'Observação',
  'operation.label.source': 'Origem',
  'operation.label.button.Add': 'Adicionar',
  'operation.label.button.Update': 'Atualizar',
  'operation.question.deallocate':
    'Tem certeza que deseja deslocar o equipamento?',
  'operation.yes': 'Sim',
  'operation.no': 'Não',
  'operation.deallocate': 'Desalocar',
  'operation.occurence': 'Ocorrências',
  'operation.noActivity': 'SEM ATIVIDADE',
  'operation.loadMessage': 'Todos os itens foram carregados',
  'operation.info.dmt':
    'Distância Cheio (m) planejado - Informação inserida no cadastro de atividade. Distância Cheio (m) executado - considera a média móvel dos ciclos do turno atual.',
  'operation.info.mass':
    'Massa Planejada (toneladas) - Informação inserida no cadastro de origem. Massa Movimentada (toneladas) - Soma da massa movimentada de todas as viagens da origem. Massa Restante (toneladas) - Quantidade restante a ser movimentada na origem. Fórmula: Massa Restante = Massa Movimentada - Massa Planejada.',
  'operation.info.cycle':
    'Tempo de Ciclo (hh:mm:ss) - Considera a média móvel dos ciclos do turno atual da atividade.',
  'operation.info.cycleTime':
    'Tempo de Carregamento Máquina de Carga (hh:mm:ss) - Considera a média móvel dos últimos carregamentos.',
  'operation.info.machineHo':
    'Ociosidade máquina Oc (%) - considera os apontamentos realizados para a máquina de carga. Sendo eles: SUMHT - Soma de todas as horas trabalhadas. SUMHTEF - Soma de todas as horas trabalhadas efetivas. Fórmula: Oc = ((SUMHT-SUMHTEF)/SUMHT)*100%. Obs.: Caso ocorra ocorrência da categoria de tempo HM todos os dados anteriores a está ocorrência serão descartados do cálculo.',
  'operation.info.dmtEmpty':
    'Distância Vazio (metros) - considera a média móvel dos últimos 10 ciclos da atividade.',
  // 'operation.info.dmtEmpty':
  // 'Distância Vazio (m) planejado - Informação inserida no cadastro de atividade. Distância Vazio (m) executado - considera a média móvel dos ciclos do turno atual.',
  'operation.observation.title': 'Observação',
  'operation.title.teams': 'Turmas',
  'operation.title.shifts': 'Turnos',
  'operation.title.ValidityOfShifts': 'Turnos de Vigência',
  'operation.title.frontsLocalGroups': 'Frentes Grupos Locais',
  'operation.title.frontsType': 'Frentes Tipos',
  'operation.title.companyCostCenter': 'Centro de Custos(Empresa)',
  'operation.title.productionTypeCostCenter':
    'Centro de Custos (Tipo Produção)',
  'operation.title.activity': 'Atividades',
  'operation.title.activitySituation': 'Situação da Atividade',
  'operation.title.userSector': 'Setor',

  'operation.observation.result.sucess': 'Observação atualizada',
  'operation.observation.result.error': 'Erro ao atualizar observação',
  'operation.observation.required': 'É necessário entrar com uma observação!',

  'operation.column.ID': 'ID',
  'operation.column.description': 'Descrição',
  'operation.column.dateStart': 'Data Início',
  'operation.column.dateEnd': 'Data Fim',
  'operation.column.active': 'Ativo',
  'operation.column.hourStart': 'Hora Início',
  'operation.column.hourEnd': 'Hora Fim',
  'operation.column.term': 'Vigência',
  'operation.column.userRegister': 'Usuário Cadastro',
  'operation.column.registerDate': 'Data Cadastro',

  // Vigência de Turnos
  'ValidityOfShifts.add.title': 'Adicionar Vigência Turno',
  'ValidityOfShifts.update.title': 'Atualizar Vigência Turno',
  'ValidityOfShifts.label.inactive': 'Inativo',
  'ValidityOfShifts.label.active': 'Ativo',
  'ValidityOfShifts.label.description': 'Descrição',
  'ValidityOfShifts.label.dateStart': 'Data Início',
  'ValidityOfShifts.label.dateEnd': 'Data Fim',
  'ValidityOfShifts.label.userRegister': 'Usuário Cadastro',
  'ValidityOfShifts.label.registerDate': 'Data Cadastro',
  'ValidityOfShifts.label.lastEditDate': 'Data Alteração',

  'ValidityOfShifts.placeholder.dateStart': 'Data Início',
  'ValidityOfShifts.placeholder.dateEnd': 'Data Fim',

  'ValidityOfShifts.active.validation': 'Entre com uma opção',
  'ValidityOfShifts.description.validation': 'Entre com a descrição',
  'ValidityOfShifts.dateStart.validation': 'Entre com a Data de início',
  'ValidityOfShifts.dateEnd.validation': 'Entre com a Data de Fim',

  'ValidityOfShifts.add.success': 'Vigência turno adicionada com sucesso',
  'ValidityOfShifts.add.error': 'Não foi possível adicionar Vigência turno',
  'ValidityOfShifts.update.success': 'Vigência turno atualizada com sucesso',
  'ValidityOfShifts.update.error': 'Não foi possível atualizar Vigência turno',

  'ValidityOfShifts.button.search': 'Buscar',
  'ValidityOfShifts.button.clean': 'Limpar',

  // Turnos
  'shifts.add.title': 'Adicionar Turno',
  'shifts.update.title': 'Atualizar Turno',
  'shifts.label.inactive': 'Inativo',
  'shifts.label.active': 'Ativo',
  'shifts.label.description': 'Descrição',
  'shifts.label.hourStart': 'Hora Início',
  'shifts.label.hourEnd': 'Hora Fim',
  'shifts.label.initials': 'Sigla',
  'shifts.label.term': 'Vigência',
  'shifts.label.hoursHorizons': 'Horas Horizontes',

  'shifts.placeholder.hourStart': 'Hora Início',
  'shifts.placeholder.hourEnd': 'Hora Fim',

  'shifts.active.validation': 'Entre com uma opção',
  'shifts.description.validation': 'Entre com a descrição',
  'shifts.hourStart.validation': 'Entre com a Hora de início',
  'shifts.hourEnd.validation': 'Entre com a Hora de Fim',
  'shifts.initials.validation': 'Entre com a Sigla',
  'shifts.hoursHorizons.validation': 'Entre com as horas Horizontes',
  'shifts.term.validation': 'Entre com a vigência',

  'shifts.add.success': 'Turno adicionado com sucesso',
  'shifts.add.error': 'Não foi possível adicionar o Turno',
  'shifts.update.success': 'Turno atualizado com sucesso',
  'shifts.update.error': 'Não foi possível atualizar o Turno',

  'shifts.button.search': 'Buscar',
  'shifts.button.clean': 'Limpar',
  'shifts.help.breakDay':
    'Atenção na quebra de dia (quando hora fim for menor que hora inicio)',

  // Turma
  'team.column.ID': 'ID',
  'team.column.initials': 'Sigla',
  'team.column.description': 'Descrição',
  'team.column.dateRegister': 'Data Cadastro',
  'team.column.userRegister': 'Usuário Cadastro',
  'team.column.active': 'Ativo',

  'team.add.title': 'Adicionar Turma',
  'team.update.title': 'Atualizar Turma',
  'team.label.inactive': 'Inativo',
  'team.label.active': 'Ativo',
  'team.label.ID': 'ID',
  'team.label.initials': 'Sigla',
  'team.label.description': 'Descrição',
  'team.label.dateRegister': 'Data Cadastro',
  'team.label.userRegister': 'Usuário Cadastro',

  'team.initials.validation': 'Entre com a Sigla',
  'team.description.validation': 'Entre com a descrição',
  'team.active.validation': 'Entre com uma opção',

  'team.add.success': 'Turma adicionada com sucesso',
  'team.add.error': 'Não foi possível adicionar a Turma',
  'team.update.success': 'Turma atualizada com sucesso',
  'team.update.error': 'Não foi possível atualizar a Turma',

  'team.button.search': 'Buscar',
  'team.button.clean': 'Limpar',

  'operation.add.success': 'Operação adicionada com sucesso.',
  'operation.update.success': 'Operação alterada com sucesso.',
  'operation.add.error': 'Não foi possível adicionar a operação.',

  // #region  warning
  'operation.update.warning':
    'Não é permitido alterar a operação atual, faça pela tela de fluxo.',
  // #endregion
  // Frentes Grupos Locais
  'frontsLocalGroups.column.ID': 'ID',
  'frontsLocalGroups.column.description': 'Descrição',
  'frontsLocalGroups.column.active': 'Ativo',
  'frontsLocalGroups.column.dateRegister': 'Data Cadastro',
  'frontsLocalGroups.column.userRegister': 'Usuário Cadastro',

  'frontsLocalGroups.add.title': 'Adicionar Frente Grupo Local',
  'frontsLocalGroups.update.title': 'Atualizar Frente Grupo Local',
  'frontsLocalGroups.label.ID': 'ID',
  'frontsLocalGroups.label.description': 'Descrição',
  'frontsLocalGroups.label.active': 'Ativo',
  'frontsLocalGroups.label.inactive': 'Inativo',
  'frontsLocalGroups.label.dateRegister': 'Data Cadastro',
  'frontsLocalGroups.label.userRegister': 'Usuário Cadastro',

  'frontsLocalGroups.description.validation': 'Entre com a descrição',
  'frontsLocalGroups.active.validation': 'Selecione uma opção',

  'frontsLocalGroups.add.success': 'Frente Grupo Local adicionada com sucesso',
  'frontsLocalGroups.add.error':
    'Não foi possível adicionar Frente Grupo Local',
  'frontsLocalGroups.update.success':
    'Frente Grupo Local atualizada com sucesso',
  'frontsLocalGroups.update.error':
    'Não foi possível atualizar a Frente Grupo Local',

  'frontsLocalGroups.button.search': 'Buscar',
  'frontsLocalGroups.button.clean': 'Limpar',

  // Frentes Tipos
  'frontsType.column.ID': 'ID',
  'frontsType.column.description': 'Descrição',
  'frontsType.column.active': 'Ativo',
  'frontsType.column.dateRegister': 'Data Cadastro',
  'frontsType.column.userRegister': 'Usuário Cadastro',

  'frontsType.add.title': 'Adicionar Frente Tipo',
  'frontsType.update.title': 'Atualizar Frente Tipo',
  'frontsType.label.ID': 'ID',
  'frontsType.label.description': 'Descrição',
  'frontsType.label.active': 'Ativo',
  'frontsType.label.inactive': 'Inativo',
  'frontsType.label.dateRegister': 'Data Cadastro',
  'frontsType.label.userRegister': 'Usuário Cadastro',

  'frontsType.description.validation': 'Entre com a descrição',
  'frontsType.active.validation': 'Selecione uma opção',

  'frontsType.add.success': 'Frente Tipo adicionada com sucesso',
  'frontsType.add.error': 'Não foi possível adicionar Frente Tipo',
  'frontsType.update.success': 'Frente Tipo atualizada com sucesso',
  'frontsType.update.error': 'Não foi possível atualizar a Frente Tipo',

  'frontsType.button.search': 'Buscar',
  'frontsType.button.clean': 'Limpar',

  // Centro de Custo da Empresa
  'companyCostCenter.column.ID': 'ID',
  'companyCostCenter.column.description': 'Descrição',
  'companyCostCenter.column.active': 'Ativo',
  'companyCostCenter.column.dateRegister': 'Data Cadastro',
  'companyCostCenter.column.userRegister': 'Usuário Cadastro',

  'companyCostCenter.add.title': 'Adicionar Centro de Custo',
  'companyCostCenter.update.title': 'Atualizar Centro de Custo',
  'companyCostCenter.label.ID': 'ID',
  'companyCostCenter.label.description': 'Descrição',
  'companyCostCenter.label.active': 'Ativo',
  'companyCostCenter.label.inactive': 'Inativo',
  'companyCostCenter.label.dateRegister': 'Data Cadastro',
  'companyCostCenter.label.userRegister': 'Usuário Cadastro',

  'companyCostCenter.description.validation': 'Entre com a descrição',
  'companyCostCenter.active.validation': 'Selecione uma opção',

  'companyCostCenter.add.success': 'Centro de Custo adicionado com sucesso',
  'companyCostCenter.add.error': 'Não foi possível adicionar Centro de Custo',
  'companyCostCenter.update.success': 'Centro de Custo atualizado com sucesso',
  'companyCostCenter.update.error':
    'Não foi possível atualizar a Centro de Custo',

  'companyCostCenter.button.search': 'Buscar',
  'companyCostCenter.button.clean': 'Limpar',

  // Centro de Custo Tipo Produção
  'productionTypeCostCenter.column.ID': 'ID',
  'productionTypeCostCenter.column.description': 'Descrição',
  'productionTypeCostCenter.column.active': 'Ativo',
  'productionTypeCostCenter.column.dateRegister': 'Data Cadastro',
  'productionTypeCostCenter.column.userRegister': 'Usuário Cadastro',

  'productionTypeCostCenter.add.title':
    'Adicionar Centro de Custo Tipo Produção',
  'productionTypeCostCenter.update.title':
    'Atualizar Centro de Custo Tipo Produção',
  'productionTypeCostCenter.label.ID': 'ID',
  'productionTypeCostCenter.label.description': 'Descrição',
  'productionTypeCostCenter.label.active': 'ATIVO',
  'productionTypeCostCenter.label.inactive': 'INATIVO',
  'productionTypeCostCenter.label.dateRegister': 'Data Cadastro',
  'productionTypeCostCenter.label.userRegister': 'Usuário Cadastro',

  'productionTypeCostCenter.description.validation': 'Entre com a descrição',
  'productionTypeCostCenter.active.validation': 'Selecione uma opção',

  'productionTypeCostCenter.add.success':
    'Centro de Custo Tipo Produção adicionada com sucesso',
  'productionTypeCostCenter.add.error':
    'Não foi possível adicionar Centro de Custo Tipo Produção',
  'productionTypeCostCenter.update.success':
    'Centro de Custo Tipo Producão atualizada com sucesso',
  'productionTypeCostCenter.update.error':
    'Não foi possível atualizar a Centro de Custo Tipo Producão',

  'productionTypeCostCenter.button.search': 'Buscar',
  'productionTypeCostCenter.button.clean': 'Limpar',

  // Atividade
  'activity.column.ID': 'ID',
  'activity.column.costCenterRating': 'Centro de Custo Classificação',
  'activity.column.code': 'Código',
  'activity.column.description': 'Descrição',
  'activity.column.equipment': 'Equipamento',
  'activity.column.source': 'Origem',
  'activity.column.destiny': 'Destino',
  'activity.column.material': 'Material',
  'activity.column.situation': 'Situação',
  'activity.column.journeyDistance': 'Distância do Trajeto',
  'activity.column.emptyDistance': 'Distância Vazio (m)',
  'activity.column.fullDistance': 'Distância Cheio (m)',
  'activity.column.totalDistance': 'Distância Total (m)',
  'activity.column.dateRegister': 'Data Cadastro',
  'activity.column.userRegister': 'Usuário Cadastro',

  'activity.options.active': 'ATIVA',
  'activity.options.finished': 'FINALIZADO',

  'activity.add.title': 'Adicionar Atividade',
  'activity.update.title': 'Atualizar Atividade',
  'activity.label.type': 'Tipo',
  'activity.label.costCenterRating': 'Centro de Custo Classificação',
  'activity.label.code': 'Código',
  'activity.label.description': 'Descrição',
  'activity.label.source': 'Origem',
  'activity.label.destiny': 'Destino',
  'activity.label.situation': 'Situação',
  'activity.label.journeyDistance': 'Distância do Trajeto',
  'activity.label.startDate': 'Data Início',
  'activity.label.endDate': 'Data Fim',

  'activity.type.validation': 'Entre com o tipo',
  'activity.costCenterRating.validation':
    'Entre com o Centro de Custo Classificação',
  'activity.code.validation': 'Entre com o Código',
  'activity.description.validation': 'Entre com a Descrição',
  'activity.source.validation': 'Entre com a Origem',
  'activity.destiny.validation': 'Entre com o Destino',
  'activity.optional.destinies':
    'Destinos Opcionais, deixe em branco caso não seja necessário',
  'activity.situation.validation': 'Entre com a Situação',
  'activity.journeyDistance.validation': 'Entre com Distância do Trajeto',
  'activity.startDate.validation': 'Entre com a Data Início',
  'activity.endDate.validation': 'Entre com a Data Fim',

  'activity.add.success': 'Atividade adicionada com sucesso',
  'activity.add.error': 'Não foi possível adicionar Atividade',
  'activity.update.success': 'Atividade atualizada com sucesso',
  'activity.update.error': 'Não foi possível atualizar a Atividade',
  'activity.finalize.error':
    'Não foi possível finalizar a Atividade devido ao(s) equipamento(s) alocado(s)',

  'activity.button.search': 'Buscar',
  'activity.button.clean': 'Limpar',
  'activity.allocated.title': 'Alocar equipamentos',

  //#region Resumo Operacional
  'operation.summary.title': 'Resumo Operacional',
  'operation.summary.equipmentLoading': 'Tag Carga',
  'operation.summary.origin': 'Origem',
  'operation.summary.destiny': 'Destino',
  'operation.summary.countEquipments': 'Quantidade caminhões',
  'operation.summary.tagsEquipments': 'Tag',
  'operation.summary.quantityCharge': 'Frota carga',
  'operation.summary.quantityTransport': 'Frota Transporte',
  'operation.summary.inactivity': 'Em atividade',
  'operation.summary.qtdInActivity': 'Quantidade em atividade',
  'operation.summary.noactivity': 'Sem atividade',
  'operation.summary.qtdNoActivity': 'Quantidade sem atividade',
  'operation.summary.typeMaterial': 'Material',
  'operation.summary.fleet': 'Frota',
  'operation.summary.equipmentType': 'Tipo de Equipamento',
  'operation.summary.workHours': 'Horas Trabalhadas',
  'operation.summary.amoutWorkHours': 'Quantidade HT',
  'operation.summary.idleHours': 'Horas Ociosas',
  'operation.summary.amoutIdleHours': 'Quantidade HO',
  'operation.summary.maintenance': 'Horas de Manutenção',
  'operation.summary.amoutMaintenance': 'Quantidade HM',
  'operation.summary.othersCategory': 'Demais Categorias',
  'operation.summary.amoutOthersCategory': 'Quantidade Demais Categorias',
  'operation.summary.HNACategory': 'Horas Ociosas Não Planejadas',
  'operation.summary.amountHNACategory': 'Quantidade HNA',
  'operation.summary.amountEquipments': 'Total de Equipamentos',
  'operation.summary.tagTransport': 'Tag Transporte',
  'operation.summary.quantity': 'Quant.',
  'operation.summary.timeCategory': 'Categoria de Tempo',
  'operation.summary.occurrence': 'Ocorrência',
  'operation.summary.tags': 'Tags',
  'operation.summary.equipmentQuantity': 'Quantidade de Equipamentos',
  'operation.summary.noActivity': 'Sem Atividade',
  'operation.alert.msg':
    'O Equipamento {Tag} operado por {Operador}, assumiu a atividade "{Atividade}" em {DataInicio}',
  'operation.alert.title': 'Alerta de troca de atividade pelo embarcado',
  'operation.fatigue.alert.title': 'Alerta de fadiga',
  'operation.fatigue.alert.msg':
    'O equipamento {Tag} operado por {Operador} ativou a ocorrência {Descricao}, ativando o botão de fadiga em {DataInicio}.',
  'operation.occurrence.alert.title': 'Alerta de omissão de operador',
  'operation.occurrence.alert.msg':
    'O Equipamento {Tag}, operado por {Operador}, assumiu a ocorrência {Descricao}, em {DataHoraInicio}',
  'occurrence.label.unloadOccurrenceId': 'Ocorrência de descarga',
  'occurrence.unloadOccurrenceId.validation':
    'Selecione uma ocorrência de descarga',
  'occurrence.label.loadOccurrenceId': 'Ocorrência de carga',
  'occurrence.loadOccurrenceId.validation': 'Selecione uma ocorrência de carga',
  //#endregion Resumo Operacional
}
