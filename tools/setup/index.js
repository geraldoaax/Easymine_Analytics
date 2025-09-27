// Cria um .env com o ip local e as portas de teste

const arg = process.argv.slice(2)

const mode_qa = arg.length > 0 && arg[0].toUpperCase() === '-QA'

function getIPAddress() {
  var interfaces = require('os').networkInterfaces()
  for (var devName in interfaces) {
    var iface = interfaces[devName]

    for (var i = 0; i < iface.length; i++) {
      var alias = iface[i]
      if (
        alias.family === 'IPv4' &&
        alias.address !== '127.0.0.1' &&
        !alias.internal
      )
        return alias.address
    }
  }
  return '0.0.0.0'
}
const ip = getIPAddress()

var data = mode_qa
  ? `
BASE_URL=http://13.82.185.135:80
API_URL=http://13.82.185.135:9091/
SOCKET_URL=http://13.82.185.135:3000
API_URL_REPORT=http://13.82.185.135:3333/
`
  : `
BASE_URL=http://${ip}:9090
API_URL=http://${ip}:9091/
SOCKET_URL=http://${ip}:3000
API_URL_REPORT=http://${ip}:3333/
`

var fs = require('fs')
// append data to file
if (!fs.existsSync('.env'))
  fs.appendFile(
    '.env',
    data,
    'utf8',
    // callback function
    function(err) {
      if (err) throw err
      // if no error
      console.log(
        `\x1b[32m.env automaticamente criado para ${
          mode_qa ? 'QA' : ` o ip: ${ip}`
        }\x1b[0m`
      )
    }
  )
