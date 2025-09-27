export type TCurrentUser = {
  Ativo: boolean;
  Chapa: number;
  CreationDate: string;
  DataAtualizacao: string;
  DataCadastro: string;
  Email: string | null;
  Input: string;
  LastEditDate: string;
  Login: string;
  Nome: string;
  Senha: string;
  TipoLogin: string;
  UsuarioID: number;
  UsuarioAtualizaID: number;
  UsuarioPermissaoID: number;
  UsuarioRegistroID: number;
  UsuarioSetorID: number;
  token: string | null;
  token_created_at: Date | null;
  Areas: number[];
  Modulos: number[];
  Diretorios: string[];
  Funcionalidades: number[];
}