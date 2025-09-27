export default {
  'chargingProgramming.title': 'Rail Charging Programming',

  // #region modal add
  'chargingProgramming.add.title': 'Add Rail Charging Programming',
  'chargingProgramming.add.success':
    'Rail charging programming added successfully',
  'chargingProgramming.add.error': 'Error creating charging programming',

  'chargingProgramming.select.file.to.import': 'Select a file to import',
  'chargingProgramming.error.when.importing.wagons':
    'There are wagons with errors',
  'chargingProgramming.check.before.continuing': 'Check before continuing',
  'chargingProgramming.date.end.is.before.date.start':
    'The end date cannot be less than the start date',
  'chargingProgramming.date.start.is.after.date.end':
    'The start date cannot be greater than the end date',
  'chargingProgramming.select.loading.sources': 'Select loading sources',
  'chargingProgramming.headers.value.error':
    'The following headers have incorrect data',
  'chargingProgramming.enter.a.value': 'Enter a value',
  'chargingProgramming.error.already.exists.train':
    'A loading programming already exists with this Planning Code',
  'chargingProgramming.value.greater.than.wagons':
    'The value cannot be greater than the number of wagons',
  // #end region

  // #region modal update
  'chargingProgramming.update.title': 'Edit Rail Charging Programming',
  'chargingProgramming.update.success':
    'Rail charging programming changed successfully',
  'chargingProgramming.update.error': 'Error editing charging programming',
  // #end region

  // #region modal edit
  'chargingProgramming.edit.title': 'Edit wagon',
  'chargingProgramming.insert.value': 'Enter a value',
  'chargingProgramming.conflict': 'Value in conflict with another record',
  'chargingProgramming.range.max.less.than.range.min':
    'Range Max less than Range Min',
  'chargingProgramming.range.min.greater.than.range.max':
    'Range Min greater than Range Max',
  'chargingProgramming.error.edit': 'Error editing wagon',
  'chargingProgramming.success.edit': 'Wagon edited successfully',
  // #end region

  // #region Controles de programação
  'chargingProgramming.start.success': 'Programming started successfully',
  'chargingProgramming.finish.success': 'Programming completed successfully',
  'chargingProgramming.canceled.success': 'Programming canceled successfully',

  'chargingProgramming.start.error': 'Error starting programming',
  'chargingProgramming.error.there.is.already.a.program.in.progress':
    'There is already a program in progress',
  'chargingProgramming.error.there.are.scheduled.wagons.that.are.in.use':
    'Some wagons in this schedule are already allocated to another schedule that is currently running.',
  'chargingProgramming.error.final.identification':
    'Final identifier of the composition',
  'chargingProgramming.digits.that.the.final.identification.must.have':
    'The final identifier of the composition must have {quantityDigits} digits',
  'chargingProgramming.error.enter.the.final.identification.to.finalize':
    'Enter the final identifier of the composition  to complete the programming',

  'chargingProgramming.scale.data.not.found':
    'Unable to locate scale weight information for the entered identifier.',
  'chargingProgramming.wagons.not.found.in.scale.data':
    'The weight information for the entered identifier does not match this schedule.',
  'chargingProgramming.error.checking.final.identifier':
    'There was an error checking the final identifier.',
  'chargingProgramming.finish.anyway': 'Do you want to finish anyway?',
  // #end region

  // #region controle
  'chargingProgramming.start': 'Start',
  'chargingProgramming.finish': 'Finish',
  'chargingProgramming.cancel': 'Cancel',
  'chargingProgramming.schedule': 'Schedule',
  // #end region

  'chargingProgramming.start.charging': 'Start Loading',
  'chargingProgramming.select.schedule': 'Select a schedule',
  'chargingProgramming.label.schedule': 'Charging Programming',

  // #region confirmações
  'chargingProgramming.cancel.schedule':
    'Are you sure you want to cancel the schedule',
  'chargingProgramming.finish.schedule':
    'Are you sure you want to complete the programming',
  'chargingProgramming.start.schedule':
    'Are you sure you want to start programming',
  // #end region

  // #region label colunas
  'chargingProgramming.contamination': 'Contamination',
  'chargingProgramming.schedule.code': 'Planning Code',
  'chargingProgramming.number.of.wagons': 'Number of Wagons',
  'chargingProgramming.number.of.adjusted.wagons': 'Adjusted Number of Wagons',
  'chargingProgramming.number.of.compositions': 'Number of Locomotives',
  'chargingProgramming.wagons.tb.minimum': 'TB Minima Wagons',
  'chargingProgramming.label.train.type': 'Train Type',
  'chargingProgramming.label.composition': 'Composition',
  'chargingProgramming.label.field.error': 'Error line',
  'chargingProgramming.label.table': 'Table',
  'chargingProgramming.label.length': 'Length',
  'chargingProgramming.label.tu.wagons': 'TU Wagons',
  'chargingProgramming.label.tare.wagons': 'Tara Wagons',
  'chargingProgramming.label.train.weight': 'Weight Train',
  'chargingProgramming.label.table.capacity': 'Capacity table',
  'chargingProgramming.label.train.resume': 'Locomotive Summary',
  'chargingProgramming.label.repeated': 'repeated',
  // #end region

  // #region menu
  'menu.Basic.freightTerminal.controls.chargingProgramming':
    'Charging Programming',
  // #end region menu
  'chargingProgramming.error.invalid.params': 'Invalid parameters',
  'chargingProgramming.success.machine.allocated':
    'Machine allocated successfully',
  'chargingProgramming.success.machine.deallocated':
    'Machine deallocated successfully',
  'chargingProgramming.error.machine.not.has.occurrence.rail.operation':
    'Does not have "Rail Operation" occurrence',
  'chargingProgramming.error.machine.not.has.occurrence.rail.waiting':
    'Does not have "Waiting Activity" occurrence',
  // #region Update Vagões
  'chargingProgramming.update.waggon.success': 'Wagon updated successfully',
  'chargingProgramming.update.waggon.error': 'Error updating wagon',
  'chargingProgramming.error.invalid.param.VagaoID': 'Error updating wagon',
  // #end region Update Vagões
}
