const fs = require('fs')

// directory path
const dir = './src/.umi'

// delete directory recursively
if (fs.existsSync(dir))
  fs.rm(dir, { recursive: true }, err => {
    if (err) {
      throw err
    }

    console.log(`\x1b[31m${dir} foi apagado!\x1b[0m`)
  })

const dir2 = './src/.umi-production'

// delete directory recursively
if (fs.existsSync(dir2))
  fs.rm(dir2, { recursive: true }, err => {
    if (err) {
      throw err
    }

    console.log(`\x1b[31m${dir2} foi apagado!\x1b[0m`)
  })

// const lock = './yarn.lock'

// fs.rm(lock, err => {
//   if (err) {
//     throw err
//   }

//   console.log(`\x1b[31m${lock} foi apagado!\x1b[0m`)
// })
