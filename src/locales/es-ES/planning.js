export default {
  'planning.drawer.title': 'Operación',
  'planning.label.equipment': 'Equipo',
  'planning.label.task': 'Actividad',
  'planning.label.startDateAndTime': 'Fecha de inicio hora',
  'planning.label.startHourmeter': 'Contador de horas inicial',
  'planning.label.observation': 'Observación',
  'planning.label.source': 'Origen',
  'planning.label.button.Add': 'Agregar',
  'planning.label.button.Update': 'Actualizar',
  'planning.question.deallocate': '¿Seguro que quieres mover el dispositivo?',
  'planning.yes': 'Sí',
  'planning.no': 'No',
  'planning.deallocate': 'Desasignar',
  'planning.occurence': 'Ocurrencias',
  'planning.noActivity': 'NINGUNA ACTIVIDAD',
  'planning.loadMessage': 'Todos los elementos han sido cargados',
  'planning.info.dmt':
    'Dmt planificado (KM) El valor planificado proviene de los datos maestros de actividad en el campo Dmt. /Dmt ejecutado (KM). El valor de dmt ejecutado considera la media móvil de los ciclos del turno actual',
  'planning.info.mass':
    'Masa Planificada (Toneladas). El valor de la masa planificada proviene del registro de origen en el campo Toneladas. / Masa Movida (Toneladas). El valor de la masa movida es la suma de la masa de todos los viajes según la actividad. / Masa Restante (Toneladas). Fórmula: Masa restante = Masa movida (Masa ejecutiva) - Masa planificada (Masa pla).',
  'planning.info.cycle':
    'Tiempo del ciclo. El valor del tiempo de ciclo considera el promedio móvil de los ciclos de turnos actuales de la actividad. ',
  'planning.info.cycleTime':
    'Tiempo de carga de la máquina. El valor del tiempo de carga de la máquina considera el promedio móvil de las últimas cargas señaladas por el operador conectado al sistema integrado.',
  'planning.info.machineHo':
    'La ociosidad (Oc) de la máquina considera la media móvil de las últimas cargas indicadas Variables: SUMHT = Sumatoria de todas las horas trabajadas en el período de media móvil. SUMHTEF = Suma de todas las horas reales trabajadas en el período de promedio móvil. Fórmula: Oc = (((SUMHT-SUMHTEF) / SUMHT) * 100) Nota: Si hay una ocurrencia vinculada a la categoría de tiempo HM, todos los datos anteriores a esta ocurrencia se descartarán del cálculo.',
  'planning.observation.title': 'Observación',
  'planning.title.source': 'Origen',
  'planning.title.destiny': 'Destino',
  'planning.title.MaterialSpecification': 'Especificaciones de material',
  'planning.title.materialType': 'Tipo de Material',
  'planning.title.content': 'Contenido',
  'planning.observation.result.success': 'Nota actualizada',
  'planning.observation.result.error': 'Error al actualizar la nota',
  'planning.observation.required': '¡Debes ingresar con una nota!',

  'planning.column.ID': 'ID',
  'planning.column.description': 'Descripción',
  'planning.column.dateStart': 'Fecha de inicio',
  'planning.column.dateEnd': 'Fecha final',
  'planning.column.active': 'Activo',
  'planning.column.hourStart': 'Hora de Início',
  'planning.column.hourEnd': 'Hora de finalización',
  'planning.column.term': 'Validez',

  // Origem
  'source.column.ID': 'ID',
  'source.column.description': 'Descripción',
  'source.column.dateRegister': 'Registro de fecha',
  'source.column.userRegister': 'Registro de usuario',
  'source.column.active': 'Activo',
  'source.column.volume': 'Volumen',
  'source.column.density': 'Densidad',
  'source.column.tonnes': 'Montones',
  'source.column.input': 'Aporte',
  'source.column.localGroup': 'Grupo Local',

  'source.add.title': 'Agregar origen',
  'source.update.title': 'Actualizar origen',
  'sourceGrouping.label': 'Agrupación de Origen',
  'souceSubclassification.add.title': 'Asociación de Origen',
  'source.label.ID': 'ID',
  'source.label.code': 'Código',
  'source.label.description': 'Descripción',
  'source.label.firePlan': 'Plan de incendios',
  'source.label.cut': 'Corte - Frente de Lavra',
  'source.label.localGroup': 'Grupo Local',
  'source.label.materialType': 'Tipo de Material',
  'source.label.materialSpecification': 'Material de Especificación  ',
  'source.label.density': 'Densidad',
  'source.label.tonnes': 'Montones',
  'source.label.volume': 'Volumen',
  'source.label.input': 'Aporte',
  'source.label.active': 'Activo',
  'source.label.inactive': 'Inactivo',
  'source.label.dateRegister': 'Registro de fecha',
  'source.label.userRegister': 'Registro de usuario',
  'source.label.type': 'Escribe',
  'source.label.color': 'Color',
  'source.label.lithology': 'Litología',
  'source.label.apatite': 'Apatita',
  'source.label.lithotype': 'Litotipo',
  'source.label.ore': 'Contenido',
  'source.label.compositionRelation': 'Relación de Composición',
  'source.label.moisture': 'Humedad',

  'source.ore.validation': '¡Ingrese la ley del mineral!',
  'source.apatite.validation': '¡Ingrese el apatito!',
  'source.lithology.validation': '¡Por favor ingrese la litología!',
  'source.localGroup.validation': '¡Ingrese el grupo local!',
  'source.color.validation': '¡Ingrese el color!',
  'source.code.validation': 'Inserte el código',
  'source.description.validation': 'Introduce la descripción',
  'source.description.error':
    'Descripción existente para este tipo de material',
  'source.firePlan.validation': 'Ingrese el Plan de Incendios',
  'source.cut.validation': 'Entrar con el Corte - Frente de Lavra',
  'source.materialType.validation': 'Introduzca el tipo de material',
  'source.density.validation': 'Entrar con Densidad',
  'source.tonnes.validation': 'Ingrese las toneladas',
  'source.volume.validation': 'Entrar con Volumen',
  'source.input.validation': 'Entrar con Entrada',
  'source.active.validation': 'Seleccione una opción',
  'sourceSubclassification.validation':
    'Por favor, ingrese una Subclasificación de Origen',

  'source.add.success': 'Origen añadido con éxito',
  'source.add.error': 'No se pudo agregar origen',
  'source.update.success': 'Origen actualizada correctamente',
  'source.update.error': 'No se pudo actualizar la origen',
  'source.save.polygon.confirm': '¿Guardar polígono?',
  'source.activities.error':
    'No se pudo desactivar debido al vínculo con una frente activa. ',
  'source.link.add.success': 'Origen asociado con éxito',
  'source.link.exist.error': 'No se pudo asociar el Origen, ya está asociado',
  'source.link.add.success': 'Origen asociado con éxito',
  'source.link.error': 'No se pudo asociar el Origen',
  'source.link.activate.success': 'Asociación de Origen activada con éxito',
  'source.link.inactivate.success': 'Asociación de Origen eliminada con éxito',

  'source.button.search': 'Búsqueda',
  'source.button.clean': 'Limpio',

  'source.column.polygon.color': 'Color del polígono',
  'source.column.polygon.no.found': 'No polígono',

  // Destino
  'destiny.column.ID': 'ID',
  'destiny.column.description': 'Descripción',
  'destiny.column.dateRegister': 'Registro de fecha',
  'destiny.column.userRegister': 'Registro de usuario',
  'destiny.column.active': 'Activo',
  'destiny.column.volume': 'Volumen',
  'destiny.column.density': 'Densidad',
  'destiny.column.tonnes': 'Montones',
  'destiny.column.input': 'Aporte',
  'destiny.label.color': 'Color',
  'destiny.column.localGroup': 'Grupo Local',

  'destiny.add.title': 'Agregar destino',
  'destiny.update.title': 'Actualizar destino',
    'destiny.import.title': 'Importar Destinos',
  'destinyGrouping.label': 'Agrupación de Destino',
  'destinySubclassification.add.title': 'Asociación de Destino',
  'destiny.label.ID': 'ID',
  'destiny.label.code': 'Código',
  'destiny.label.description': 'Descripción',
  'destiny.label.firePlan': 'Plan de incendios',
  'destiny.label.cut': 'Corte - Frente de Lavra',
  'destiny.label.localGroup': 'Grupo Local',
  'destiny.label.materialType': 'Tipo de Material',
  'destiny.label.tonnes': 'Montones',
  'destiny.label.volume': 'Volumen',
  'destiny.label.input': 'Aporte',
  'destiny.label.active': 'Activo',
  'destiny.label.inactive': 'Inactivo',
  'destiny.label.dateRegister': 'Registro de fecha',
  'destiny.label.userRegister': 'Registro de usuario',
  'destiny.label.type': 'Escribe',
  'destiny.label.materialSpecification': 'Material de Especificación  ',

  'destiny.code.validation': 'Inserte el código',
  'destiny.color.validation': '¡Ingrese el color!',
  'destiny.description.validation': 'Introduce la descripción',
  'destiny.firePlan.validation': 'Ingrese el Plan de Incendios',
  'destiny.cut.validation': 'Entrar con el Corte - Frente de Lavra',
  'destiny.materialType.validation': 'Introduzca el tipo de material',
  'destiny.localGroup.validation': 'Únase al grupo local',
  'destiny.density.validation': 'Entrar con Densidad',
  'destiny.tonnes.validation': 'Ingrese las toneladas',
  'destiny.volume.validation': 'Entrar con Volumen',
  'destiny.input.validation': 'Entrar con Entrada',
  'destiny.active.validation': 'Seleccione una opción',
  'destiny.type.validation': 'Seleccione una opción',
  'destinySubclassification.validation':
    'Por favor, ingrese una Subclasificación de Destino',

  'destiny.add.success': 'Destino añadido con éxito',
  'destiny.add.error': 'No se puede agregar el destino',
  'destiny.update.success': 'Destino actualizado correctamente',
  'destiny.update.error': 'No se puede actualizar el destino',
  'destiny.description.error':
    'Descripción existente para este tipo de material',
  'destiny.courtyard.error':
    'Destino asociado con uno o más patios actualmente activos',
  'destiny.activities.error':
    'No se pudo desactivar debido al vínculo con una frente activa. ',
  'destiny.courtyard.error':
    'Destino asociado con uno o más patios actualmente activos',
  'destiny.activities.error':
    'No se pudo desactivar debido al vínculo con una frente activa. ',
  'destiny.courtyard.error':
    'Destino asociado con uno o más patios actualmente activos',
  'destiny.link.add.success': 'Destino asociado con éxito',
  'destiny.link.exist.error': 'No se pudo asociar el Destino, ya está asociado',
  'destiny.link.add.success': 'Destino asociado con éxito',
  'destiny.link.error': 'No se pudo asociar el Destino',
  'destiny.link.activate.success': 'Asociación de Destino activada con éxito',
  'destiny.link.inactivate.success':
    'Asociación de Destino eliminada con éxito',

  'destiny.button.search': 'Búsqueda',
  'destiny.button.clean': 'Limpio',

  'destiny.column.polygon.color': 'Color del polígono',
  'destiny.column.polygon.no.found': 'No polígono',
  'destiny.save.polygon.confirm': '¿Guardar polígono?',

  'destiny.label.quantity.options.bascula': 'Cantidad de opciones bascula',
  'destiny.quantity.options.bascula.validation':
    'Entrar con cantidad de opciones bascula',
  'destiny.quantity.options.bascula.error.value':
    'Valor inválido para cantidad de opciones bascula',
  'destiny.quantity.options.bascula.error':
    'Error al ingresar la cantidad de opciones bascula',
  'destiny.quantity.options.bascula.success':
    'Cantidad de opciones bascula actualizada con éxito',
  'destiny.quantity.options.bascula.no.change': 'No hay cambios',
  'destiny.import.already.exists.code': 'El código de destino ya existe',
  'destiny.error.getting.destinations': 'Error al obtener destinos',

  // Area de Segurança
  'security.area.label.code': 'Código',
  'security.area.label.description': 'Descripción',
  'security.area.label.speed': 'Velocidad(Km/h)',
  'security.area.label.active': 'Activo',
  'security.area.label.startDate': 'Fecha de inicio',
  'security.area.label.endDate': 'Fecha final',
  'security.area.label.distance': 'Distancia máxima de seguridad (m)',
  'security.area.label.climate': 'Climatizado',

  'security.area.code.validation': 'Inserte el código',
  'security.area.active.validation': 'Seleccionar opción',
  'security.area.speed.validation': 'Entrar con velocidad',
  'security.area.description.validation': 'Ingrese la descripción',
  'security.area.distance.validation':
    'Introduce la distancia máxima de seguridad',
  'security.area.climate.validation': 'Entra con el clima',
  'security.area.placeholder.dateStart': 'Fecha de inicio',
  'security.area.placeholder.dateEnd': 'Fecha final',
  'securityArea.save.polygon.confirm': '¿Guardar polígono?',

  // Especificação de Material
  'materialSpecification.column.ID': 'ID',
  'materialSpecification.column.code': 'Código',
  'materialSpecification.column.description': 'Descripción',
  'materialSpecification.column.dateRegister': 'Registro de fecha',
  'materialSpecification.column.userRegister': 'Registro de usuario',
  'materialSpecification.column.active': 'Activo',
  'materialSpecification.column.inactive': 'Inactivo',

  'materialSpecification.add.title': 'Añadir especificación de material',
  'materialSpecification.update.title': 'Actualizar especificación de material',
  'materialSpecification.label.inactive': 'Inactivo',
  'materialSpecification.label.active': 'Activo',
  'materialSpecification.label.ID': 'ID',
  'materialSpecification.label.code': 'Código',
  'materialSpecification.label.description': 'Descripción',
  'materialSpecification.label.dateRegister': 'Registro de fecha',
  'materialSpecification.label.userRegister': 'Registro de usuario',

  'materialSpecification.code.validation': 'Inserte el código',
  'materialSpecification.description.validation': 'Introduce la descripción',
  'materialSpecification.active.validation': 'Introduce una opción',

  'materialSpecification.add.success':
    'Especificación de material añadida con éxito',
  'materialSpecification.add.error':
    'No se pudo agregar la especificación del material',
  'materialSpecification.update.success':
    'Especificación de materiales actualizada con éxito',
  'materialSpecification.update.error':
    'No se pudo actualizar la especificación del material',

  'materialSpecification.button.search': 'Búsqueda',
  'materialSpecification.button.clean': 'Limpio',
  'materialSpecification.placeholder.selectEspecification':
    'Seleccionar Especificación de Material',

  // Especificação de Material
  'materialType.column.ID': 'ID',
  'materialType.column.description': 'Descripción',
  'materialType.column.specification': 'Especificación de material',
  'materialType.column.classification': 'Clasificación',
  'materialType.column.dateRegister': 'Registro de fecha',
  'materialType.column.userRegister': 'Registro de usuario',
  'materialType.column.active': 'Activo',

  'materialType.add.title': 'Agregar tipo de material',
  'materialType.update.title': 'Actualizar tipo de material',
  'materialType.label.inactive': 'Inactivo',
  'materialType.label.active': 'Activo',
  'materialType.label.ID': 'ID',
  'materialType.label.code': 'Código',
  'materialType.label.description': 'Descripción',
  'materialType.label.specification': 'Especificación de material',
  'materialType.label.classification': 'Clasificación',
  'materialType.label.dateRegister': 'Registro de fecha',
  'materialType.label.userRegister': 'Registro de usuario',

  'materialType.code.validation': 'Inserte el código',
  'materialType.description.validation': 'Introduce la descripción',
  'materialType.specification.validation':
    'Ingrese la especificación del material',
  'materialType.classification.validation': 'Ingrese la Clasificación',
  'materialType.active.validation': 'Introduce una opción',

  'materialType.add.success': 'Tipo de material añadido con éxito',
  'materialType.add.error': 'No se pudo agregar el tipo de material',
  'materialType.update.success': 'Tipo de material actualizado con éxito',
  'materialType.update.error': 'No se pudo actualizar el tipo de material',

  'materialType.button.search': 'Búsqueda',
  'materialType.button.clean': 'Limpio',

  // Teores
  'content.column.ID': 'ID',
  'content.column.description': 'Descripción',
  'content.column.code': 'Código',
  'content.column.active': 'Activo',
  'content.column.minLimit': 'Límite Inferior',
  'content.column.maxLimit': 'Límite Máximo',
  'content.column.priority': 'Prioridad',
  'content.column.dateRegister': 'Registro de fecha',
  'content.column.userRegister': 'Registro de usuario',

  'content.add.title': 'Agregar contenido',
  'content.update.title': 'Actualizar contenido',
  'content.label.inactive': 'Inactivo',
  'content.label.active': 'Activo',
  'content.label.ID': 'ID',
  'content.label.code': 'Código',
  'content.label.description': 'Descripción',
  'content.label.minLimit': 'Límite mínimo',
  'content.label.maxLimit': 'Límite máximo',
  'content.label.priority': 'Prioridad',
  'content.label.dateRegister': 'Registro de fecha',
  'content.label.userRegister': 'Registro de usuario',

  'content.code.validation': 'Inserte el código',
  'content.description.validation': 'Introduce la descripción',
  'content.minLimit.validation': 'Introduzca el límite mínimo',
  'content.maxLimit.validation': 'Introduzca el límite máximo',
  'content.priority.validation': 'Entrar con Prioridad',
  'content.specification.validation': 'Ingrese la especificación del material',
  'content.classification.validation': 'Introduce la clasificación',
  'content.active.validation': 'Introduce una opción',

  'content.add.success': 'Contenido añadido con éxito',
  'content.add.error': 'No se puede agregar contenido',
  'content.update.success': 'Contenido actualizado correctamente',
  'content.update.error': 'No se puede actualizar el contenido',

  'content.button.search': 'Búsqueda',
  'content.button.clean': 'Limpio',

  // Polygon
  'polygon.add.success': 'Polígono añadido con éxito',

  'virtual.fence.label.description': 'Descripción',
  'virtual.fence.label.active': 'Activo',
  'virtual.fence.label.color': 'Color',
  'virtual.fence.title': 'Cerca Virtual',
  'virtual.fence.add.title': 'Agregar Cerca Virtual',
  'virtual.fence.edit.title': 'Editar Cerca Virtual',
  'virtual.fence.add.error': 'No se pudo agregar la Cerca Virtual',
  'virtual.fence.update.success': 'Cerca Virtual actualizada correctamente',
  'virtual.fence.add.success': 'Cerca Virtual añadida con éxito',
  'virtual.fence.update.error': 'No se pudo actualizar la Cerca Virtual',
  'virtual.fence.unknowing.error': 'Error desconocido',
  'virtual.fence.save.polygon.confirm': '¿Guardar polígono?',
  'virtual.fence.description.validation': 'Introduce la descripción',
  'virtual.fence.active.validation': 'Introduce una opción',
  'virtual.fence.color.validation': 'Introduce el color',

  // Content - Teor - Origem
  'sourceContent.validation.minimumLimit':
    'Consulta el valor mínimo del contenido registrado',
  'sourceContent.validation.maximumLimit':
    'Consulta el valor máximo del contenido registrado',

  'source.material.validation':
    'Se requieren material y especificación de material',
  'source.material.validation.invalid':
    'Algún material o especificación de material no es válido',
  'destiny.material.validation':
    'Se requieren material y especificación de material',
  'destiny.material.validation.invalid':
    'Algún material o especificación de material no es válido',
  'source.material.validation.duplicated':
    'Material y Especificación de Material están duplicados',
  'destiny.material.validation.duplicated':
    'Material y Especificación de Material están duplicados',
}
