type TStringMethodsString = keyof String

type TStringMethodsObject = {
  method: TStringMethodsString
  args: any[]
}

export type TStringMethods = (TStringMethodsString | TStringMethodsObject)[]

export type TReplacers = {
  searchValue: string | RegExp
  replaceValue: string
}[]
