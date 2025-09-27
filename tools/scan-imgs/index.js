const fs = require('fs')
const { identity } = require('lodash')
const path = require('path')

const formatPath = (dir, file) => {
  return path.join(dir.replaceAll('.\\public', ''), file).replaceAll('\\', '/')
}

const get3DImgs = () => {
  // directory path
  const dir = '.\\public\\images\\3d'

  // list all files in the directory
  const files = fs.readdirSync(dir).sort((a, b) => a.localeCompare(b))

  let Online3D = []
  let Offline3D = []

  for (const i in files) {
    const file = files[i]

    if (file.endsWith('.png')) {
      if (file.includes('disabled') || file.includes('_pt')) {
        Offline3D.push(formatPath(dir, file))
      } else {
        Online3D.push(formatPath(dir, file))
      }
    }
  }
  return { '3D': Online3D, '3D-OFFLINE': Offline3D }
}

const getFlowEquipmentsImgs = () => {
  // directory path
  const dir = '.\\public\\images\\flow\\equipments'

  // list all files in the directory
  const files = fs.readdirSync(dir).sort((a, b) => a.localeCompare(b))

  let flowEmpty = []
  let flowFull = []

  for (const i in files) {
    const file = files[i]

    if (file.endsWith('.png')) {
      if (file.includes('full')) {
        flowFull.push(formatPath(dir, file))
      } else {
        flowEmpty.push(formatPath(dir, file))
      }
    }
  }

  return { 'FLOW-FULL': flowFull, 'FLOW-EMPTY': flowEmpty }
}

const getMapImgs = () => {
  // directory path
  const dir = '.\\public\\images\\Map'

  // list all files in the directory
  const files = fs.readdirSync(dir).sort((a, b) => a.localeCompare(b))

  let mapOfflineEmpty = []
  let mapOfflineFull = []
  let mapOnlineEmpty = []
  let mapOnlineFull = []

  for (const i in files) {
    const file = files[i]

    if (file.endsWith('.png')) {
      if (file.includes('disabled') || file.includes('_pt')) {
        if (file.includes('cheio')) {
          mapOfflineFull.push(formatPath(dir, file))
        } else mapOfflineEmpty.push(formatPath(dir, file))
      } else {
        if (file.includes('cheio')) {
          mapOnlineFull.push(formatPath(dir, file))
        } else {
          mapOnlineEmpty.push(formatPath(dir, file))
        }
      }
    }
  }

  return {
    'MAP-EMPTY-OFFLINE': mapOfflineEmpty,
    'MAP-FULL-OFFLINE': mapOfflineFull,
    'MAP-EMPTY-ONLINE': mapOnlineEmpty,
    'MAP-FULL-ONLINE': mapOnlineFull,
  }
}

const payload = {
  ...get3DImgs(),
  ...getFlowEquipmentsImgs(),
  ...getMapImgs(),
}

const ImageJsonPath = '.\\src\\images.json'

fs.writeFileSync(ImageJsonPath, JSON.stringify(payload, null, 2))
