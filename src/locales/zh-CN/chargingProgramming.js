export default {
  'chargingProgramming.title': '铁路装载计划',

  // #region modal add
  'chargingProgramming.add.title': '计划新的铁路装载',
  'chargingProgramming.add.success': '计划添加成功',
  'chargingProgramming.add.error': '创建计划时出错',

  'chargingProgramming.select.file.to.import': '选择一个文件进行导入',
  'chargingProgramming.error.when.importing.wagons': '存在错误的货车',
  'chargingProgramming.check.before.continuing': '请在继续之前检查',
  'chargingProgramming.date.end.is.before.date.start':
    '结束日期不能早于开始日期',
  'chargingProgramming.date.start.is.after.date.end':
    '开始日期不能晚于结束日期',
  'chargingProgramming.select.loading.sources': '选择装载来源',
  'chargingProgramming.headers.value.error': '以下头部数据不正确',
  'chargingProgramming.enter.a.value': '请输入一个值',
  'chargingProgramming.error.already.exists.train': '已存在此计划代码的计划',
  'chargingProgramming.value.greater.than.wagons': '值不能大于货车数量',
  // #end region

  // #region modal update
  'chargingProgramming.update.title': '编辑铁路装载计划',
  'chargingProgramming.update.success': '计划修改成功',
  'chargingProgramming.update.error': '编辑计划时出错',
  // #end region

  // #region modal edit
  'chargingProgramming.edit.title': '编辑货车',
  'chargingProgramming.insert.value': '请输入一个值',
  'chargingProgramming.conflict': '值与其他记录冲突',
  'chargingProgramming.range.max.less.than.range.min': '最大范围小于最小范围',
  'chargingProgramming.range.min.greater.than.range.max':
    '最小范围大于最大范围',
  'chargingProgramming.error.edit': '编辑货车时出错',
  'chargingProgramming.success.edit': '货车编辑成功',
  // #end region

  // #region Controles de programação
  'chargingProgramming.start.success': '计划启动成功',
  'chargingProgramming.finish.success': '计划完成成功',
  'chargingProgramming.canceled.success': '计划取消成功',

  'chargingProgramming.start.error': '启动计划时出错',
  'chargingProgramming.error.there.is.already.a.program.in.progress':
    '已有正在进行的计划',
  'chargingProgramming.error.there.are.scheduled.wagons.that.are.in.use':
    '此计划中的一些货车已分配到其他正在进行的计划中。',
  'chargingProgramming.error.final.identification': '作品的最终标识符',
  'chargingProgramming.digits.that.the.final.identification.must.have':
    '组合的最终标识符必须有{quantityDigits}位数字',
  'chargingProgramming.error.enter.the.final.identification.to.finalize':
    '输入作品的最终标识符以完成编程',

  'chargingProgramming.scale.data.not.found':
    '无法找到输入标识符的秤重量信息。',
  'chargingProgramming.wagons.not.found.in.scale.data':
    '输入的标识符的重量信息与此计划不匹配。',
  'chargingProgramming.error.checking.final.identifier':
    '检查最终标识符时出错。',
  'chargingProgramming.finish.anyway': '不管怎样你都想把它完成吗？',
  // #end region

  // #region controle
  'chargingProgramming.start': '开始',
  'chargingProgramming.finish': '完成',
  'chargingProgramming.cancel': '取消',
  'chargingProgramming.schedule': '计划',
  // #end region

  'chargingProgramming.start.charging': '开始装载',
  'chargingProgramming.select.schedule': '选择一个计划',
  'chargingProgramming.label.schedule': '装载计划',

  // #region confirmações
  'chargingProgramming.cancel.schedule': '确定要取消计划吗？',
  'chargingProgramming.finish.schedule': '确定要完成计划吗？',
  'chargingProgramming.start.schedule': '确定要开始计划吗？',
  // #end region

  // #region label colunas
  'chargingProgramming.contamination': '污染',
  'chargingProgramming.schedule.code': '计划代码',
  'chargingProgramming.number.of.wagons': '货车数量',
  'chargingProgramming.number.of.adjusted.wagons': '调整后的货车数量',
  'chargingProgramming.number.of.compositions': '机车数量',
  'chargingProgramming.wagons.tb.minimum': '最低TB货车',
  'chargingProgramming.label.train.type': '列车类型',
  'chargingProgramming.label.composition': '编组',
  'chargingProgramming.label.field.error': '字段错误',
  'chargingProgramming.label.table': '表格',
  'chargingProgramming.label.length': '长度',
  'chargingProgramming.label.tu.wagons': 'TU货车',
  'chargingProgramming.label.tare.wagons': '货车皮重',
  'chargingProgramming.label.train.weight': '列车重量',
  'chargingProgramming.label.table.capacity': '表格容量',
  'chargingProgramming.label.train.resume': '机车摘要',
  'chargingProgramming.label.repeated': '重复',
  // #end region

  // #region menu
  'menu.Basic.freightTerminal.controls.chargingProgramming': '装载计划',
  // #end region menu

  // #region Update Vagões
  'chargingProgramming.update.waggon.success': '货车已成功更新',
  'chargingProgramming.update.waggon.error': '更新货车时出错',
  'chargingProgramming.error.invalid.param.VagaoID': '更新货车时出错',
  // #end region Update Vagões
}
