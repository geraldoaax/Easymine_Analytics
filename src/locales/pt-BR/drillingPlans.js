export default {
  language: 'pt-BR',
  'menu.Basic.operation.registers.drillingPlan': 'Plano de Perfuração',

  // selects and inputs
  'drilling.plan.insert.placeholder': 'Identificação do Plano de Perfuração',
  'drilling.plans.select.placeholder': 'Selecione um Plano de Perfuração',
  'drilling.plans.select.type.placeholder':
    'Selecione o tipo do Plano de Perfuração',
  'drilling.plans.disassembly': 'Desmonte',
  'drilling.plans.survey': 'Sondagem',

  // titles
  'drilling.plans.title': 'Plano de Perfuração',
  'drilling.plans.add.title': 'Adicionar Furo',
  'drilling.plans.edit.title': 'Editar Furo',
  'drilling.plans.import.title': 'Importar Plano de Perfuração',

  // fields
  'drilling.plans.field.new': 'Novo Plano de Perfuração',
  'drilling.plans.field.type': 'Tipo do Plano',
  'drilling.plans.field.hole.number': 'Número do Furo',
  'drilling.plans.field.footage': 'Metragem (m)',
  'drilling.plans.field.diving': 'Mergulho (°)',
  'drilling.plans.field.azimuth': 'Azimute (°)',
  'drilling.plans.field.diameter': 'Diâmetro (in)',
  'drilling.plans.field.interval.start': 'Intervalo De (m)',
  'drilling.plans.field.interval.end': 'Intervalo Até (m)',
  'drilling.plans.field.plan.status': 'Status do Plano',
  'drilling.plans.field.hole.status': 'Status do Furo',

  // messages success and error
  'drilling.plans.add.success': 'Furo adicionado com sucesso',
  'drilling.plans.add.error': 'Erro ao adicionar furo',
  'drilling.plans.update.success': 'Furo atualizado com sucesso',
  'drilling.plans.update.error': 'Erro ao atualizar Furo',
  'drilling.plans.not.found': 'Plano de Perfuração não encontrado',
  'drilling.plans.error.validating.parameter': 'Erro ao validar parâmetros',
  'drilling.plans.drilling.has.already.been.started':
    'Alteração bloqueada: a perfuração já está em andamento.',

  // messages required
  'drilling.plans.is.required': 'Plano de Perfuração é obrigatório',
  'drilling.plans.footage.required': 'Metragem é obrigatória',
  'drilling.plans.hole.number.required': 'Número do furo é obrigatório',
  'drilling.plans.type.required': 'Tipo é obrigatório',

  // messages fields validation
  'drilling.plans.import.invalid.type': 'Tipo de plano de perfuração inválido',
  'drilling.plans.field.hole.number.alphanumeric':
    'Número do furo deve ser alfanumérico',
  'drilling.plans.interval.start.less':
    '"Intervalo De" deve ser menor que "Intervalo Até"',
  'drilling.plan.incomplete.fields.interval':
    'Todos os campos do intervalo devem ser preenchidos',
  'drilling.plans.import.plan.type.mismatch':
    'O plano "{plan}" já existe no sistema e está registrado como {type}',
  'drilling.plans.hole.already.exists':
    'Já existe um furo registrado com esse Número',
  'drilling.plans.plan.already.exists':
    'Já existe um Plano de Perfuração registrado com essa Identificação',
  'drilling.plans.footage.invalid': 'Metragem inválida.',
  'drilling.plans.diving.invalid':
    'Mergulho inválido. O valor deve estar entre 0 e 360',
  'drilling.plans.azimuth.invalid':
    'Azimute inválido. O valor deve estar entre 0 e 360',
  'drilling.plans.diameter.invalid': 'Diâmetro inválido.',
  'drilling.plans.interval.start.invalid': '"Intervalo de" inválido.',
  'drilling.plans.interval.end.invalid': '"Intervalo até" inválido.',
  'drilling.plans.import.multiple.plans':
    'Não é permitido importar múltiplos planos de perfuração em uma única operação.',
}
