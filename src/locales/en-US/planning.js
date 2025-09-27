export default {
  'planning.drawer.title': 'planning',
  'planning.label.equipment': 'Equipment',
  'planning.label.task': 'Task',
  'planning.label.startDateAndTime': 'Start date and time',
  'planning.label.startHourmeter': 'Start hourmeter',
  'planning.label.observation': 'Note',
  'planning.label.source': 'Source',
  'planning.label.button.Add': 'Add New',
  'planning.label.button.Update': 'Update',

  'planning.question.deallocate':
    'Are you sure you want to move the equipment?',
  'planning.yes': 'Yes',
  'planning.no': 'No',
  'planning.deallocate': 'Deallocate',
  'planning.occurence': 'Occurence',
  'planning.noActivity': 'NO ACTIVITY',
  'planning.loadMessage': 'All items have been loaded',
  'planning.info.dmt':
    'Planned dmt (KM). The planned value comes from registering the activity in the Dmt field. /Dmt executed (KM). The value of the dmt executed considers the moving average of the cycles of the current shift of the activity.',
  'planning.info.mass':
    'Planned Mass (Tons). The value of the planned mass comes from the source register in the Tonnes field. / Busy Mass (Tons). The value of the mass moved is the sum of the mass of all trips according to the activity. / Remaining Mass (Tons). Formula: Remaining Mass = Movemented Mass (Exec Mass) - Planned Mass (Pla Mass)',
  'planning.info.cycle':
    'Cycle time. The cycle time value considers the moving average of the cycles of the current activity shift.',
  'planning.info.cycleTime':
    'Machine Loading Time. The machine load time value considers the moving average of the last loads indicated by the operator logged into the embedded system.',
  'planning.info.machineHo':
    'The machine idleness (Oc) considers the moving average of the last loads indicated Variables: SUMHT = Sum of all hours worked in the moving average period. SUMHTEF = Sum of all effective hours worked in the period of mobile media. Formula: Oc = ((((SUMHT-SUMHTEF) / SUMHT) * 100) Note: In the event of an occurrence linked to the HM time category, all data prior to this occurrence will be discarded from the calculation. ',
  'planning.observation.title': 'Note',
  'planning.title.source': 'Source',
  'planning.title.destiny': 'Destiny',
  'planning.title.MaterialSpecification': 'Material Specifications',
  'planning.title.materialType': 'Material type',
  'planning.title.content': 'Content',
  'planning.observation.result.success': 'Updated note',
  'planning.observation.result.error': 'Error updating note',
  'planning.observation.required': 'It is necessary to enter a note!',

  'planning.column.ID': 'ID',
  'planning.column.description': 'Description',
  'planning.column.dateStart': 'Date Start',
  'planning.column.dateEnd': 'Data End',
  'planning.column.active': 'Active',
  'planning.column.hourStart': 'Hour Start',
  'planning.column.hourEnd': 'Hour End',
  'planning.column.term': 'Term',

  // Source

  'source.column.ID': 'ID',
  'source.column.description': 'Description',
  'source.column.dateRegister': 'Register Date',
  'source.column.userRegister': 'Register User',
  'source.column.active': 'Active',
  'source.column.volume': 'Capacity',
  'source.column.density': 'Density',
  'source.column.tonnes': 'Tonnes',
  'source.column.input': 'Input',
  'source.column.localGroup': 'Local Group',

  'source.add.title': 'Add Source',
  'source.update.title': 'Update Source',
  'souceSubclassification.add.title': 'Source Association',
  'sourceGrouping.label': 'Source Grouping',
  'source.label.ID': 'ID',
  'source.label.code': 'Code',
  'source.label.description': 'Description',
  'source.label.firePlan': 'Fire Plan',
  'source.label.cut': 'Cut - Mining Front',
  'source.label.localGroup': 'Local Group',
  'source.label.materialType': 'Material Type',
  'source.label.materialSpecification': 'Specification Material',
  'source.label.density': 'Density',
  'source.label.tonnes': 'Tonnes',
  'source.label.volume': 'Capacity',
  'source.label.input': 'Input',
  'source.label.active': 'Active',
  'source.label.dateRegister': 'Register Date',
  'source.label.userRegister': 'Register User',
  'source.label.type': 'Type',
  'source.label.color': 'Color',
  'source.label.lithology': 'Lithology',
  'source.label.apatite': 'Apatite',
  'source.label.lithotype': 'Lithotype',
  'source.label.ore': 'Content',
  'source.label.compositionRelation': 'Composition Relation',
  'source.label.moisture': 'Moisture',

  'source.ore.validation': 'Please enter the ore grade!',
  'source.apatite.validation': 'Please enter the apatite!',
  'source.lithology.validation': 'Please enter the lithology!',
  'source.localGroup.validation': 'Please enter the local group!',
  'source.color.validation': 'Please enter the color!',
  'source.code.validation': 'Enter the code',
  'source.description.validation': 'Enter the description',
  'source.description.error': 'Existing description for this Material Type',
  'source.firePlan.validation': 'Enter the Fire Plan',
  'source.cut.validation': 'Enter the Cut',
  'source.materialType.validation': 'Enter the Material Type',
  'source.density.validation': 'Enter the density',
  'source.tonnes.validation': 'Enter the tonnes',
  'source.volume.validation': 'Enter the volume',
  'source.input.validation': 'Enter the Input',
  'source.active.validation': 'Select an Option',
  'sourceSubclassification.validation':
    'Please enter a Source Subclassification',
  'destinySubclassification.validation':
    'Please enter a Destiny Subclassification',

  'source.add.success': 'Source added successfully',
  'source.add.error': 'Couldnt add Source',
  'source.update.success': 'Source updated successfully',
  'source.update.error': 'Source could not be updated',
  'source.activities.error':
    'Could not deactivate due to association with active front.',
  'source.link.add.success': 'Source successfully associated',
  'source.link.exist.error': 'Unable to associate Source, already associated',
  'source.link.add.success': 'Source successfully associated',
  'source.link.error': 'Unable to associate Source',
  'source.link.activate.success': 'Source association successfully activated',
  'source.link.inactivate.success': 'Source association successfully removed',

  'source.button.search': 'Search',
  'source.button.clean': 'Clean',

  'source.column.polygon.color': 'Polygon Color',
  'source.column.polygon.no.found': 'No polygon',

  // Destiny
  'destiny.column.ID': 'ID',
  'destiny.column.description': 'Description',
  'destiny.column.dateRegister': 'Register Date',
  'destiny.column.userRegister': 'Register User',
  'destiny.column.active': 'Active',
  'destiny.column.volume': 'Capacity',
  'destiny.column.density': 'Density',
  'destiny.column.tonnes': 'Tonnes',
  'destiny.column.input': 'Input',
  'destiny.column.localGroup': 'Local Group',

  'destiny.add.title': 'Add Destiny',
  'destiny.update.title': 'Update Destiny',
  'destiny.import.title': 'Import Destinations',
  'destinySubclassification.add.title': 'Destiny Association',
  'destinyGrouping.label': 'Destination Grouping',
  'destiny.label.ID': 'ID',
  'destiny.label.code': 'Code',
  'destiny.label.description': 'Description',
  'destiny.label.tonnes': 'Tonnes',
  'destiny.label.active': 'Active',
  'destiny.label.dateRegister': 'Register Date',
  'destiny.label.userRegister': 'Register User',
  'destiny.label.type': 'Type',
  'destiny.label.color': 'Color',
  'destiny.label.materialType': 'Material Type',
  'destiny.label.materialSpecification': 'Specification Material',

  'destiny.code.validation': 'Enter the code',
  'destiny.color.validation': 'Please enter the color!',
  'destiny.description.validation': 'Enter the description',
  'destiny.firePlan.validation': 'Enter the Fire Plan',
  'destiny.cut.validation': 'Enter the Cut',
  'destiny.materialType.validation': 'Enter the Material Type',
  'destiny.localGroup.validation': 'Entre the Local Group',
  'destiny.density.validation': 'Enter the density',
  'destiny.tonnes.validation': 'Enter the tonnes',
  'destiny.volume.validation': 'Enter the volume',
  'destiny.input.validation': 'Enter the Input',
  'destiny.active.validation': 'Select an Option',
  'destiny.type.validation': 'Select an Option',

  'destiny.add.success': 'Destiny added successfully',
  'destiny.add.error': 'Couldnt add Destiny',
  'destiny.update.success': 'Destiny updated successfully',
  'destiny.update.error': 'Destiny ould not be updated',
  'destiny.description.error': 'Existing description for this Material Type',
  'destiny.courtyard.error':
    'Destination associated with one or more currently active yard(s)',
  'destiny.activities.error':
    'Could not deactivate due to association with active front.',
  'destiny.courtyard.error':
    'Destination associated with one or more currently active yard(s)',

  'destiny.link.add.success': 'Destination linked successfully',
  'destiny.link.exist.error':
    'Could not link Destination, association already exists',
  'destiny.link.add.success': 'Destination linked successfully',
  'destiny.link.error': 'Could not link Destination',
  'destiny.link.activate.success':
    'Destination association activated successfully',
  'destiny.link.inactivate.success':
    'Destination association deactivated successfully',

  'destiny.button.search': 'Search',
  'destiny.button.clean': 'Clean',

  'destiny.column.polygon.color': 'Polygon Color',
  'destiny.column.polygon.no.found': 'No polygon',
  'destiny.save.polygon.confirm': 'Do you want to save the polygon?',

  'destiny.label.quantity.options.bascula': 'Quantity tipping locals options',
  'destiny.quantity.options.bascula.validation':
    'Enter the quantity tipping locals options',
  'destiny.quantity.options.bascula.error.value': 'Enter a valid value',
  'destiny.quantity.options.bascula.error':
    'Error saving quantity tipping locals options',
  'destiny.quantity.options.bascula.success':
    'Quantity tipping locals options saved successfully',
  'destiny.quantity.options.bascula.no.change': 'No change',
  'destiny.import.already.exists.code': 'Destination code already exists',
  'destiny.error.getting.destinations': 'Error getting destinations',

  // Security Area
  'security.area.label.code': 'Code',
  'security.area.label.description': 'Description',
  'security.area.label.speed': 'Speed',
  'security.area.label.active': 'Active',
  'security.area.label.startDate': 'Start Date',
  'security.area.label.endDate': 'End Date',
  'security.area.label.distance': 'Maximum Security Distance (m)',
  'security.area.label.climate': 'Climate',

  'security.area.code.validation': 'Enter the code',
  'security.area.active.validation': 'Select an Option',
  'security.area.speed.validation': 'Enter the speed',
  'security.area.description.validation': 'Enter the description',
  'security.area.distance.validation': 'Enter with maximum security distance',
  'security.area.climate.validation': 'Enter with climate',
  'security.area.placeholder.dateStart': 'Initial Date',
  'security.area.placeholder.dateEnd': 'Final Date',
  'securityArea.save.polygon.confirm': 'Do you want to save the polygon?',

  // Material Specification
  'materialSpecification.column.ID': 'ID',
  'materialSpecification.column.code': 'Code',
  'materialSpecification.column.description': 'Description',
  'materialSpecification.column.dateRegister': 'Register Date',
  'materialSpecification.column.userRegister': 'Register User',
  'materialSpecification.column.active': 'Active',
  'materialSpecification.column.inactive': 'Inactive',

  'materialSpecification.add.title': 'Add Material Specification',
  'materialSpecification.update.title': 'Update Material Specification',
  'materialSpecification.label.inactive': 'Inactive',
  'materialSpecification.label.active': 'Active',
  'materialSpecification.label.ID': 'ID',
  'materialSpecification.label.code': 'Code',
  'materialSpecification.label.description': 'Description',
  'materialSpecification.label.dateRegister': 'Register Date',
  'materialSpecification.label.userRegister': 'Register User',

  'materialSpecification.code.validation': 'Enter the code',
  'materialSpecification.description.validation': 'Enter the description',
  'materialSpecification.active.validation': 'Enter an option',

  'materialSpecification.add.success':
    'Material Specification added successfully',
  'materialSpecification.add.error': 'Couldnt add Material Specification',
  'materialSpecification.update.success':
    'Material Specification updated successfully',
  'materialSpecification.update.error':
    'Material Specification could not be updated',

  'materialSpecification.button.search': 'Search',
  'materialSpecification.button.clean': 'Clean',
  'materialSpecification.placeholder.selectEspecification':
    'Select the Material Specification',

  // Material Type
  'materialType.column.ID': 'ID',
  'materialType.column.description': 'Description',
  'materialType.column.specification': 'Material Specification',
  'materialType.column.classification': 'Classification',
  'materialType.column.dateRegister': 'Register Date',
  'materialType.column.userRegister': 'Register User',
  'materialType.column.active': 'Active',

  'materialType.add.title': 'Add Material Type',
  'materialType.update.title': 'Update Material Type',
  'materialType.label.inactive': 'Inactive',
  'materialType.label.active': 'Active',
  'materialType.label.ID': 'ID',
  'materialType.label.specification': 'Specification',
  'materialType.label.description': 'Description',
  'materialType.label.classification': 'Classification',
  'materialType.label.dateRegister': 'Register Date',
  'materialType.label.userRegister': 'Register User',

  'materialType.code.validation': 'Enter the code',
  'materialType.description.validation': 'Enter the description',
  'materialType.specification.validation': 'Enter the material specification',
  'materialType.classification.validation': 'Enter the classfication',
  'materialType.active.validation': 'Enter an option',

  'materialType.add.success': 'Material Type added successfully',
  'materialType.add.error': 'Couldnt add Material Type',
  'materialType.update.success': 'Material Type updated successfully',
  'materialType.update.error': 'Material Type could not be updated',

  'materialType.button.search': 'Search',
  'materialType.button.clean': 'Clean',

  // Content
  'content.column.ID': 'ID',
  'content.column.description': 'Description',
  'content.column.code': 'Code',
  'content.column.active': 'Active',
  'content.column.minLimit': 'Min Limit',
  'content.column.maxLimit': 'Max Limit',
  'content.column.priority': 'Priority',
  'content.column.dateRegister': 'Register Date',
  'content.column.userRegister': 'Register User',

  'content.add.title': 'Add Content',
  'content.update.title': 'Update Content',
  'content.label.inactive': 'Inactive',
  'content.label.active': 'Active',
  'content.label.ID': 'ID',
  'content.label.code': 'Code',
  'content.label.specification': 'Specification',
  'content.label.description': 'Description',
  'content.label.minLimit': 'Min Limit',
  'content.label.maxLimit': 'Max Limit',
  'content.label.priority': 'Priority',
  'content.label.dateRegister': 'Register Date',
  'content.label.userRegister': 'Register User',

  'content.code.validation': 'Enter the code',
  'content.description.validation': 'Enter the description',
  'content.minLimit.validation': 'Enter the minimum limit',
  'content.maxLimit.validation': 'Enter the maximum limit',
  'content.priority.validation': 'Enter with priority',
  'content.specification.validation': 'Enter the material specification',
  'content.classification.validation': 'Enter the classification',
  'content.active.validation': 'Enter an option',

  'content.add.success': 'Material Type added successfully',
  'content.add.error': 'Couldnt add Material Type',
  'content.update.success': 'Material Type updated successfully',
  'content.update.error': 'Material Type could not be updated',
  'source.save.polygon.confirm': 'Do you want to save the polygon?',

  'content.button.search': 'Search',
  'content.button.clean': 'Clean',

  // Polygon
  'polygon.add.success': 'Polygon stored with success',

  'virtual.fence.label.description': 'Description',
  'virtual.fence.label.active': 'Active',
  'virtual.fence.label.color': 'Color',
  'virtual.fence.title': 'Virtual Fence',
  'virtual.fence.add.title': 'Add Virtual Fence',
  'virtual.fence.edit.title': 'Update Virtual Fence',
  'virtual.fence.add.error': 'It was not possible to add the Virtual Fence',
  'virtual.fence.update.success': 'Virtual Fence updated successfully',
  'virtual.fence.add.success': 'Virtual Fence added successfully',
  'virtual.fence.update.error':
    'It was not possible to update the Virtual Fence',
  'virtual.fence.unknowing.error': 'Unknown error',
  'virtual.fence.save.polygon.confirm': 'Do you want to save the polygon?',
  'virtual.fence.description.validation': 'Enter the description',
  'virtual.fence.active.validation': 'Select an Option',
  'virtual.fence.color.validation': 'Enter the color',

  // Content - Teor - Origem
  'sourceContent.validation.minimumLimit':
    'Check the minimum value of the registered content',
  'sourceContent.validation.maximumLimit':
    'Check the maximum value of the registered content',

  'source.material.validation':
    'Material and Material Specification are required',
  'source.material.validation.invalid':
    'Some Material or Material Specification are invalid',
  'destiny.material.validation':
    'Material and Material Specification are required',
  'destiny.material.validation.invalid':
    'Some Material or Material Specification are invalid',
  'source.material.validation.duplicated':
    'Material and Material Specification are duplicated',
  'destiny.material.validation.duplicated':
    'Material and Material Specification are duplicated',
}
