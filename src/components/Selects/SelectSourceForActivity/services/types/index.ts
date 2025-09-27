export type SourceType =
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
    Volume: number | null
    Densidade: number | null
    Toneladas: number | null
    Teor: any
    Origem: boolean
    Destino: boolean
    PoligonoGeomFeatureID: number | null
    ViagensRealizadas: any
    ViagensTotais: any
    Minerio: boolean | null
    Parametro5: string | null
    LastEditDate: string
    CreationDate: string
    Parametro1: string | null
    Parametro2: string | null
    Parametro3: string | null
    Parametro4: string | null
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
    QuantidadeOpcoesBascula: any
    OrigemID: number
    Nome: string
    GrupoLocal: string
  }

export type SourceListParams = {
  CentroCustoClassificacaoID: number
}