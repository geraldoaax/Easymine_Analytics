export default {
  language: 'en-US',
  'menu.Basic.operation.registers.drillingPlan': 'Drilling Plan',

  // selects and inputs
  'drilling.plan.insert.placeholder': 'Drilling Plan Identification',
  'drilling.plans.select.placeholder': 'Select a Drilling Plan',
  'drilling.plans.select.type.placeholder': 'Select the type of Drilling Plan',
  'drilling.plans.disassembly': 'Disassembly',
  'drilling.plans.survey': 'Survey',

  // titles
  'drilling.plans.title': 'Drilling Plan',
  'drilling.plans.add.title': 'Add Hole',
  'drilling.plans.edit.title': 'Edit Hole',
  'drilling.plans.import.title': 'Import Drilling Plan',

  // fields
  'drilling.plans.field.new': 'New Drilling Plan',
  'drilling.plans.field.type': 'Plan Type',
  'drilling.plans.field.hole.number': 'Hole Number',
  'drilling.plans.field.footage': 'Footage (m)',
  'drilling.plans.field.diving': 'Diving (°)',
  'drilling.plans.field.azimuth': 'Azimuth (°)',
  'drilling.plans.field.diameter': 'Diameter (in)',
  'drilling.plans.field.interval.start': 'Interval Start (m)',
  'drilling.plans.field.interval.end': 'Interval End (m)',
  'drilling.plans.field.plan.status': 'Plan Status',
  'drilling.plans.field.hole.status': 'Hole Status',

  // messages success and error
  'drilling.plans.add.success': 'Hole added successfully',
  'drilling.plans.add.error': 'Error adding hole',
  'drilling.plans.update.success': 'Hole updated successfully',
  'drilling.plans.update.error': 'Error updating hole',
  'drilling.plans.not.found': 'Drilling Plan not found',
  'drilling.plans.error.validating.parameter': 'Error validating parameters',
  'drilling.plans.drilling.has.already.been.started':
    'Change blocked: drilling is already in progress.',

  // messages required
  'drilling.plans.is.required': 'Drilling Plan is required',
  'drilling.plans.footage.required': 'Footage is required',
  'drilling.plans.hole.number.required': 'Hole Number is required',
  'drilling.plans.type.required': 'Type is required',

  // messages fields validation
  'drilling.plans.import.invalid.type': 'Invalid drilling plan type',
  'drilling.plans.field.hole.number.alphanumeric':
    'Hole Number must be alphanumeric',
  'drilling.plans.interval.start.less':
    '"Interval Start" must be less than "Interval End"',
  'drilling.plan.incomplete.fields.interval':
    'All interval fields must be filled',
  'drilling.plans.import.plan.type.mismatch':
    'The plan "{plan}" already exists in the system and is registered as {type}',
  'drilling.plans.hole.already.exists':
    'A hole with this Number is already registered',
  'drilling.plans.plan.already.exists':
    'A Drilling Plan with this Identification is already registered',
  'drilling.plans.footage.invalid': 'Invalid Footage.',
  'drilling.plans.diving.invalid':
    'Invalid Diving. The value must be between 0 and 360',
  'drilling.plans.azimuth.invalid':
    'Invalid Azimuth. The value must be between 0 and 360',
  'drilling.plans.diameter.invalid': 'Invalid Diameter.',
  'drilling.plans.interval.start.invalid': '"Interval Start" is invalid.',
  'drilling.plans.interval.end.invalid': '"Interval End" is invalid.',
  'drilling.plans.import.multiple.plans':
    'It is not allowed to import multiple drilling plans in a single operation.',
}
