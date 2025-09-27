export const check = (authority, target, Exception) => {
  if (authority) {
    const mypermissions = localStorage.getItem(`${authority[0]}`).split(',')

    if (!mypermissions.includes(authority[1])) {
      return []
    }
  }

  return target
}
