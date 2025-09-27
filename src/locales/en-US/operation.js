export default {
  'operation.drawer.timeline': 'Timeline of operations',
  'operation.drawer.title': 'Operation',
  'operation.label.equipment': 'Equipment',
  'operation.label.task': 'Task',
  'operation.label.addDestination': 'Add more destination / materials',
  'operation.label.startDateAndTime': 'Start date and time',
  'operation.label.startHourmeter': 'Start hourmeter',
  'operation.label.observation': 'Note',
  'operation.label.source': 'Source',
  'operation.label.button.Add': 'Add New',
  'operation.label.button.Update': 'Update',
  'operation.question.deallocate':
    'Are you sure you want to move the equipment?',
  'operation.yes': 'Yes',
  'operation.no': 'No',
  'operation.deallocate': 'Deallocate',
  'operation.occurence': 'Occurence',
  'operation.noActivity': 'NO ACTIVITY',
  'operation.loadMessage': 'All items have been loaded',
  'operation.info.dmt':
    'Planned Full Distance (meters) - Information entered in activity registration. Executed Full Distance - considers the moving average of current shift cycles.',
  'operation.info.mass':
    'Planned Mass (Tons). The value of the planned mass comes from the source register in the Tonnes field. / Busy Mass (Tons). The value of the mass moved is the sum of the mass of all trips according to the activity. / Remaining Mass (Tons). Formula: Remaining Mass = Movemented Mass (Exec Mass) - Planned Mass (Pla Mass)',
  'operation.info.cycle':
    'Cycle time. The cycle time value considers the moving average of the cycles of the current activity shift.',
  'operation.info.cycleTime':
    'Machine Loading Time. The machine load time value considers the moving average of the last loads indicated by the operator logged into the embedded system.',
  'operation.info.machineHo':
    'The machine idleness (Oc) considers the moving average of the last loads indicated Variables: SUMHT = Sum of all hours worked in the moving average period. SUMHTEF = Sum of all effective hours worked in the period of mobile media. Formula: Oc = ((((SUMHT-SUMHTEF) / SUMHT) * 100) Note: In the event of an occurrence linked to the HM time category, all data prior to this occurrence will be discarded from the calculation. ',
  'operation.info.dmtEmpty':
    'Empty Distance (meters) - considers the moving average of the last 10 activity cycles.',
  'operation.observation.title': 'Note',
  'operation.title.teams': 'Teams',
  'operation.title.shifts': 'Shifts',
  'operation.title.ValidityOfShifts': 'Validity Of Shifts',
  'operation.title.companyCostCenter': 'Company Cost Center',
  'operation.title.productionTypeCostCenter': 'Type Production Cost Center',
  'operation.title.frontsLocalGroups': 'Fronts Local Groups',
  'operation.title.frontsType': 'Fronts Type',
  'operation.title.activity': 'Activities',
  'operation.title.activitySituation': 'Activity Situation',
  'operation.title.userSector': 'Sector',

  'operation.observation.result.sucess': 'Updated note',
  'operation.observation.result.error': 'Error updating note',
  'operation.observation.required': 'It is necessary to enter a note!',

  'operation.column.ID': 'ID',
  'operation.column.description': 'Description',
  'operation.column.dateStart': 'Date Start',
  'operation.column.dateEnd': 'Data End',
  'operation.column.active': 'Active',
  'operation.column.hourStart': 'Hour Start',
  'operation.column.hourEnd': 'Hour End',
  'operation.column.term': 'Term',
  'operation.column.userRegister': 'User Registration',
  'operation.column.registerDate': 'Register Date',

  // Validity Of Shifts
  'ValidityOfShifts.add.title': 'Add Validity Shift',
  'ValidityOfShifts.update.title': 'Update Validity Shift',
  'ValidityOfShifts.label.inactive': 'Inactive',
  'ValidityOfShifts.label.active': 'Active',
  'ValidityOfShifts.label.description': 'Description',
  'ValidityOfShifts.label.dateStart': 'Date Start',
  'ValidityOfShifts.label.dateEnd': 'Data End',
  'ValidityOfShifts.label.userRegister': 'User Registration',
  'ValidityOfShifts.label.registerDate': 'Date Start',
  'ValidityOfShifts.label.lastEditDate': 'Last Edit Date',

  'ValidityOfShifts.placeholder.dateStart': 'Date Start',
  'ValidityOfShifts.placeholder.dateEnd': 'Date End',

  'ValidityOfShifts.active.validation': 'Enter an option',
  'ValidityOfShifts.description.validation': 'Enter the description',
  'ValidityOfShifts.dateStart.validation': 'Enter the start date',
  'ValidityOfShifts.dateEnd.validation': 'Enter the end date',
  'ValidityOfShifts.validation.Unique.Description': 'Description not allowed',

  'ValidityOfShifts.add.success': 'Shift term added successfully',
  'ValidityOfShifts.add.error': 'Could not add Shift Term',
  'ValidityOfShifts.update.success': 'Shift term updated successfully',
  'ValidityOfShifts.update.error': 'Shift Term could not be updated',

  'ValidityOfShifts.button.search': 'Search',
  'ValidityOfShifts.button.clean': 'Clean',

  // Turnos
  'shifts.add.title': 'Add Shift',
  'shifts.update.title': 'Update Shift',
  'shifts.label.inactive': 'Inactive',
  'shifts.label.active': 'Active',
  'shifts.label.description': 'Description',
  'shifts.label.hourStart': 'Hour Start',
  'shifts.label.hourEnd': 'Hour End',
  'shifts.label.initials': 'Initials',
  'shifts.label.term': 'Validity',
  'shifts.label.hoursHorizons': 'Hours Horizons',

  'shifts.placeholder.hourStart': 'Hour Start',
  'shifts.placeholder.hourEnd': 'Hour End',

  'shifts.active.validation': 'Enter an option',
  'shifts.description.validation': 'Enter the description',
  'shifts.hourStart.validation': 'Enter the hour start',
  'shifts.hourEnd.validation': 'Enter the hour end',
  'shifts.initials.validation': 'Enter the initials',
  'shifts.hoursHorizons.validation': 'Entre com as horas Horizontes',
  'shifts.term.validation': 'Enter the term',

  'shifts.add.success': 'Shift added successfully',
  'shifts.add.error': 'Could not add Shift',
  'shifts.update.success': 'Shift updated successfully',
  'shifts.update.error': 'Couldnt update Shift',
  'shifts.button.search': 'Search',
  'shifts.button.clean': 'Clean',
  'shifts.help.breakDay':
    'Pay attention to the day break (when the end time is less than the start time)',

  // Team
  'team.column.ID': 'ID',
  'team.column.initials': 'Initials',
  'team.column.description': 'Description',
  'team.column.dateRegister': 'Register Date',
  'team.column.userRegister': 'Register User',
  'team.column.active': 'Active',

  'team.add.title': 'Add Team',
  'team.update.title': 'Update Team',
  'team.label.inactive': 'Inactive',
  'team.label.active': 'Active',
  'team.label.ID': 'ID',
  'team.label.initials': 'Initials',
  'team.label.description': 'Description',
  'team.label.dateRegister': 'Register Date',
  'team.label.userRegister': 'Register User',

  'team.initials.validation': 'Enter the initials',
  'team.description.validation': 'Enter the description',
  'team.active.validation': 'Enter an option',

  'team.add.success': 'Team added successfully',
  'team.add.error': 'Couldnt add Team',
  'team.update.success': 'Team updated successfully',
  'team.update.error': 'Class could not be updated',

  'team.button.search': 'Search',
  'team.button.clean': 'Clean',

  'operation.add.success': 'Operation added successfully.',
  'operation.update.success': 'Operation changed successfully.',
  'operation.add.error': 'The operation could not be added.',

  // #region  warning
  'operation.update.warning':
    'It is not allowed to change the current operation, do it through the flow screen.',
  // #endregion

  // Frentes Grupos Locais
  'frontsLocalGroups.column.ID': 'ID',
  'frontsLocalGroups.column.description': 'Description',
  'frontsLocalGroups.column.active': 'Active',
  'frontsLocalGroups.column.dateRegister': 'Registration Date',
  'frontsLocalGroups.column.userRegister': 'User Registration',

  'frontsLocalGroups.add.title': 'Add Fronts Local Groups',
  'frontsLocalGroups.update.title': 'Update Fronts Local Groups',
  'frontsLocalGroups.label.ID': 'ID',
  'frontsLocalGroups.label.description': 'Description',
  'frontsLocalGroups.label.active': 'Active',
  'frontsLocalGroups.label.inactive': 'Inactive',
  'frontsLocalGroups.label.dateRegister': 'Registration Date',
  'frontsLocalGroups.label.userRegister': 'User Registration',

  'frontsLocalGroups.description.validation': 'Enter the description',
  'frontsLocalGroups.active.validation': 'Select an option',

  'frontsLocalGroups.add.success': 'Fronts Local Groups added successfully',
  'frontsLocalGroups.add.error': 'Could not add Fronts Local Groups',
  'frontsLocalGroups.update.success':
    'Fronts Local Groups updated successfully',
  'frontsLocalGroups.update.error': 'Could not update Fronts Local Groups',

  'frontsLocalGroups.button.search': 'Search',
  'frontsLocalGroups.button.clean': 'Clear',

  // Front Tipos
  'frontsType.column.ID': 'ID',
  'frontsType.column.description': 'Description',
  'frontsType.column.active': 'Active',
  'frontsType.column.dateRegister': 'Register Date',
  'frontsType.column.userRegister': 'Register User',

  'frontsType.add.title': 'Add Front Type',
  'frontsType.update.title': 'Update Front Type',
  'frontsType.label.ID': 'ID',
  'frontsType.label.description': 'Description',
  'frontsType.label.active': 'Active',
  'frontsType.label.dateRegister': 'Register Date',
  'frontsType.label.userRegister': 'Register User',

  'frontsType.description.validation': 'Enter the description',
  'frontsType.active.validation': 'Select an Option',

  'frontsType.add.success': 'Front Type added successfully',
  'frontsType.add.error': 'Couldnt add Front Type',
  'frontsType.update.success': 'Front Type updated successfully',
  'frontsType.update.error': 'Front Type could not be updated',

  'frontsType.button.search': 'Search',
  'frontsType.button.clean': 'Clean',

  // Company Cost Center
  'companyCostCenter.column.ID': 'ID',
  'companyCostCenter.column.description': 'Description',
  'companyCostCenter.column.active': 'Active',
  'companyCostCenter.column.dateRegister': 'Register Date',
  'companyCostCenter.column.userRegister': 'Register User',

  'companyCostCenter.add.title': 'Add Company Cost Center',
  'companyCostCenter.update.title': 'Update Company Cost Center',
  'companyCostCenter.label.ID': 'ID',
  'companyCostCenter.label.description': 'Description',
  'companyCostCenter.label.active': 'Active',
  'companyCostCenter.label.inactive': 'Inactive',
  'companyCostCenter.label.dateRegister': 'Register Date',
  'companyCostCenter.label.userRegister': 'Register User',

  'companyCostCenter.description.validation': 'Enter the description',
  'companyCostCenter.active.validation': 'Enter an option',

  'companyCostCenter.add.success': 'Company Cost Center added successfully',
  'companyCostCenter.add.error': 'Couldnt add Company Cost Center',
  'companyCostCenter.update.success':
    'Company Cost Center updated successfully',
  'companyCostCenter.update.error': 'Company Cost Center could not be updated',

  'companyCostCenter.button.search': 'Search',
  'companyCostCenter.button.clean': 'Clean',

  // Company Cost Center
  'productionTypeCostCenter.column.ID': 'ID',
  'productionTypeCostCenter.column.description': 'Description',
  'productionTypeCostCenter.column.active': 'Active',
  'productionTypeCostCenter.column.dateRegister': 'Register Date',
  'productionTypeCostCenter.column.userRegister': 'Register User',

  'productionTypeCostCenter.add.title': 'Add Production Type Cost Center',
  'productionTypeCostCenter.update.title': 'Update Production Type Cost Center',
  'productionTypeCostCenter.label.ID': 'ID',
  'productionTypeCostCenter.label.description': 'Description',
  'productionTypeCostCenter.label.active': 'ACTIVE',
  'productionTypeCostCenter.label.inactive': 'INACTIVE',
  'productionTypeCostCenter.label.dateRegister': 'Register Date',
  'productionTypeCostCenter.label.userRegister': 'Register User',

  'productionTypeCostCenter.description.validation': 'Enter the description',
  'productionTypeCostCenter.active.validation': 'Enter an option',

  'productionTypeCostCenter.add.success':
    'Production Type Cost Center added successfully',
  'productionTypeCostCenter.add.error':
    'Couldnt add Production Type Cost Center',
  'productionTypeCostCenter.update.success':
    'Production Type Cost Center updated successfully',
  'productionTypeCostCenter.update.error':
    'Production Type Cost Center could not be updated',

  'productionTypeCostCenter.button.search': 'Search',
  'productionTypeCostCenter.button.clean': 'Clean',

  // Atividade
  'activity.column.ID': 'ID',
  'activity.column.costCenterRating': 'Cost Center Rating',
  'activity.column.code': 'Code',
  'activity.column.description': 'Description',
  'activity.column.equipment': 'Equipment',
  'activity.column.source': 'Source',
  'activity.column.destiny': 'Destiny',
  'activity.column.material': 'Material',
  'activity.column.situation': 'Situation',
  'activity.column.journeyDistance': 'Journey Distance',
  'activity.column.emptyDistance': 'Empty Distance (m)',
  'activity.column.fullDistance': 'Full Distance (m)',
  'activity.column.totalDistance': 'Total Distance (m)',
  'activity.column.dateRegister': 'Register Date',
  'activity.column.userRegister': 'User Register',

  'activity.options.active': 'ACTIVE',
  'activity.options.finished': 'FINISHED',

  'activity.add.title': 'Add Activity',
  'activity.update.title': 'Update Activity',
  'activity.label.type': 'Type',
  'activity.label.costCenterRating': 'Cost Center Rating',
  'activity.label.code': 'Code',
  'activity.label.description': 'Description',
  'activity.label.source': 'Source',
  'activity.label.destiny': 'Destiny',
  'activity.label.situation': 'Situation',
  'activity.label.journeyDistance': 'Journey Distance',
  'activity.label.startDate': 'Start Date',
  'activity.label.endDate': 'End Date',

  'activity.costCenterRating.validation': 'Enter the description',
  'activity.code.validation': 'Enter the code',
  'activity.description.validation': 'Enter the description',
  'activity.source.validation': 'Enter the source',
  'activity.destiny.validation': 'Enter the destiny',
  'activity.optional.destinies':
    'Optional destinies, leave blank if not applicable',
  'activity.situation.validation': 'Enter the situation',
  'activity.journeyDistance.validation': 'Enter the journey distance',
  'activity.startDate.validation': 'Enter the start date',
  'activity.endDate.validation': 'Enter the end date',

  'activity.add.success': 'Activity added successfully',
  'activity.add.error': 'Unable to add Activity',
  'activity.update.success': 'Activity updated successfully',
  'activity.update.error': 'Unable to update Activity',
  'activity.finalize.error':
    'It was not possible to finalize activity due to the following allocated equipment',

  'activity.button.search': 'Search',
  'activity.button.clean': 'Clean',
  'activity.allocated.title': 'Equipments allocate',

  //#region Resumo Operacional
  'operation.summary.title': 'Operational Summary',
  'operation.summary.equipmentLoading': 'Tag charge',
  'operation.summary.origin': 'Origin',
  'operation.summary.destiny': 'Destiny',
  'operation.summary.countEquipments': 'Quantity trucks',
  'operation.summary.tagsEquipments': 'Tag',
  'operation.summary.quantityCharge': 'Fleet load',
  'operation.summary.quantityTransport': 'Transport Fleet',
  'operation.summary.inactivity': 'In activity',
  'operation.summary.qtdInActivity': 'Quantity in activity',
  'operation.summary.noactivity': 'No activity',
  'operation.summary.qtdNoActivity': 'Quantity no activity',
  'operation.summary.typeMaterial': 'Material',
  'operation.summary.fleet': 'Fleet',
  'operation.summary.equipmentType': 'Equipment Type',
  'operation.summary.workHours': 'Work Hours',
  'operation.summary.amoutWorkHours': 'Amount of HT',
  'operation.summary.idleHours': 'Idle Hours',
  'operation.summary.amoutIdleHours': 'Amount of HO',
  'operation.summary.maintenance': 'Maintenance Hours',
  'operation.summary.amoutMaintenance': 'Amount of HM',
  'operation.summary.othersCategory': 'Other Categories',
  'operation.summary.amoutOthersCategory': 'Amount of Other Categories',
  'operation.summary.HNACategory': 'Unplanned Idle Hours',
  'operation.summary.amountHNACategory': 'Quantity HNA',
  'operation.summary.amountEquipments': 'Total Equipment',
  'operation.summary.tagTransport': 'Tag Transport',
  'operation.summary.quantity': 'Qty.',
  'operation.summary.timeCategory': 'Time Category',
  'operation.summary.occurrence': 'Occurrence',
  'operation.summary.tags': 'Tags',
  'operation.summary.equipmentQuantity': 'Quantity of Equipment',
  'operation.summary.noActivity': 'No activity',
  'operation.alert.msg':
    'The equipment {Tag} changed the activity to {Atividade} at {DataInicio} by the operator {Operador}',
  'operation.alert.title': 'Alert of change of activity by the embedded',
  'operation.fatigue.alert.title': 'Alert of fatigue',
  'operation.fatigue.alert.msg':
    'The equipment {Tag} operated by {Operador} triggered the occurrence {Descricao}, by activating the fatigue button on {DataInicio}',
  'operation.occurrence.alert.title': 'Operator omission alert',
  'operation.occurrence.alert.msg':
    'Equipment {Tag}, operated by {Operador}, has taken over the occurrence {Descricao} on {DataHoraInicio}',
  //#endregion Resumo Operacional
}
