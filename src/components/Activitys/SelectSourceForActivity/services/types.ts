export type TSourceItem = {
  OrigemID: number;
  Descricao: string;
  Parametro1: string;
  Parametro5: number;
  TipoMaterial: string;
}

export type TSourceItemGrouped = {
  Descricao: string;
  OrigemID: number[] | number;
}