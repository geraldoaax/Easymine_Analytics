export default {
  outputMovements: '出库移动',
  'outputMovements.title': '出库移动',
  'outputMovements.add.title': '添加出库移动',
  'outputMovements.edit.title': '编辑出库移动',

  'outputMovements.add.success': '移动添加成功',
  'outputMovements.add.error': '添加移动时出错',
  'outputMovements.update.success': '移动更新成功',
  'outputMovements.update.error': '更新移动时出错',

  'outputMovements.outgoing.movement.type': '移动类型',
  'select.an.option': '请选择一个选项',
  'enter.a.exit.date': '输入出库日期',
  'insert.a.initial.closing.bomb': '输入初始泵关闭值',
  'insert.a.closing.final.bomb': '输入最终泵关闭值',
  'insert.a.hourmeter': '输入小时计',
  'insert.a.odometer': '输入里程表',
  'insert.a.quantity.consumed': '输入消耗量',
  'insert.a.observation': '输入观察',
  'button.calc': '计算',
  origin: '起源',
  destiny: '目的地',

  'outputMovements.info.equipments':
    '将仅显示与所选仓室材料相关联的设备类型的设备。',

  'final.closing.cannot.be.smaller.than.initial.closing':
    '最终关闭值不能小于或等于初始关闭值',
  'outputMaterials.error.dateEnd.cannot.be.less.than.dateStart':
    '结束日期不能早于开始日期',
  'outputMaterials.error.quantity.exceeds.capacity.equipment':
    '数量超出设备容量',
  'outputMaterials.error.insufficient.amount.of.material.to.supply':
    '仓室中的材料数量不足',
  'outputMaterials.error.odometer.less.than.or.equal.to.last':
    '输入的值不能与前一个值相同或更小',

  'beak.select.placeholder': '选择加油喷嘴',
  'train.incorrect.config': '此列车没有油箱或仓室',
  'compatible.material': '兼容材料',
  'button.cancel': '取消',
  'button.exit': '退出',

  // origem
  'outputMaterials.error.train.not.found': '未找到列车',
  'outputMaterials.error.movimentacaoTipoID.invalid': '无效的移动类型',
  'outputMaterials.error.output.date.invalid': '无效的出库日期',
  'outputMaterials.error.output.date.greater.than.current.date':
    '出库日期不能晚于当前日期',
  'outputMaterials.error.compartment.not.found': '未找到仓室',
  'outputMaterials.error.supply.point.is.not.a.train': '此加油点不是列车',
  'outputMaterials.error.supply.point.cannot.be.a.train': '加油点不能是列车',
  'outputMaterials.error.compartment.is.inactive': '此仓室已停用',
  'outputMaterials.error.compartment.is.not.linked.a.this.tank':
    '所选仓室未连接到所选油箱',
  'outputMaterials.error.compartment.is.not.linked.a.this.supply.point':
    '所选仓室未连接到所选加油点',
  'outputMaterials.error.material.is.not.linked.a.this.compartment':
    '此材料未连接到所选仓室',
  'outputMaterials.error.beak.is.not.linked.a.this.compartment':
    '所选喷嘴未连接到所选仓室',
  'outputMaterials.error.bomb.is.not.linked.a.this.beak':
    '此燃油泵未连接到所选喷嘴',
  'outputMaterials.error.EncerranteFinalBomba.less.than.EncerranteInicialBomba':
    '最终关闭值不能小于或等于初始关闭值',
  'outputMaterials.error.quantity.divergence':
    '输入的数量与最终关闭值和初始关闭值的差值不符',
  'outputMaterials.error.insufficient.amount.of.material.to.supply':
    '仓室内没有足够的材料供应',

  // destino equipamento
  'outputMaterials.error.equipment.cannot.be.refueled.at.this.station':
    '此站点没有可供此设备使用的材料',
  'outputMaterials.error.equipment.cannot.be.refueled.with.this.material':
    '此设备不能加注此材料',
  'outputMaterials.error.odometer.less.than.or.equal.to.last':
    '输入的里程表值小于或等于此设备的上一次记录值',
  'outputMaterials.error.quantity.exceeds.capacity.equipment':
    '输入的数量超出设备的最大油箱容量',

  // destino comboio
  'outputMaterials.error.supply.point.informed.is.not.a.train':
    '此加油点不是列车',
  'outputMaterials.error.the.tank.of.the.selected.train.is.inactive':
    '所选列车的油箱已停用',
  'outputMaterials.error.the.compartment.of.the.selected.train.is.inactive':
    '所选列车的仓室已停用',
  'outputMaterials.error.this.material.cannot.be.added.to.the.train':
    '此列车的仓室已分配给其他材料',
  'outputMaterials.error.quantity.exceeds.capacity.train':
    '输入的数量超出列车仓室的容量',
}
