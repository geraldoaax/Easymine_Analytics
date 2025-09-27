export default {
  'chargingProgramming.title': 'Programación de Carga Ferroviaria',

  // #region modal add
  'chargingProgramming.add.title': 'Crear Programación de Carga Ferroviaria',
  'chargingProgramming.add.success': 'programación Agregada Exitosamente',
  'chargingProgramming.add.error': 'Error al crear el programación',

  'chargingProgramming.select.file.to.import':
    'Seleccione un archivo para importar',
  'chargingProgramming.error.when.importing.wagons': 'Hay vagones con errores.',
  'chargingProgramming.check.before.continuing':
    'Compruébalo antes de continuar',
  'chargingProgramming.date.end.is.before.date.start':
    'La fecha de finalización no puede ser inferior a la fecha de inicio.',
  'chargingProgramming.date.start.is.after.date.end':
    'La fecha de inicio no puede ser mayor que la fecha de finalización.',
  'chargingProgramming.select.loading.sources': 'Seleccionar fuentes de carga',
  'chargingProgramming.headers.value.error':
    'Los siguientes encabezados tienen datos incorrectos.',
  'chargingProgramming.enter.a.value': 'Introduce un valor',
  'chargingProgramming.error.already.exists.train':
    'Ya existe una programación con este Código de Planificación',
  'chargingProgramming.value.greater.than.wagons':
    'El valor no puede ser mayor que el número de vagones',
  // #end region

  // #region modal update
  'chargingProgramming.update.title':
    'Editar Programación de Carga Ferroviaria',
  'chargingProgramming.update.success': 'Programación cambiado exitosamente',
  'chargingProgramming.update.error': 'Error al editar el programación',
  // #end region

  // #region modal edit
  'chargingProgramming.edit.title': 'Editar vagón',
  'chargingProgramming.insert.value': 'Introduce un valor',
  'chargingProgramming.conflict': 'Valor en conflicto con otro registro',
  'chargingProgramming.range.max.less.than.range.min':
    'Rango máximo menor que rango mínimo',
  'chargingProgramming.range.min.greater.than.range.max':
    'Rango mínimo mayor que rango máximo',
  'chargingProgramming.error.edit': 'Error al editar vagón',
  'chargingProgramming.success.edit': 'Vagón editado con éxito',
  // #end region

  // #region Controles de programação
  'chargingProgramming.start.success': 'La programación comenzó exitosamente.',
  'chargingProgramming.finish.success': 'La programación se completó con éxito',
  'chargingProgramming.canceled.success': 'Programación cancelada exitosamente',

  'chargingProgramming.start.error': 'Error al iniciar la programación',
  'chargingProgramming.error.there.is.already.a.program.in.progress':
    'Ya hay una programación en progreso.',
  'chargingProgramming.error.there.are.scheduled.wagons.that.are.in.use':
    'Algunos vagones de este horario ya están asignados a otro horario que se está ejecutando actualmente.',
  'chargingProgramming.error.final.identification':
    'Identificador final de la composición',
  'chargingProgramming.digits.that.the.final.identification.must.have':
    'El identificador final de la composición debe tener {quantityDigits} dígitos',
  'chargingProgramming.error.enter.the.final.identification.to.finalize':
    'Introduzca el identificador final de la composición para completar la programación',

  'chargingProgramming.scale.data.not.found':
    'No se puede encontrar la información del peso de la báscula para el identificador ingresado.',
  'chargingProgramming.wagons.not.found.in.scale.data':
    'La información de peso del identificador ingresado no coincide con este cronograma.',
  'chargingProgramming.error.checking.final.identifier':
    'Hubo un error al verificar el identificador final.',
  'chargingProgramming.finish.anyway': '¿Quieres terminar de todas formas?',
  // #end region

  // #region controle
  'chargingProgramming.start': 'Comenzar',
  'chargingProgramming.finish': 'Finalizar',
  'chargingProgramming.cancel': 'Cancelar',
  'chargingProgramming.schedule': 'Cronograma',
  // #end region

  'chargingProgramming.start.charging': 'Empezar a cargar',
  'chargingProgramming.select.schedule': 'Selecciona una programación',
  'chargingProgramming.label.schedule': 'Programación de Carga',

  // #region confirmações
  'chargingProgramming.cancel.schedule':
    '¿Estás seguro de que quieres cancelar el programación',
  'chargingProgramming.finish.schedule':
    '¿Estás seguro de que quieres completar la programación',
  'chargingProgramming.start.schedule':
    '¿Estás seguro de que quieres empezar a programar',
  // #end region

  // #region label colunas
  'chargingProgramming.contamination': 'Contaminación',
  'chargingProgramming.schedule.code': 'Código de Planificación',
  'chargingProgramming.number.of.wagons': 'Número de Vagones',
  'chargingProgramming.number.of.adjusted.wagons': 'Número de Vagones Ajustado',
  'chargingProgramming.number.of.compositions': 'Número de Locomotoras',
  'chargingProgramming.wagons.tb.minimum': 'Vagones TB Mínimos',
  'chargingProgramming.label.train.type': 'Tipo de Tren',
  'chargingProgramming.label.composition': 'Composición',
  'chargingProgramming.label.field.error': 'Línea de error',
  'chargingProgramming.label.table': 'Tabla',
  'chargingProgramming.label.length': 'Longitud',
  'chargingProgramming.label.tu.wagons': 'TU Vagones',
  'chargingProgramming.label.tare.wagons': 'Tara Vagones',
  'chargingProgramming.label.train.weight': 'Peso del Tren',
  'chargingProgramming.label.table.capacity': 'Capacidad tabla',
  'chargingProgramming.label.train.resume': 'Resumen de locomotoras',
  'chargingProgramming.label.repeated': 'repetido',
  // #end region

  // #region menu
  'menu.Basic.freightTerminal.controls.chargingProgramming':
    'Programación de Carga',
  // #end region menu
  'chargingProgramming.error.invalid.params': 'Parámetros inválidos',
  'chargingProgramming.success.machine.allocated': 'Máquina asignada con éxito',
  'chargingProgramming.success.machine.deallocated':
    'Máquina desasignada con éxito',
  'chargingProgramming.error.machine.not.has.occurrence.rail.operation':
    'No tiene la ocurrencia de "Operación Ferroviaria"',
  'chargingProgramming.error.machine.not.has.occurrence.rail.waiting':
    'No tiene la ocurrencia de "Esperando Actividad"',

  // #region Update Vagões
  'chargingProgramming.update.waggon.success': 'Vagón actualizado con éxito',
  'chargingProgramming.update.waggon.error': 'Error al actualizar el vagón',
  'chargingProgramming.error.invalid.param.VagaoID':
    'Error al actualizar el vagón',
  // #end region Update Vagões
}
