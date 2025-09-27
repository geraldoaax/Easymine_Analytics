export default {
  'maintenance.corretive': 'Manutenção corretiva',
  'maintenance.preventive': 'Manutenção preventiva',
  'maintenance.breakdown': 'Detalhamento',
  'maintenance.observation': 'Observações',
  'maintenance.release': 'Liberação',
  'maintenance.inclusion': 'Adicionar',
  'maintenance.placeholder.FailureClass': 'Selecione uma classe de falha',
  'maintenance.placeholder.Maintenanceitem': 'Selecione um item',
  'maintenance.select.Reason': 'Selecione um motivo',
  'maintenance.select.Order': 'Selecione uma ordem',
  'maintenance.detailed.item': 'Item Detalhado',
  'maintenance.detailed.item.fail.class': 'Classe de falha / Item Detalhado',
  'maintenance.detailed.reason': 'Razão (motivo)',
  'maintenance.detailed.order': 'Ordem',
  'maintenance.detailed.data': 'Data',
  'maintenance.add.success': 'Manutenção adicionada com sucesso',
  'maintenance.error.release.WithoutOccurrence':
    'Não existe ocorrência do tipo Equipamento liberado cadastrada para o tipo deste equipamento!',
  'maintenance.error.not.allocated.activity':
    'Equipamento não está alocado em uma atividade!',
  'maintenance.error.not.possible.insert.details':
    'Não foi possível realizar a inserção do detalhamento!',
  'maintenance.validation.detailing-before-maintenance':
    'Não permitido! A data do detalhamento é menor que a data inicio da manutenção.',
  'maintenance.validation.detailing-after-now':
    'Não permitido! A data do detalhamento é maior que a data atual do servidor.',
  'maintenance.validation.detailing-repeat-maintenance':
    'Não permitido! A data do detalhamento ja existe.',
  'maintenance.it_is_in': 'Está em manutenção.',
  'maintenance.it_is_released': 'Está liberado.',
  'maintenance.needs_detailment': 'Manutenção precisa de detalhamento',

  // Conformidades
  // Select Urgência
  'conformity.urgency.select.low': 'Baixa',
  'conformity.urgency.select.medium': 'Média',
  'conformity.urgency.select.high': 'Alta',

  'conformity.title': 'Conformidades',
  'conformity.column.ID': 'ID',
  'conformity.column.description': 'Descrição',
  'conformity.column.dateRegister': 'Data Cadastro',
  'conformity.column.userRegister': 'Usuário Cadastro',
  'conformity.column.active': 'Ativo',
  'conformity.column.urgency': 'Urgência',

  'conformity.add.title': 'Adicionar Conformidade',
  'conformity.update.title': 'Atualizar Conformidade',
  'conformity.label.inactive': 'Inativo',
  'conformity.label.active': 'Ativo',
  'conformity.label.ID': 'ID',
  'conformity.label.urgency': 'Urgência',
  'conformity.label.description': 'Descrição',
  'conformity.label.dateRegister': 'Data Cadastro',
  'conformity.label.userRegister': 'Usuário Cadastro',

  'conformity.description.validation': 'Entre com a descrição',
  'conformity.urgency.validation': 'Entre com a urgência',
  'conformity.active.validation': 'Entre com uma opção',

  'conformity.add.success': 'Conformidade adicionada com sucesso',
  'conformity.add.error': 'Não foi possível adicionar a Conformidade',
  'conformity.update.success': 'Conformidade atualizada com sucesso',
  'conformity.update.error': 'Não foi possível atualizar a Conformidade',

  'conformity.button.search': 'Buscar',
  'conformity.button.clean': 'Limpar',

  // Itens Checklist
  // Select CheckList Type
  'checklistItems.select.checklistEquipment': 'CheckList Equipamento',
  'checklistItems.select.checklistTrain': 'CheckList Comboio',

  'checklistItems.title': 'Itens Checklist',
  'checklistItems.column.ID': 'ID',
  'checklistItems.column.description': 'Descrição',
  'checklistItems.column.equipmentType': 'Equipamento Tipo',
  'checklistItems.column.dateRegister': 'Data Cadastro',
  'checklistItems.column.userRegister': 'Usuário Cadastro',
  'checklistItems.column.type': 'Tipo',
  'checklistItems.column.makeOperationUnviable': 'Inviabiliza Operação',
  'checklistItems.column.makeOperationUnviableOccurrence':
    'Ocorrência ao Inviabilizar Operação',
  'checklistItems.column.active': 'Ativo',

  'checklistItems.add.title': 'Adicionar Item Checklist',
  'checklistItems.update.title': 'Atualizar Item Checklist',
  'checklistItems.label.inactive': 'Inativo',
  'checklistItems.label.active': 'Ativo',
  'checklistItems.label.yes': 'Sim',
  'checklistItems.label.no': 'Não',
  'checklistItems.label.ID': 'ID',
  'checklistItems.label.description': 'Descrição',
  'checklistItems.label.equipmentType': 'Tipo de Equipamento',
  'checklistItems.label.makeOperationUnviable': 'Inviabiliza operação',
  'checklistItems.label.type': 'Tipo',
  'checklistItems.label.dateRegister': 'Data Cadastro',
  'checklistItems.label.userRegister': 'Usuário Cadastro',
  'checklistItems.label.InviabilizaOperacaoOcorrencia':
    'Ocorrência ao inviabilizar operação',

  'checklistItems.description.validation': 'Entre com a descrição',
  'checklistItems.equipment.validation': 'Selecione uma opção',
  'checklistItems.equipmentType.validation':
    'Selecione um Tipo de Equipamento.',
  'checklistItems.active.validation': 'Selecione uma opção',
  'checklistItems.makeOperationUnviable.validation': 'Selecione uma opção',
  'checklistItems.type.validation': 'Selecione uma opção',

  'checklistItems.add.success': 'Item Checklist adicionado com sucesso',
  'checklistItems.add.error': 'Não foi possível adicionar Item Checklist',
  'checklistItems.add.errorUnique':
    'Descrição já cadastrada para equipamento selecionado',
  'checklistItems.update.success': 'Item Checklist atualizado com sucesso',
  'checklistItems.update.error': 'Não foi possível atualizar Item Checklist',
  'checklistItems.update.nothing.changes': 'Não há alterações para salvar',

  'checklistItems.button.search': 'Buscar',
  'checklistItems.button.clean': 'Limpar',

  'checklistItems.label.checkListType': 'CheckList Tipo',
  'checkListsItens.select.checklisttype': 'Selecione o Tipo de Checklist',
  'checklistItems.checkListType.validation':
    'Favor selecionar um tipo de Checklist',
  'validator.type.invalid.checklistItems':
    'Favor selecionar um tipo de Checklist',
  'checklistItems.column.checklistTrain': 'Checklist Comboio',
  'checklistItems.label.checklistEquipment': 'Checklist Equipamento',

  // Motivos Manutenção
  'maintenanceReason.title': 'Motivos Manutenção',
  'maintenanceReason.column.ID': 'ID',
  'maintenanceReason.column.integrationCode': 'Cód Sap',
  'maintenanceReason.column.description': 'Descrição',
  'maintenanceReason.column.dateRegister': 'Data Cadastro',
  'maintenanceReason.column.userRegister': 'Usuário Cadastro',
  'maintenanceReason.column.active': 'Ativo',
  'maintenanceReason.column.input': 'Input',

  'maintenanceReason.add.title': 'Adicionar Motivo Manutenção',
  'maintenanceReason.update.title': 'Atualizar Motivo Manutenção',
  'maintenanceReason.label.inactive': 'Inativo',
  'maintenanceReason.label.active': 'Ativo',
  'maintenanceReason.label.yes': 'Sim',
  'maintenanceReason.label.no': 'Não',
  'maintenanceReason.label.ID': 'ID',
  'maintenanceReason.label.description': 'Descrição',
  'maintenanceReason.label.integrationCode': 'Cód Sap',
  'maintenanceReason.label.input': 'Input',
  'maintenanceReason.label.dateRegister': 'Data Cadastro',
  'maintenanceReason.label.userRegister': 'Usuário Cadastro',

  'maintenanceReason.description.validation': 'Entre com a descrição',
  'maintenanceReason.active.validation': 'Selecione uma opção',
  'maintenanceReason.input.validation': 'Selecione uma opção',
  'maintenanceReason.integrationCode.validation': 'Entre com o código',

  'maintenanceReason.add.success': 'Motivo Manuntenção adicionado com sucesso',
  'maintenanceReason.add.error':
    'Não foi possível adicionar Motivo Manuntenção',
  'maintenanceReason.update.success':
    'Motivo Manuntenção atualizado com sucesso',
  'maintenanceReason.update.error':
    'Não foi possível atualizar Motivo Manuntenção',

  'maintenanceReason.button.search': 'Buscar',
  'maintenanceReason.button.clean': 'Limpar',

  // Lançamento de Checklist
  'checklistRelease.title': 'Lançamento de Checklist',
  'checklistRelease.column.ID': 'ID',
  'checklistRelease.column.description': 'Descrição',
  'checklistRelease.column.equipmentType': 'Tipo Equipamento',
  'checklistRelease.column.tag': 'Tag',
  'checklistRelease.column.operator': 'Operador',
  'checklistRelease.column.checklist': 'Checklist',
  'checklistRelease.column.situation': 'Situação',
  'checklistRelease.column.date': 'Data',
  'checklistRelease.column.initialConferenceDate': 'Data Conferência Inicial',
  'checklistRelease.column.finalConferenceDate': 'Data Conferência Final',
  'checklistRelease.column.dateRegister': 'Data Cadastro',
  'checklistRelease.column.userRegister': 'Usuário Cadastro',
  'checklistRelease.column.downloadChecklist': 'Baixa',

  'checklistRelease.add.title': 'Adicionar Checklist Lançamento',
  'checklistRelease.update.title': 'Atualizar Checklist Lançamento',
  'checklistRelease.label.ID': 'ID',
  'checklistRelease.label.description': 'Descrição',
  'checklistRelease.label.equipmentType': 'Tipo Equipamento',
  'checklistRelease.label.operator': 'Operador',
  'checklistRelease.label.dateTime': 'Data Hora',
  'checklistRelease.label.equipment': 'Equipamento',
  'checklistRelease.label.progressBar': 'Progresso de Inserção',
  'checklistRelease.label.progressBarUpdate': 'Progresso de Atualização',

  'checklistRelease.description.validation': 'Entre com a descrição',
  'checklistRelease.equipment.validation': 'Entre com o equipamento',
  'checklistRelease.equipmentType.validation': 'Entre com o tipo equipamento',
  'checklistRelease.operator.validation': 'Entre com o operador',
  'checklistRelease.date.validation': 'A data indicada está no futuro.',
  'checklistRelease.dateTime.validation':
    'Entre com a Data do Lançamento de Checklist',

  'checklistRelease.add.success':
    'Checklist Lançamentos adicionado com sucesso',
  'checklistRelease.add.error':
    'Não foi possível adicionar Checklist Lançamento',
  'checklistRelease.update.success':
    'Checklist Lançamento atualizado com sucesso',
  'checklistRelease.update.error':
    'Não foi possível atualizar Checklist Lançamento',

  'checklistRelease.button.search': 'Buscar',
  'checklistRelease.button.clean': 'Limpar',

  // Classes de falha
  'failureClass.title': 'Classes de Falha',
  'failureClass.column.ID': 'ID',
  'failureClass.column.codSap': 'Cod Sap',
  'failureClass.column.description': 'Descrição',
  'failureClass.column.active': 'Ativo',
  'failureClass.column.input': 'Input',
  'failureClass.column.dateRegister': 'Data Cadastro',
  'failureClass.column.userRegister': 'Usuário Cadastro',

  'failureClass.add.title': 'Adicionar Classe de Falha',
  'failureClass.update.title': 'Atualizar Classe de Falha',
  'failureClass.label.ID': 'ID',
  'failureClass.label.description': 'Descrição',
  'failureClass.label.codSap': 'Cod Sap',
  'failureClass.label.input': 'Input',
  'failureClass.label.active': 'Ativo',
  'failureClass.label.inactive': 'Inativo',

  'failureClass.description.validation': 'Entre com a descrição',
  'failureClass.categoryTime.validation': 'Entre com a categoria de tempo',
  'failureClass.active.validation': 'Selecione uma opção',
  'failureClass.codSap.validation': 'Entre com o Cod Sap',
  'failureClass.input.validation': 'Entre com o input',

  'failureClass.add.success': 'Classe de Falha adicionada com sucesso',
  'failureClass.add.error': 'Não foi possível adicionar Classe de Falha',
  'failureClass.add.errorUnique':
    'Não foi possível adicionar Classe de Falha, descrição já cadastrado para a categoria de tempo selecionada',
  'failureClass.update.success': 'Classe de Falha atualizada com sucesso',
  'failureClass.update.error': 'Não foi possível atualizar Classe de Falha',
  'failureClass.update.errorUnique':
    'Descrição já cadastrada para categoria de tempo selecionada',
  'failureClass.unique':
    'Descrição já cadastrada para categoria de tempo selecionada',

  'failureClass.updateWithoutDescription.success': 'Classe de falha atualizada',

  'failureClass.button.search': 'Buscar',
  'failureClass.button.clean': 'Limpar',

  'maintenance.order.title': 'Adicionar ordem de manutenção',
  'maintenance.order.label.description': 'Descrição',
  'maintenance.order.placeholder.description': 'Informe uma descrição...',
  'maintenance.order.label.number': 'Número da ordem de manutenção',
  'maintenance.order.label.ramal': 'Ramal',
  'maintenance.order.placeholder.observation': 'Informe uma observação...',
  'maintenance.order.label.observation': 'Observação',
  'maintenance.order.label.requester': 'Solicitante',
  'maintenance.order.label.priority': 'Prioridade',
  'maintenance.order.error.unic': 'Esse número da ordem já existe',
  'maintenance.order.error.invalid': 'Esse número de ordem não é válido',
  'maintenance.order.succes': 'Ordem inserida com sucesso',
  'maintenance.obs.title': 'Análise preliminar da causa',
  'maintenance.obs.source.occurrence': 'Ocorrência',
  'maintenance.obs.source.control': 'Observação - Controle',
  'maintenance.release.before':
    'Libere o equipamento da manutenção antes de continuar',
  'maintenance.observation.is.required': 'A observação é obrigatória',
  'maintenance.release.date': 'Data de liberação',

  //alert message
   "maintenance.alert.message.equipment": "O equipamento",
  "maintenance.alert.message.occurrence": "entrou na ocorrência de"
}
