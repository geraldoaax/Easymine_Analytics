export default {
  'maintenance.corretive': 'Mantenimiento correctivo',
  'maintenance.preventive': 'Manutención preventiva',
  'maintenance.breakdown': 'Detallando',
  'maintenance.observation': 'Comentarios',
  'maintenance.release': 'Liberar',
  'maintenance.inclusion': 'Agregar',
  'maintenance.placeholder.FailureClass': 'Seleccione una clase de falla',
  'maintenance.placeholder.Maintenanceitem': 'Selecciona un artículo',
  'maintenance.select.Reason': 'Seleccione una razón',
  'maintenance.select.Order': 'Selecciona un pedido',
  'maintenance.detailed.item': 'Artículo detallado',
  'maintenance.detailed.item.fail.class': 'Clase de falla / Elemento detallado',
  'maintenance.detailed.reason': 'Razón (razón)',
  'maintenance.detailed.order': 'Ordenar',
  'maintenance.detailed.data': 'Fecha',
  'maintenance.add.success': 'Mantenimiento agregado con éxito',
  'maintenance.error.release.WithoutOccurrence':
    '¡No existe ninguna ocurrencia del tipo Equipo liberado registrado para el tipo de este equipo!',
  'maintenance.error.not.allocated.activity':
    '¡El equipo no está asignado a una actividad!',
  'maintenance.error.not.possible.insert.details':
    '¡No fue posible insertar los detalles!',
  'maintenance.validation.detailing-before-maintenance':
    '¡No permitido! La fecha de avería es anterior a la fecha de inicio del mantenimiento.',
  'maintenance.validation.detailing-after-now':
    '¡No permitido! La fecha del desglose es posterior a la fecha del servidor actual.',
  'maintenance.validation.detailing-repeat-maintenance':
    '¡No permitido! La fecha detallada ya existe.',
  'maintenance.it_is_in': 'Esta en mantenimiento.',
  'maintenance.it_is_released': 'Se libera.',
  'maintenance.needs_detailment': 'El mantenimiento necesita detalles',


  // Conformidades
  // Select Urgência
  'conformity.urgency.select.low': 'Bajo',
  'conformity.urgency.select.medium': 'Promedio',
  'conformity.urgency.select.high': 'Alto',

  'conformity.title': 'Conformidades',
  'conformity.column.ID': 'ID',
  'conformity.column.description': 'Descripción',
  'conformity.column.dateRegister': 'Registro de fecha',
  'conformity.column.userRegister': 'Registro de usuario',
  'conformity.column.active': 'Activo',
  'conformity.column.urgency': 'Urgencia',

  'conformity.add.title': 'Agregar cumplimiento',
  'conformity.update.title': 'Cumplimiento de actualizaciones',
  'conformity.label.inactive': 'Inactivo',
  'conformity.label.active': 'Activo',
  'conformity.label.ID': 'ID',
  'conformity.label.urgency': 'Urgencia',
  'conformity.label.description': 'Descripción',
  'conformity.label.dateRegister': 'Registro de fecha',
  'conformity.label.userRegister': 'Registro de usuario',

  'conformity.description.validation': 'Introduce la descripción',
  'conformity.urgency.validation': 'Entrar urgente',
  'conformity.active.validation': 'Introduce una opción',

  'conformity.add.success': 'Conformidad añadida con éxito',
  'conformity.add.error': 'No se puede agregar Cumplimiento',
  'conformity.update.success': 'Cumplimiento actualizado con éxito',
  'conformity.update.error': 'No se puede actualizar el cumplimiento',

  'conformity.button.search': 'Búsqueda',
  'conformity.button.clean': 'Limpio',

  // Itens Checklist
  // Select CheckList Type
  'checklistItems.select.checklistEquipment': 'Equipo de lista de verificación',
  'checklistItems.select.checklistTrain': 'Tren de lista de verificación',

  'checklistItems.title': 'Elementos de la lista de verificación',
  'checklistItems.column.ID': 'ID',
  'checklistItems.column.description': 'Descripción',
  'checklistItems.column.equipmentType': 'Tipo de equipo',
  'checklistItems.column.dateRegister': 'Registro de fecha',
  'checklistItems.column.userRegister': 'Registro de usuario',
  'checklistItems.column.type': 'Escribe',
  'checklistItems.column.makeOperationUnviable': 'Hace inviable la operación',
  'checklistItems.column.makeOperationUnviableOccurrence':
    'Ocurrencia en Operación Inviable',
  'checklistItems.column.active': 'Activo',

  'checklistItems.add.title': 'Agregar lista de verificación de elementos',
  'checklistItems.update.title':
    'Actualizar lista de verificación de elementos',
  'checklistItems.label.inactive': 'Inactivo',
  'checklistItems.label.active': 'Activo',
  'checklistItems.label.yes': 'Sí',
  'checklistItems.label.no': 'No',
  'checklistItems.label.ID': 'ID',
  'checklistItems.label.description': 'Descripcíon',
  'checklistItems.label.equipmentType': 'Tipo de Equipo',
  'checklistItems.label.makeOperationUnviable': 'Hace inviable la operación',
  'checklistItems.label.type': 'Escribe',
  'checklistItems.label.dateRegister': 'Registro de fecha',
  'checklistItems.label.userRegister': 'Registro de usuario',

  'checklistItems.description.validation': 'Introduce la descripción',
  'checklistItems.equipment.validation': 'Seleccione una opción',
  'checklistItems.equipmentType.validation': 'Seleccione un tipo de equipo.',
  'checklistItems.active.validation': 'Seleccione una opción',
  'checklistItems.makeOperationUnviable.validation': 'Seleccione una opción',
  'checklistItems.type.validation': 'Seleccione una opción',

  'checklistItems.add.success':
    'Lista de verificación de artículos agregada con éxito',
  'checklistItems.add.error':
    'No se puede agregar el elemento de la lista de verificación',
  'checklistItems.add.errorUnique':
    'Descripción ya registrada para el equipo seleccionado',
  'checklistItems.update.success':
    'Lista de verificación de elementos actualizada con éxito',
  'checklistItems.update.error':
    'No se puede actualizar la lista de verificación de elementos',
  'checklistItems.update.nothing.changes': 'No hay cambios para guardar',

  'checklistItems.button.search': 'Búsqueda',
  'checklistItems.button.clean': 'Limpio',

  'checklistItems.label.checkListType': 'Tipo de Lista de Verificación',
  'checkListsItens.select.checklisttype':
    'Seleccione el Tipo de Lista de Verificación',
  'checklistItems.checkListType.validation':
    'Por favor, seleccione un tipo de Lista de Verificación',
  'validator.type.invalid.checklistItems':
    'Por favor, seleccione un tipo de Lista de Verificación',

  'checklistItems.column.checklistTrain': 'Tren de lista de verificación',
  'checklistItems.label.checklistEquipment': 'Equipo de lista de verificación',

  // Motivos Manutenção
  'maintenanceReason.title': 'Razones de mantenimiento',
  'maintenanceReason.column.ID': 'ID',
  'maintenanceReason.column.integrationCode': 'Código Sap',
  'maintenanceReason.column.description': 'Descripción',
  'maintenanceReason.column.dateRegister': 'Registro de fecha',
  'maintenanceReason.column.userRegister': 'Registro de usuario',
  'maintenanceReason.column.active': 'Activo',
  'maintenanceReason.column.input': 'Aporte',

  'maintenanceReason.add.title': 'Agregar motivo de mantenimiento',
  'maintenanceReason.update.title': 'Actualizar motivo de mantenimiento',
  'maintenanceReason.label.inactive': 'Inactivo',
  'maintenanceReason.label.active': 'Activo',
  'maintenanceReason.label.yes': 'Sí',
  'maintenanceReason.label.no': 'No',
  'maintenanceReason.label.ID': 'ID',
  'maintenanceReason.label.description': 'Descripción',
  'maintenanceReason.label.integrationCode': 'Código Sap',
  'maintenanceReason.label.input': 'Aporte',
  'maintenanceReason.label.dateRegister': 'Registro de fecha',
  'maintenanceReason.label.userRegister': 'Registro de usuario',

  'maintenanceReason.description.validation': 'Introduce la descripción',
  'maintenanceReason.active.validation': 'Seleccione una opción',
  'maintenanceReason.input.validation': 'Seleccione una opción',
  'maintenanceReason.integrationCode.validation': 'Inserte el código',

  'maintenanceReason.add.success': 'Razón de mantenimiento agregada con éxito',
  'maintenanceReason.add.error':
    'No se puede agregar el motivo de mantenimiento',
  'maintenanceReason.update.success':
    'Razón Mantenimiento actualizado con éxito',
  'maintenanceReason.update.error':
    'No se pudo actualizar el motivo de mantenimiento',

  'maintenanceReason.button.search': 'Búsqueda',
  'maintenanceReason.button.clean': 'Limpio',

  // Lançamento de Checklist
  'checklistRelease.title': 'Lanzamiento de la lista de verificación',
  'checklistRelease.column.ID': 'ID',
  'checklistRelease.column.description': 'Descripción',
  'checklistRelease.column.equipmentType': 'Tipo de equipo',
  'checklistRelease.column.tag': 'Etiqueta',
  'checklistRelease.column.operator': 'Operador',
  'checklistRelease.column.checklist': 'Lista de verificación',
  'checklistRelease.column.situation': 'Situación',
  'checklistRelease.column.date': 'Fecha',
  'checklistRelease.column.initialConferenceDate':
    'Fecha de la Conferencia Inicial',
  'checklistRelease.column.finalConferenceDate':
    'Fecha Final de la Conferencia',
  'checklistRelease.column.dateRegister': 'Registro de fecha',
  'checklistRelease.column.userRegister': 'Registro de usuario',
  'checklistRelease.column.downloadChecklist': 'Bajar',

  'checklistRelease.add.title': 'Agregar lista de verificación de lanzamiento',
  'checklistRelease.update.title':
    'Actualizar lista de verificación de lanzamiento',
  'checklistRelease.label.ID': 'ID',
  'checklistRelease.label.description': 'Descripción',
  'checklistRelease.label.equipmentType': 'Tipo de equipo',
  'checklistRelease.label.operator': 'Operador',
  'checklistRelease.label.dateTime': 'Fecha y Hora',
  'checklistRelease.label.equipment': 'Equipo',
  'checklistRelease.label.progressBar': 'Progreso de Inserción',
  'checklistRelease.label.progressBarUpdate': 'Progresso de Actualización',

  'checklistRelease.description.validation': 'Introduce la descripción',
  'checklistRelease.equipment.validation': 'Entrar en el equipo',
  'checklistRelease.equipmentType.validation': 'Ingrese el tipo de equipo',
  'checklistRelease.operator.validation': 'Iniciar sesión con el operador',
  'checklistRelease.date.validation': 'La fecha dada es en el futuro.',
  'checklistRelease.dateTime.validation':
    'Ingrese la fecha de publicación de la lista de verificación',

  'checklistRelease.add.success':
    'Lanzamientos de lista de verificación agregados con éxito',
  'checklistRelease.add.error':
    'No se puede agregar la lista de verificación de lanzamiento',
  'checklistRelease.update.success':
    'La lista de verificación de lanzamiento se actualizó con éxito',
  'checklistRelease.update.error':
    'No se puede actualizar la lista de verificación de lanzamiento',

  'checklistRelease.button.search': 'Búsqueda',
  'checklistRelease.button.clean': 'Limpio',

  // Classes de falha
  'failureClass.title': 'Clases de Falla',
  'failureClass.column.ID': 'ID',
  'failureClass.column.codSap': 'Código Sap',
  'failureClass.column.description': 'Descripción',
  'failureClass.column.active': 'Activo',
  'failureClass.column.input': 'Aporte',
  'failureClass.column.dateRegister': 'Registro de fecha',
  'failureClass.column.userRegister': 'Registro de usuario',

  'failureClass.add.title': 'Agregar clase de falla',
  'failureClass.update.title': 'Actualizar clase de falla',
  'failureClass.label.ID': 'ID',
  'failureClass.label.description': 'Descripción',
  'failureClass.label.codSap': 'Código Sap',
  'failureClass.label.input': 'Aporte',
  'failureClass.label.active': 'Activo',
  'failureClass.label.inactive': 'Inactivo',

  'failureClass.description.validation': 'Introduce la descripción',
  'failureClass.categoryTime.validation': 'Ingrese la categoría de tiempo',
  'failureClass.active.validation': 'Seleccione una opción',
  'failureClass.codSap.validation': 'Entra con el código Sap',
  'failureClass.input.validation': 'Entrar con la entrada',

  'failureClass.add.success': 'Clase fallida añadida con éxito',
  'failureClass.add.error': 'No se pudo agregar la clase de falla',
  'failureClass.add.errorUnique':
    'No se puede agregar Clase de falla, descripción ya registrada para la categoría de tiempo seleccionada',
  'failureClass.update.success': 'Clase de falla actualizada con éxito',
  'failureClass.update.error': 'No se pudo actualizar la clase de falla',
  'failureClass.update.errorUnique':
    'Descripción ya registrada para la categoría de tiempo seleccionada',
  'failureClass.unique':
    'Descripción ya registrada para la categoría de tiempo seleccionada',

  'failureClass.updateWithoutDescription.success': 'Clase de falla actualizada',

  'failureClass.button.search': 'Búsqueda',
  'failureClass.button.clean': 'Limpio',

  'maintenance.order.title': 'Añadir orden de mantenimiento',
  'maintenance.order.label.description': 'Descripción',
  'maintenance.order.placeholder.description': 'Introduce una descripción...',
  'maintenance.order.label.number': 'Número de orden de mantenimientoo',
  'maintenance.order.label.ramal': 'Rama',
  'maintenance.order.placeholder.observation': 'Reportar una nota...',
  'maintenance.order.label.observation': 'Observación',
  'maintenance.order.label.requester': 'Solicitante',
  'maintenance.order.label.priority': 'Prioridad',
  'maintenance.order.error.unic': 'Este número de pedido ya existe',
  'maintenance.order.error.invalid': 'Este número de pedido no es válido',
  'maintenance.order.succes': 'Pedido ingresado con éxito',
  'maintenance.obs.title': 'Análisis preliminar de la causa',
  'maintenance.obs.source.occurrence': 'Ocurrencia',
  'maintenance.obs.source.control': 'Nota - Mando',
  'maintenance.release.before':
    'Libere el equipo del mantenimiento antes de continuar',
  'maintenance.observation.is.required': 'La observación es obligatoria',
  'maintenance.release.date': 'Fecha de liberación',

    //alert message
  "maintenance.alert.message.equipment": "El equipo",
  "maintenance.alert.message.occurrence": "entró en la ocurrencia de"
}
