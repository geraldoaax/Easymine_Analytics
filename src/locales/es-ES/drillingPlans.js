export default {
  language: 'es-ES',
  'menu.Basic.operation.registers.drillingPlan': 'Plan de Perforación',

  // selects and inputs
  'drilling.plan.insert.placeholder': 'Identificación del Plan de Perforación',
  'drilling.plans.select.placeholder': 'Seleccione un Plan de Perforación',
  'drilling.plans.select.type.placeholder':
    'Seleccione el tipo de Plan de Perforación',
  'drilling.plans.disassembly': 'Desmontaje',
  'drilling.plans.survey': 'Sondeo',

  // titles
  'drilling.plans.title': 'Plan de Perforación',
  'drilling.plans.add.title': 'Añadir Agujero',
  'drilling.plans.edit.title': 'Editar Agujero',
  'drilling.plans.import.title': 'Importar Plan de Perforación',

  // fields
  'drilling.plans.field.new': 'Nuevo Plan de Perforación',
  'drilling.plans.field.type': 'Tipo de Plan',
  'drilling.plans.field.hole.number': 'Número del Agujero',
  'drilling.plans.field.footage': 'Metraje (m)',
  'drilling.plans.field.diving': 'Inmersión (°)',
  'drilling.plans.field.azimuth': 'Azimut (°)',
  'drilling.plans.field.diameter': 'Diámetro (in)',
  'drilling.plans.field.interval.start': 'Intervalo Desde (m)',
  'drilling.plans.field.interval.end': 'Intervalo Hasta (m)',
  'drilling.plans.field.plan.status': 'Estado del Plan',
  'drilling.plans.field.hole.status': 'Estado del Agujero',

  // messages success and error
  'drilling.plans.add.success': 'Agujero añadido con éxito',
  'drilling.plans.add.error': 'Error al agregar agujero',
  'drilling.plans.update.success': 'Agujero actualizado con éxito',
  'drilling.plans.update.error': 'Error al actualizar Agujero',
  'drilling.plans.not.found': 'Plan de Perforación no encontrado',
  'drilling.plans.error.validating.parameter': 'Error al validar parámetros',
  'drilling.plans.drilling.has.already.been.started':
    'Cambio bloqueado: la perforación ya está en curso.',

  // messages required
  'drilling.plans.is.required': 'Plan de Perforación es obligatorio',
  'drilling.plans.footage.required': 'Metraje es obligatorio',
  'drilling.plans.hole.number.required': 'Número del agujero es obligatorio',
  'drilling.plans.type.required': 'Tipo es obligatorio',

  // messages fields validation
  'drilling.plans.import.invalid.type': 'Tipo de plan de perforación inválido',
  'drilling.plans.field.hole.number.alphanumeric':
    'Número del agujero debe ser alfanumérico',
  'drilling.plans.interval.start.less':
    '"Intervalo Desde" debe ser menor que "Intervalo Hasta"',
  'drilling.plan.incomplete.fields.interval':
    'Todos los campos del intervalo deben ser completados',
  'drilling.plans.import.plan.type.mismatch':
    'El plan "{plan}" ya existe en el sistema y está registrado como {type}',
  'drilling.plans.hole.already.exists':
    'Ya existe un agujero registrado con ese Número',
  'drilling.plans.plan.already.exists':
    'Ya existe un Plan de Perforación registrado con esa Identificación',
  'drilling.plans.footage.invalid': 'Metraje inválido.',
  'drilling.plans.diving.invalid':
    'Inmersión inválida. El valor debe estar entre 0 y 360',
  'drilling.plans.azimuth.invalid':
    'Azimut inválido. El valor debe estar entre 0 y 360',
  'drilling.plans.diameter.invalid': 'Diámetro inválido.',
  'drilling.plans.interval.start.invalid': '"Intervalo Desde" es inválido.',
  'drilling.plans.interval.end.invalid': '"Intervalo Hasta" es inválido.',
  'drilling.plans.import.multiple.plans':
    'No está permitido importar múltiples planes de perforación en una sola operación.',
}
