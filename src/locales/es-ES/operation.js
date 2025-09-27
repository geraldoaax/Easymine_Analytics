export default {
  'operation.drawer.timeline': 'Línea de tiempo de operación',
  'operation.drawer.title': 'Operación',
  'operation.label.equipment': 'Equipo',
  'operation.label.task': 'Actividad',
  'operation.label.addDestination': 'Añadir más destinos / materiales',
  'operation.label.startDateAndTime': 'Fecha de inicio hora',
  'operation.label.startHourmeter': 'Contador de horas inicial',
  'operation.label.observation': 'Observación',
  'operation.label.source': 'Origen',
  'operation.label.button.Add': 'Agregar',
  'operation.label.button.Update': 'Actualizar',
  'operation.question.deallocate': '¿Seguro que quieres mover el dispositivo?',
  'operation.yes': 'Sí',
  'operation.no': 'No',
  'operation.deallocate': 'Desasignar',
  'operation.occurence': 'Ocurrencias',
  'operation.noActivity': 'NINGUNA ACTIVIDAD',
  'operation.loadMessage': 'Todos los elementos han sido cargados',
  'operation.info.dmt':
    'Distancia Llena planificada (metros) - Información ingresada en el registro de actividad. Distancia Llena ejecutada - considera el promedio móvil de los ciclos del turno actual.',
  'operation.info.mass':
    'Masa Planificada (toneladas) - Información ingresada en el registro de origen. Masa Movida (toneladas) - Suma de la masa movida de todos los viajes de origen. Masa restante (toneladas) - Cantidad restante a mover en origen. Fórmula: Masa restante = Masa movida - Masa planificada.',
  'operation.info.cycle':
    'Tiempo de Ciclo (hh:mm:ss) - Considera la media móvil de los ciclos del turno actual de la actividad.',
  'operation.info.cycleTime':
    'Load Time Load Machine (hh:mm:ss) - Considera la media móvil de las últimas cargas.',
  'operation.info.machineHo':
    'Máquina ociosa Oc (%) - considera las entradas realizadas para la máquina de carga. Ellos son: SUMHT - Suma de todas las horas trabajadas. SUMHTEF - Suma de todas las horas reales trabajadas. Fórmula: Oc = ((SUMHT-SUMHTEF)/SUMHT)*100%. Nota: Si ocurre una ocurrencia de la categoría de tiempo HM, todos los datos anteriores a esta ocurrencia se descartarán del cálculo.',
  'operation.info.dmtEmpty':
    'Distancia Vacía (metros): considera el promedio móvil de los últimos 10 ciclos de actividad.',
  'operation.observation.title': 'Observación',
  'operation.title.teams': 'Clases',
  'operation.title.shifts': 'Turnos',
  'operation.title.ValidityOfShifts': 'Turnos de término',
  'operation.title.frontsLocalGroups': 'Frentes Grupos Locales',
  'operation.title.frontsType': 'Tipo Frentes',
  'operation.title.companyCostCenter': 'Centro de Costo (Empresa)',
  'operation.title.productionTypeCostCenter':
    'Centro de Costo (Tipo de Producción)',
  'operation.title.activity': 'Actividades',
  'operation.title.activitySituation': 'Estado de actividad',
  'operation.title.userSector': 'Sector',

  'operation.observation.result.sucess': 'Nota actualizada',
  'operation.observation.result.error': 'Error al actualizar la nota',
  'operation.observation.required': '¡Debes ingresar con una nota!',

  'operation.column.ID': 'ID',
  'operation.column.description': 'Descripción',
  'operation.column.dateStart': 'Fecha de inicio',
  'operation.column.dateEnd': 'Fecha final',
  'operation.column.active': 'Activo',
  'operation.column.hourStart': 'Hora de inicio',
  'operation.column.hourEnd': 'Hora de finalización',
  'operation.column.term': 'Validez',
  'operation.column.userRegister': 'Registro de Usuario',
  'operation.column.registerDate': 'Fecha de Registro',

  // Vigência de Turnos
  'ValidityOfShifts.add.title': 'Agregar Término de Turno',
  'ValidityOfShifts.update.title': 'Actualizar plazo de turno',
  'ValidityOfShifts.label.inactive': 'Inactivo',
  'ValidityOfShifts.label.active': 'Activo',
  'ValidityOfShifts.label.description': 'Descripción',
  'ValidityOfShifts.label.dateStart': 'Fecha de inicio',
  'ValidityOfShifts.label.dateEnd': 'Fecha final',

  'ValidityOfShifts.placeholder.dateStart': 'Fecha de inicio',
  'ValidityOfShifts.placeholder.dateEnd': 'Fecha final',

  'ValidityOfShifts.active.validation': 'Introduce una opción',
  'ValidityOfShifts.description.validation': 'Introduce la descripción',
  'ValidityOfShifts.dateStart.validation': 'Ingrese la fecha de inicio',
  'ValidityOfShifts.dateEnd.validation': 'Ingrese la fecha de finalización',

  'ValidityOfShifts.add.success': 'Validez de turno añadida con éxito',
  'ValidityOfShifts.add.error': 'No se puede agregar el término de turno',
  'ValidityOfShifts.update.success': 'Validez de turno actualizada con éxito',
  'ValidityOfShifts.update.error': 'No se puede actualizar el plazo de turno',

  'ValidityOfShifts.button.search': 'Búsqueda',
  'ValidityOfShifts.button.clean': 'Limpio',

  // Turnos
  'shifts.add.title': 'Agregar turno',
  'shifts.update.title': 'Turno de actualización',
  'shifts.label.inactive': 'Inactivo',
  'shifts.label.active': 'Activo',
  'shifts.label.description': 'Descripción',
  'shifts.label.hourStart': 'Hora de inicio',
  'shifts.label.hourEnd': 'Hora de finalización',
  'shifts.label.initials': 'Iniciales',
  'shifts.label.term': 'Validez',
  'shifts.label.hoursHorizons': 'Horas Horizontes',

  'shifts.placeholder.hourStart': 'Hora de inicio',
  'shifts.placeholder.hourEnd': 'Hora de finalización',

  'shifts.active.validation': 'Introduce una opción',
  'shifts.description.validation': 'Introduce la descripción',
  'shifts.hourStart.validation': 'Introduzca la hora de inicio',
  'shifts.hourEnd.validation': 'Ingrese la hora de finalización',
  'shifts.initials.validation': 'Ingrese con las siglas',
  'shifts.hoursHorizons.validation': 'Introduzca el horario de Horizons',
  'shifts.term.validation': 'Introduce la vigencia',

  'shifts.add.success': 'Turno añadido con éxito',
  'shifts.add.error': 'No se puede agregar el turno',
  'shifts.update.success': 'Turno actualizado con éxito',
  'shifts.update.error': 'No se puede actualizar el turno',

  'shifts.button.search': 'Búsqueda',
  'shifts.button.clean': 'Limpio',
  'shifts.help.breakDay':
    'Preste atención al descanso del día (cuando la hora de finalización es menor que la hora de inicio)',

  // Turma
  'team.column.ID': 'ID',
  'team.column.initials': 'Iniciales',
  'team.column.description': 'Descripción',
  'team.column.dateRegister': 'Registro de fecha',
  'team.column.userRegister': 'Registro de usuario',
  'team.column.active': 'Activo',

  'team.add.title': 'Agregar clase',
  'team.update.title': 'Actualizar clase',
  'team.label.inactive': 'Inactivo',
  'team.label.active': 'Activo',
  'team.label.ID': 'ID',
  'team.label.initials': 'Iniciales',
  'team.label.description': 'Descripción',
  'team.label.dateRegister': 'Registro de fecha',
  'team.label.userRegister': 'Registro de usuario',

  'team.initials.validation': 'Ingrese con las siglas',
  'team.description.validation': 'Introduce la descripción',
  'team.active.validation': 'Introduce una opción',

  'team.add.success': 'Clase añadida con éxito',
  'team.add.error': 'No se puede agregar la clase',
  'team.update.success': 'Clase actualizada con éxito',
  'team.update.error': 'No se puede actualizar la clase',

  'team.button.search': 'Búsqueda',
  'team.button.clean': 'Limpio',

  'operation.add.success': 'Operación añadida con éxito.',
  'operation.update.success': 'Operación cambiada con éxito.',
  'operation.add.error': 'No se pudo agregar la operación.',

  // #region  warning
  'operation.update.warning':
    'No está permitido cambiar la operación actual, hazlo a través de la pantalla de flujo.',
  // #endregion
  // Frentes Grupos Locais
  'frontsLocalGroups.column.ID': 'ID',
  'frontsLocalGroups.column.description': 'Descripción',
  'frontsLocalGroups.column.active': 'Activo',
  'frontsLocalGroups.column.dateRegister': 'Registro de fecha',
  'frontsLocalGroups.column.userRegister': 'Registro de usuario',

  'frontsLocalGroups.add.title': 'Agregar grupo local frontal',
  'frontsLocalGroups.update.title': 'Actualizar frente de grupo local',
  'frontsLocalGroups.label.ID': 'ID',
  'frontsLocalGroups.label.description': 'Descripción',
  'frontsLocalGroups.label.active': 'Activo',
  'frontsLocalGroups.label.inactive': 'Inactivo',
  'frontsLocalGroups.label.dateRegister': 'Registro de fecha',
  'frontsLocalGroups.label.userRegister': 'Registro de usuario',

  'frontsLocalGroups.description.validation': 'Introduce la descripción',
  'frontsLocalGroups.active.validation': 'Seleccione una opción',

  'frontsLocalGroups.add.success': 'Frente de grupo local añadido con éxito',
  'frontsLocalGroups.add.error': 'No se puede agregar Frente Grupo Local',
  'frontsLocalGroups.update.success': 'Front Group Local actualizado con éxito',
  'frontsLocalGroups.update.error':
    'No fue posible actualizar el Frente Grupo Local',

  'frontsLocalGroups.button.search': 'Búsqueda',
  'frontsLocalGroups.button.clean': 'Limpio',

  // Frentes Tipos
  'frontsType.column.ID': 'ID',
  'frontsType.column.description': 'Descripción',
  'frontsType.column.active': 'Activo',
  'frontsType.column.dateRegister': 'Registro de fecha',
  'frontsType.column.userRegister': 'Registro de usuario',

  'frontsType.add.title': 'Agregar tipo de frente',
  'frontsType.update.title': 'Actualizar tipo de frente',
  'frontsType.label.ID': 'ID',
  'frontsType.label.description': 'Descripción',
  'frontsType.label.active': 'Activo',
  'frontsType.label.inactive': 'Inactivo',
  'frontsType.label.dateRegister': 'Registro de fecha',
  'frontsType.label.userRegister': 'Registro de usuario',

  'frontsType.description.validation': 'Introduce la descripción',
  'frontsType.active.validation': 'Seleccione una opción',

  'frontsType.add.success': 'Tipo frontal añadido con éxito',
  'frontsType.add.error': 'No se puede agregar el tipo de frente',
  'frontsType.update.success': 'Tipo de frente actualizado con éxito',
  'frontsType.update.error': 'No se puede actualizar el tipo de frente',

  'frontsType.button.search': 'Búsqueda',
  'frontsType.button.clean': 'Limpio',

  // Centro de Custo da Empresa
  'companyCostCenter.column.ID': 'ID',
  'companyCostCenter.column.description': 'Descripción',
  'companyCostCenter.column.active': 'Activo',
  'companyCostCenter.column.dateRegister': 'Registro de fecha',
  'companyCostCenter.column.userRegister': 'Registro de usuario',

  'companyCostCenter.add.title': 'Agregar centro de costos',
  'companyCostCenter.update.title': 'Actualizar centro de costos',
  'companyCostCenter.label.ID': 'ID',
  'companyCostCenter.label.description': 'Descripción',
  'companyCostCenter.label.active': 'Activo',
  'companyCostCenter.label.inactive': 'Inactivo',
  'companyCostCenter.label.dateRegister': 'Registro de fecha',
  'companyCostCenter.label.userRegister': 'Registro de usuario',

  'companyCostCenter.description.validation': 'Introduce la descripción',
  'companyCostCenter.active.validation': 'Seleccione una opción',

  'companyCostCenter.add.success': 'Centro de Costo agregado exitosamente',
  'companyCostCenter.add.error': 'No se puede agregar el centro de costos',
  'companyCostCenter.update.success':
    'Centro de Costo actualizado exitosamente',
  'companyCostCenter.update.error': 'No se pudo actualizar el centro de costos',

  'companyCostCenter.button.search': 'Búsqueda',
  'companyCostCenter.button.clean': 'Limpio',

  // Centro de Custo Tipo Produção
  'productionTypeCostCenter.column.ID': 'ID',
  'productionTypeCostCenter.column.description': 'Descripción',
  'productionTypeCostCenter.column.active': 'Activo',
  'productionTypeCostCenter.column.dateRegister': 'Registro de fecha',
  'productionTypeCostCenter.column.userRegister': 'Registro de usuario',

  'productionTypeCostCenter.add.title':
    'Agregar centro de costo de tipo de producción',
  'productionTypeCostCenter.update.title':
    'Actualizar centro de costo de tipo de producción',
  'productionTypeCostCenter.label.ID': 'ID',
  'productionTypeCostCenter.label.description': 'Descripción',
  'productionTypeCostCenter.label.active': 'ACTIVO',
  'productionTypeCostCenter.label.inactive': 'INACTIVO',
  'productionTypeCostCenter.label.dateRegister': 'Registro de fecha',
  'productionTypeCostCenter.label.userRegister': 'Registro de usuario',

  'productionTypeCostCenter.description.validation': 'Introduce la descripción',
  'productionTypeCostCenter.active.validation': 'Seleccione una opción',

  'productionTypeCostCenter.add.success':
    'Producción de tipo de centro de costo agregada con éxito',
  'productionTypeCostCenter.add.error':
    'No se puede agregar el centro de costo del tipo de producción',
  'productionTypeCostCenter.update.success':
    'Tipo de producción Centro de costos actualizado con éxito',
  'productionTypeCostCenter.update.error':
    'No se puede actualizar el centro de costo del tipo de producción',

  'productionTypeCostCenter.button.search': 'Búsqueda',
  'productionTypeCostCenter.button.clean': 'Limpio',

  // Atividade
  'activity.column.ID': 'ID',
  'activity.column.costCenterRating': 'Clasificación Centro de Costo',
  'activity.column.code': 'Código',
  'activity.column.description': 'Descripción',
  'activity.column.equipment': 'Equipamento',
  'activity.column.source': 'Origen',
  'activity.column.destiny': 'Destino',
  'activity.column.material': 'Material',
  'activity.column.situation': 'Situación',
  'activity.column.journeyDistance': 'Distancia de ruta',
  'activity.column.emptyDistance': 'Distancia Vacía (m)',
  'activity.column.fullDistance': 'Distancia Llena (m)',
  'activity.column.totalDistance': 'Distancia Total (m)',
  'activity.column.dateRegister': 'Registro de fecha',
  'activity.column.userRegister': 'Registro de usuario',

  'activity.options.active': 'ACTIVO',
  'activity.options.finished': 'FINALIZADO',

  'activity.add.title': 'Agregar actividad',
  'activity.update.title': 'Actualizar actividad',
  'activity.label.type': 'Escribe',
  'activity.label.costCenterRating': 'Clasificación Centro de Costo',
  'activity.label.code': 'Código',
  'activity.label.description': 'Descripción',
  'activity.label.source': 'Origen',
  'activity.label.destiny': 'Destino',
  'activity.label.situation': 'Situación',
  'activity.label.journeyDistance': 'Distancia de ruta',
  'activity.label.startDate': 'Fecha de inicio',
  'activity.label.endDate': 'Fecha final',

  'activity.type.validation': 'Ingrese el tipo',
  'activity.costCenterRating.validation':
    'Ingrese el Centro de Costo de Clasificación',
  'activity.code.validation': 'Inserte el código',
  'activity.description.validation': 'Ingrese la descripción',
  'activity.source.validation': 'Introducir origen',
  'activity.destiny.validation': 'Entra con el Destino',
  'activity.optional.destinies':
    'Destinos opcionales, deje en blanco si no es necesario',
  'activity.situation.validation': 'Entrar en la situación',
  'activity.journeyDistance.validation': 'Ingrese con Distancia de ruta',
  'activity.startDate.validation': 'Ingrese la fecha de inicio',
  'activity.endDate.validation': 'Ingrese la fecha de finalización',

  'activity.add.success': 'Actividad añadida con éxito',
  'activity.add.error': 'No se pudo agregar actividad',
  'activity.update.success': 'Actividad actualizada con éxito',
  'activity.update.error': 'No se pudo actualizar la actividad',
  'activity.finalize.error':
    'No fue posible completar la Actividad debido a los equipos asignados',

  'activity.button.search': 'Búsqueda',
  'activity.button.clean': 'Limpio',
  'activity.allocated.title': 'Asignar equipo',

  //#region Resumo Operacional
  'operation.summary.title': 'Resumen Operativo',
  'operation.summary.equipmentLoading': 'Etiqueta de carga',
  'operation.summary.origin': 'Origen',
  'operation.summary.destiny': 'Destino',
  'operation.summary.countEquipments': 'Cantidad de camiones',
  'operation.summary.tagsEquipments': 'Etiqueta',
  'operation.summary.quantityCharge': 'Flota de carga',
  'operation.summary.quantityTransport': 'Flota de Transporte',
  'operation.summary.inactivity': 'En actividad',
  'operation.summary.qtdInActivity': 'Cantidad en actividad',
  'operation.summary.noactivity': 'Ninguna actividad',
  'operation.summary.qtdNoActivity': 'Cantidad ninguna actividad',
  'operation.summary.typeMaterial': 'Material',
  'operation.summary.fleet': 'Flota',
  'operation.summary.equipmentType': 'Tipo de Equipo',
  'operation.summary.workHours': 'Horas Trabajadas',
  'operation.summary.amoutWorkHours': 'Cantidad HT',
  'operation.summary.idleHours': 'Horas Ociosas',
  'operation.summary.amoutIdleHours': 'Cantidad HO',
  'operation.summary.maintenance': 'Horas de Mantenimiento',
  'operation.summary.amoutMaintenance': 'Cantidad HM',
  'operation.summary.othersCategory': 'Otras Categorías',
  'operation.summary.amoutOthersCategory': 'Cantidad Otras Categorías',
  'operation.summary.HNACategory': 'Horas de Inactividad no Planificadas',
  'operation.summary.amountHNACategory': 'Cantidad HNA',
  'operation.summary.amountEquipments': 'Equipo Total',
  'operation.summary.tagTransport': 'Etiqueta transporte',
  'operation.summary.quantity': 'Cantidad.',
  'operation.summary.timeCategory': 'Categoría de Tiempo',
  'operation.summary.occurrence': 'Aparición',
  'operation.summary.tags': 'Etiquetas',
  'operation.summary.equipmentQuantity': 'Cantidad de Equipo',
  'operation.summary.noActivity': 'Sin Actividad',
  'operation.alert.msg':
    'El equipo {Tag} operado por {Operador}, asumió la actividad "{Atividade}" en {DataInicio}',
  'operation.alert.title': 'Alerta de cambio de actividad por el embarcado',
  'operation.fatigue.alert.title': 'Alerta de fatiga',
  'operation.fatigue.alert.msg':
    'El equipo {Tag} operado por {Operador} provocó la ocurrencia {Descricao}, al activar el botón de fatiga en {DataInicio}.',
  'operation.occurrence.alert.title': 'Alerta de omisión de operador',
  'operation.occurrence.alert.msg':
    'El equipo {Tag}, operado por {Operador} ha asumido la ocurrencia {Descricao} en {DataHoraInicio}',

  //#endregion Resumo Operacional
}
