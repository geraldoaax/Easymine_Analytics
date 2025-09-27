import { TPrettify } from './index';

export type TRealtime = {
  Rastro: any[]
  AtualizacoesPendentes: any[]
  _id: string
  EquipamentoID: number
  AceitoEmbarcado: boolean | null
  Alocado: number
  Altitude: number
  Atividade: string
  Ativo: number
  CapacidadeCarga: number
  CapacidadeConcha: string
  CapacidadeTanque: number
  CentroCustoClassificacaoID: number
  Cod: string
  Color: string | null
  ControleHoraID: number
  CorteLavra: string
  DMT100empty: number | null
  DMT100full: number | null
  DMTPlanejada: number
  DataAceiteEmbarcado: string
  DataFim: Date | null
  DataInicio: Date | null
  Destino: string | null
  DestinoID: number | null
  EquipamentoCargaID: number | null
  EquipamentoClassificacaoDescricao: string | null
  EquipamentoClassificacaoID: number | null
  EquipamentoLocatarioDescricao: string | null
  EquipamentoLocatarioID: number | null
  EquipamentoMarcaDescricao: string | null
  EquipamentoMarcaID: number | null
  EquipamentoModeloDescricao: string | null
  EquipamentoModeloID: number | null
  EquipamentoProprietarioDescricao: string | null
  EquipamentoProprietarioID: number | null
  EquipamentoRefID: number | null
  EquipamentoSetorID: number | null
  EquipamentoSetorSigla: string | null
  EquipamentoTipoDescricao: string | null
  EquipamentoTipoID: number | null
  EquipamentoTipoRastreamentoDescricao: string | null
  EquipamentoTipoRastreamentoID: number | null
  FrenteID: string | null
  FrenteSituacaoID: string | null
  GeomReferenciaID: bigint | null
  Horimetro: number | null
  Latitude: number | null
  LitrosHora: string | null
  Longitude: number | null
  OcorrenciaDataHoraInicio: Date | null
  OcorrenciaDescricao: string | null
  OcorrenciaID: number | null
  OcorrenciaTipoID: number | null
  Online: boolean | null
  OperacaoID: string | null
  Operador: string | null
  Origem: string | null
  OrigemID: number | null
  ParentID: number | null
  PlmAtivo: boolean | null
  PlmLigado: boolean | null
  SetorAtivo: number | null
  SetorID: number | null
  Sigla: string | null
  TagNumero: number
  TagNumeroCarga: number | null
  TagPrefixo: string
  TagPrefixoCarga: string | null
  VelocidadeIns: number | null
  Versao: string | null
  __v: number
  idCategoriasTempo: number | null
}


export type TRealtimeEquipmentsLoading =
  TPrettify<
    Pick<TRealtime, 'EquipamentoID' | 'Ativo' | 'SetorAtivo' | 'EquipamentoClassificacaoID' | 'EquipamentoCargaID' | 'TagPrefixo' | 'TagNumero' | 'Alocado' | 'FrenteID' | 'Origem' | 'OrigemID' | 'DestinoID' | 'Destino' | 'ParentID' | 'idCategoriasTempo' | 'SetorID' | 'CentroCustoClassificacaoID' | 'FrenteSituacaoID' | 'VelocidadeIns' | 'CorteLavra'>
    &
    {
      imgVisible: true,
    }
  >
