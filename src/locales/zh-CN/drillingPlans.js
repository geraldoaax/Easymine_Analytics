export default {
  language: 'zh-CN',
  'menu.Basic.operation.registers.drillingPlan': '钻探计划',

  // selects and inputs
  'drilling.plan.insert.placeholder': '钻探计划识别',
  'drilling.plans.select.placeholder': '选择一个钻探计划',
  'drilling.plans.select.type.placeholder': '选择钻探计划的类型',
  'drilling.plans.disassembly': '拆解',
  'drilling.plans.survey': '勘测',

  // titles
  'drilling.plans.title': '钻探计划',
  'drilling.plans.add.title': '添加孔',
  'drilling.plans.edit.title': '编辑孔',
  'drilling.plans.import.title': '导入钻探计划',

  // fields
  'drilling.plans.field.new': '新建钻探计划',
  'drilling.plans.field.type': '计划类型',
  'drilling.plans.field.hole.number': '孔号',
  'drilling.plans.field.footage': '深度 (m)',
  'drilling.plans.field.diving': '潜水 (°)',
  'drilling.plans.field.azimuth': '方位角 (°)',
  'drilling.plans.field.diameter': '直径 (in)',
  'drilling.plans.field.interval.start': '开始区间 (m)',
  'drilling.plans.field.interval.end': '结束区间 (m)',
  'drilling.plans.field.plan.status': '计划状态',
  'drilling.plans.field.hole.status': '孔状态',

  // messages success and error
  'drilling.plans.add.success': '孔添加成功',
  'drilling.plans.add.error': '添加孔时出错',
  'drilling.plans.update.success': '孔更新成功',
  'drilling.plans.update.error': '更新孔时出错',
  'drilling.plans.not.found': '未找到钻探计划',
  'drilling.plans.error.validating.parameter': '验证参数时出错',
  'drilling.plans.drilling.has.already.been.started':
    '更改受阻：钻孔已在进行中。',

  // messages required
  'drilling.plans.is.required': '钻探计划是必需的',
  'drilling.plans.footage.required': '深度是必需的',
  'drilling.plans.hole.number.required': '孔号是必需的',
  'drilling.plans.type.required': '类型是必需的',

  // messages fields validation
  'drilling.plans.import.invalid.type': '无效的钻探计划类型',
  'drilling.plans.field.hole.number.alphanumeric': '孔号必须是字母数字',
  'drilling.plans.interval.start.less': '"开始区间"必须小于"结束区间"',
  'drilling.plan.incomplete.fields.interval': '所有区间字段必须填写',
  'drilling.plans.import.plan.type.mismatch':
    '计划"{plan}"已存在于系统中，并注册为{type}',
  'drilling.plans.hole.already.exists': '已注册一个孔号为此编号的孔',
  'drilling.plans.plan.already.exists': '已注册一个识别号为此识别号的钻探计划',
  'drilling.plans.footage.invalid': '无效的深度。',
  'drilling.plans.diving.invalid': '无效的潜水。值必须在0到360之间',
  'drilling.plans.azimuth.invalid': '无效的方位角。值必须在0到360之间',
  'drilling.plans.diameter.invalid': '无效的直径。',
  'drilling.plans.interval.start.invalid': '"开始区间"无效。',
  'drilling.plans.interval.end.invalid': '"结束区间"无效。',
  'drilling.plans.import.multiple.plans':
    '不允许在单个操作中导入多个钻探计划。',
}
