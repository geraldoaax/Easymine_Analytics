export type DestinyType =
  {
    FrenteLocalID: number
    FrenteLocalGrupoID: number
    Descricao: string
    UsuarioRegistroID: number
    UsuarioAtualizaID: number
    DataCadastro: string
    DataAlteracao: string
    CodReferencia: number
    Ativo: boolean
    Volume: any
    Densidade: any
    Toneladas: number
    Teor: any
    Origem: boolean
    Destino: boolean
    PoligonoGeomFeatureID: number | null
    ViagensRealizadas: any
    ViagensTotais: any
    Minerio: any
    Parametro5: string
    LastEditDate: string
    CreationDate: string
    Parametro1: any
    Parametro2: any
    Parametro3: any
    Parametro4: any
    DataInicial: any
    DataFinal: any
    FrenteLocalRefID: any
    MetaTonHora: any
    MetaVgHora: any
    TaxaTonHora: any
    Local: any
    ControleIntegracao: any
    Input: string
    EspecificacaoMaterialID: number
    QuantidadeOpcoesBascula: number | null
    TipoMaterialID: number
    DestinoID: number
    Nome: string
    GrupoLocal: string
  }

export type DestinyListParams = {
  CentroCustoClassificacaoID: number
}