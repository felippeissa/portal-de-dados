"use strict";
(self["webpackChunkultima_cli"] = self["webpackChunkultima_cli"] || []).push([["default-src_app_modules_core_services_conjunto-dados_conjunto-dados-regras-service_ts-src_app-8d1d1a"],{

/***/ 40253
/*!***************************************************************************************!*\
  !*** ./src/app/modules/core/services/conjunto-dados/conjunto-dados-regras-service.ts ***!
  \***************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ConjuntoDadosRegrasService: () => (/* binding */ ConjuntoDadosRegrasService)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 96354);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 44668);
/* harmony import */ var _enums_perfil_enum__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../enums/perfil.enum */ 42646);
/* harmony import */ var _constants_perfis_acesso__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../constants/perfis-acesso */ 79944);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _usuario_usuario_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../usuario/usuario.service */ 885);





class ConjuntoDadosRegrasService {
  constructor(usuarioService) {
    this.usuarioService = usuarioService;
    this.isAdmin$ = this.usuarioService.getUsuario().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_0__.map)(usuario => Number(usuario?.infoPerfil) === _enums_perfil_enum__WEBPACK_IMPORTED_MODULE_2__.PerfilUsuario.ADMINISTRADOR), (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.shareReplay)({
      bufferSize: 1,
      refCount: true
    }));
    this.isGestorDeDados$ = this.usuarioService.getUsuario().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_0__.map)(usuario => Number(usuario?.infoPerfil) === _enums_perfil_enum__WEBPACK_IMPORTED_MODULE_2__.PerfilUsuario.GESTOR_DE_DADOS), (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.shareReplay)({
      bufferSize: 1,
      refCount: true
    }));
    this.perfil$ = this.usuarioService.getUsuario().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_0__.map)(usuario => usuario?.infoPerfil), (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.shareReplay)({
      bufferSize: 1,
      refCount: true
    }));
  }
  isAdministrador() {
    return this.isAdmin$;
  }
  possuiPerfil(perfis) {
    return this.perfil$.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_0__.map)(infoPerfil => (0,_constants_perfis_acesso__WEBPACK_IMPORTED_MODULE_3__.possuiPerfil)(infoPerfil, perfis)));
  }
  isGestorDeDados() {
    return this.isGestorDeDados$;
  }
  podeAcessarDadosERecursos(statusConjunto) {
    return this.isAdmin$.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_0__.map)(() => true));
  }
  static {
    this.ɵfac = function ConjuntoDadosRegrasService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ConjuntoDadosRegrasService)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵinject"](_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_5__.UsuarioService));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineInjectable"]({
      token: ConjuntoDadosRegrasService,
      factory: ConjuntoDadosRegrasService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ },

/***/ 2085
/*!**************************************************************!*\
  !*** ./src/app/modules/core/services/midia/midia.service.ts ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MidiaService: () => (/* binding */ MidiaService)
/* harmony export */ });
/* harmony import */ var D_Projetos_portal_dados_angular19_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 10467);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ 58989);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 71985);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 84412);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs */ 19724);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs */ 18810);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs */ 96354);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs */ 25558);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! rxjs */ 88141);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../../environments/environment */ 45312);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 17705);






const TAMANHO_MAXIMO_BYTES = 2 * 1024 * 1024;
const FORMATOS_ACEITOS = ['image/jpeg', 'image/jpg', 'image/png'];
const TAMANHO_ALVO_BYTES = 97 * 1024;
class MidiaService {
  constructor(http) {
    this.http = http;
    this.midiasSubject$ = new rxjs__WEBPACK_IMPORTED_MODULE_3__.BehaviorSubject([]);
    this.midias$ = this.midiasSubject$.asObservable();
  }
  carregarDoServidor(tipoMidia = 'C') {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('tipoMidia', tipoMidia);
    return this.http.get(`${_environments_environment__WEBPACK_IMPORTED_MODULE_9__.environment.apiMidia}/listar`, {
      params
    }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_6__.map)(res => this.extrairLista(res).map(item => this.mapearMidia(item, tipoMidia)).filter(midia => midia.tipoMidia === tipoMidia)), (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.tap)(midias => {
      const outrasMidias = this.midiasSubject$.value.filter(midia => midia.tipoMidia !== tipoMidia);
      this.midiasSubject$.next([...outrasMidias, ...midias]);
    }));
  }
  extrairLista(res) {
    return res?.midias ?? [];
  }
  extrairItem(res) {
    return res?.midia ?? res;
  }
  mapearMidia(item, tipoMidia) {
    const url = item.descUrlMidia ?? item.infoCaminhoServidor ?? '';
    const nomeArquivo = item.nomeMidia ?? '';
    const extensao = (nomeArquivo.split('.').pop() ?? '').toUpperCase();
    const tipoRetornado = item.tipoMidia === 'C' || item.tipoMidia === 'L' ? item.tipoMidia : tipoMidia;
    return {
      id: String(item.id ?? ''),
      tipoMidia: tipoRetornado,
      url,
      urlArquivo: url,
      nomeArquivo,
      formato: extensao === 'JPG' || extensao === 'JPEG' ? 'JPG' : 'PNG',
      tamanhoBytes: Number(item.numrTamanho ?? 0),
      largura: Number(item.numrLargura ?? 0),
      altura: Number(item.numrAltura ?? 0),
      dataInsercao: item.dataMidia ?? new Date().toISOString(),
      dataProcessamento: item.dataProces ?? '',
      idUsuarioComplemento: item.idUsuarioComplemento != null ? Number(item.idUsuarioComplemento) : null,
      textoAlternativo: item.descTextoAlternativo ?? '',
      titulo: item.descTitulo ?? nomeArquivo ?? '',
      legenda: item.descLegenda ?? '',
      descricao: item.descImagem ?? ''
    };
  }
  extrairErro(err) {
    const body = err?.error;
    const statusCode = err?.status != null ? String(err.status) : '';
    const errors = Array.isArray(body?.errors) ? body.errors : [];
    const mensagensErrors = errors.filter(msg => !!msg && String(msg).trim().length > 0).map(msg => String(msg).trim());
    const mensagem = (mensagensErrors.length > 0 ? mensagensErrors[mensagensErrors.length - 1] : null) ?? body?.message ?? body?.mensagem ?? body?.userMessage ?? body?.detail ?? body?.title ?? err?.message ?? 'Ocorreu um erro ao processar a solicitação.';
    return {
      mensagem: String(mensagem).trim(),
      statusCode
    };
  }
  validar(file) {
    if (!FORMATOS_ACEITOS.includes(file.type)) {
      return 'Formato não suportado. Envie uma imagem JPG ou PNG.';
    }
    if (file.size > TAMANHO_MAXIMO_BYTES) {
      return 'Arquivo maior que 2 MB.';
    }
    return null;
  }
  listar(filtro = 'TODAS', termo = '', tipoMidia = 'C') {
    return new rxjs__WEBPACK_IMPORTED_MODULE_2__.Observable(subscriber => {
      const agora = Date.now();
      const limiteMs = {
        TODAS: null,
        RECENTES: 2 * 24 * 60 * 60 * 1000,
        '7_DIAS': 7 * 24 * 60 * 60 * 1000,
        '30_DIAS': 30 * 24 * 60 * 60 * 1000
      };
      const limite = limiteMs[filtro];
      const termoNormalizado = termo.trim().toLowerCase();
      const resultado = this.midiasSubject$.value.filter(m => m.tipoMidia === tipoMidia).filter(m => limite == null ? true : agora - new Date(m.dataInsercao).getTime() <= limite).filter(m => !termoNormalizado ? true : m.titulo.toLowerCase().includes(termoNormalizado) || m.descricao.toLowerCase().includes(termoNormalizado)).sort((a, b) => new Date(b.dataInsercao).getTime() - new Date(a.dataInsercao).getTime());
      subscriber.next(resultado);
      subscriber.complete();
    });
  }
  upload(file, tipoMidia = 'C') {
    const erro = this.validar(file);
    if (erro) {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.throwError)(() => new Error(erro));
    }
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.from)(this.comprimirParaLimite(file)).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_7__.switchMap)(arquivo => {
      const fd = new FormData();
      fd.append('arquivo', arquivo, arquivo.name);
      fd.append('descTitulo', file.name.replace(/\.[^.]+$/, ''));
      fd.append('descLegenda', '');
      fd.append('descTextoAlternativo', '');
      fd.append('descImagem', '');
      fd.append('tipoMidia', tipoMidia);
      return this.http.post(`${_environments_environment__WEBPACK_IMPORTED_MODULE_9__.environment.apiMidia}/salvar`, fd);
    }), (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.map)(res => this.mapearMidia(this.extrairItem(res), tipoMidia)), (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.tap)(midia => {
      this.midiasSubject$.next([midia, ...this.midiasSubject$.value.filter(item => item.id !== midia.id)]);
    }));
  }
  comprimirParaLimite(file) {
    return (0,D_Projetos_portal_dados_angular19_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (file.size <= TAMANHO_ALVO_BYTES) {
        return file;
      }
      try {
        const bitmap = yield createImageBitmap(file);
        const isPng = file.type === 'image/png';
        const mimeType = isPng ? 'image/png' : 'image/jpeg';
        let escala = 1;
        let qualidade = 0.9;
        let blob = null;
        for (let tentativa = 0; tentativa < 10; tentativa++) {
          const largura = Math.max(1, Math.round(bitmap.width * escala));
          const altura = Math.max(1, Math.round(bitmap.height * escala));
          const canvas = document.createElement('canvas');
          canvas.width = largura;
          canvas.height = altura;
          canvas.getContext('2d')?.drawImage(bitmap, 0, 0, largura, altura);
          blob = yield new Promise(resolve => canvas.toBlob(resolve, mimeType, qualidade));
          if (!blob || blob.size <= TAMANHO_ALVO_BYTES) {
            break;
          }
          if (!isPng && qualidade > 0.4) {
            qualidade -= 0.15;
          } else {
            escala *= 0.8;
          }
        }
        bitmap.close();
        return blob ? new File([blob], file.name, {
          type: mimeType
        }) : file;
      } catch {
        return file;
      }
    })();
  }
  salvarMetadados(id) {
    const midia = this.midiasSubject$.value.find(m => m.id === id);
    if (!midia) {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.throwError)(() => new Error('Mídia não encontrada.'));
    }
    const fd = new FormData();
    fd.append('id', midia.id);
    fd.append('descTitulo', midia.titulo);
    fd.append('descLegenda', midia.legenda);
    fd.append('descTextoAlternativo', midia.textoAlternativo);
    fd.append('descImagem', midia.descricao);
    fd.append('tipoMidia', midia.tipoMidia);
    return this.http.post(`${_environments_environment__WEBPACK_IMPORTED_MODULE_9__.environment.apiMidia}/salvar`, fd).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_6__.map)(res => this.mapearMidia(this.extrairItem(res), midia.tipoMidia)), (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.tap)(atualizada => {
      const lista = this.midiasSubject$.value;
      const index = lista.findIndex(m => m.id === atualizada.id);
      const novaLista = [...lista];
      if (index === -1) {
        novaLista.unshift(atualizada);
      } else {
        novaLista[index] = atualizada;
      }
      this.midiasSubject$.next(novaLista);
    }));
  }
  atualizarMetadados(id, metadados) {
    return new rxjs__WEBPACK_IMPORTED_MODULE_2__.Observable(subscriber => {
      const lista = this.midiasSubject$.value;
      const index = lista.findIndex(m => m.id === id);
      if (index === -1) {
        subscriber.error(new Error('Mídia não encontrada.'));
        return;
      }
      const atualizada = {
        ...lista[index],
        ...metadados
      };
      const novaLista = [...lista];
      novaLista[index] = atualizada;
      this.midiasSubject$.next(novaLista);
      subscriber.next(atualizada);
      subscriber.complete();
    });
  }
  excluir(id) {
    return this.http.delete(`${_environments_environment__WEBPACK_IMPORTED_MODULE_9__.environment.apiMidia}/deletar/${id}`).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_8__.tap)(() => {
      this.midiasSubject$.next(this.midiasSubject$.value.filter(m => m.id !== id));
    }));
  }
  static {
    this.ɵfac = function MidiaService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || MidiaService)(_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpClient));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineInjectable"]({
      token: MidiaService,
      factory: MidiaService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ },

/***/ 1232
/*!**************************************************************************************************************************************************!*\
  !*** ./src/app/pages/conjunto-de-dados/components/inserir-conj-dados/imagem-capa/confirmar-exclusao-midia/confirmar-exclusao-midia.component.ts ***!
  \**************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ConfirmarExclusaoMidiaComponent: () => (/* binding */ ConfirmarExclusaoMidiaComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ 16213);



function ConfirmarExclusaoMidiaComponent_div_0_i_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "i", 9);
  }
}
function ConfirmarExclusaoMidiaComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ConfirmarExclusaoMidiaComponent_div_0_Template_div_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r1.onCancelar());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "div", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ConfirmarExclusaoMidiaComponent_div_0_Template_div_click_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"]($event.stopPropagation());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "h2", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, " Aten\u00E7\u00E3o! ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "p", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5, " Esta imagem est\u00E1 associada a um ou mais produtos cadastrados no portal. Ao remov\u00EA-la da biblioteca de m\u00EDdia, ela deixar\u00E1 de ser exibida nos produtos associados. Deseja realmente remover esta imagem? ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "div", 5)(7, "button", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ConfirmarExclusaoMidiaComponent_div_0_Template_button_click_7_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r1.onCancelar());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8, " N\u00E3o ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "button", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ConfirmarExclusaoMidiaComponent_div_0_Template_button_click_9_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r1.onConfirmar());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](10, ConfirmarExclusaoMidiaComponent_div_0_i_10_Template, 1, 0, "i", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("disabled", ctx_r1.excluindo);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("disabled", ctx_r1.excluindo);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx_r1.excluindo);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", ctx_r1.excluindo ? "Excluindo..." : "Sim", " ");
  }
}
class ConfirmarExclusaoMidiaComponent {
  constructor() {
    this.visible = false;
    this.excluindo = false;
    this.confirmado = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
    this.cancelado = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
  }
  onConfirmar() {
    if (this.excluindo) {
      return;
    }
    this.confirmado.emit();
  }
  onCancelar() {
    if (this.excluindo) {
      return;
    }
    this.cancelado.emit();
  }
  static {
    this.ɵfac = function ConfirmarExclusaoMidiaComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ConfirmarExclusaoMidiaComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: ConfirmarExclusaoMidiaComponent,
      selectors: [["app-confirmar-exclusao-midia"]],
      inputs: {
        visible: "visible",
        excluindo: "excluindo"
      },
      outputs: {
        confirmado: "confirmado",
        cancelado: "cancelado"
      },
      standalone: false,
      decls: 1,
      vars: 1,
      consts: [["class", "overlay", 3, "click", 4, "ngIf"], [1, "overlay", 3, "click"], ["role", "dialog", "aria-modal", "true", "aria-labelledby", "confirmar-exclusao-midia-titulo", 1, "dialog", 3, "click"], ["id", "confirmar-exclusao-midia-titulo", 1, "dialog-titulo"], [1, "dialog-mensagem"], [1, "dialog-footer"], ["type", "button", 1, "btn-nao", 3, "click", "disabled"], ["type", "button", 1, "btn-sim", 3, "click", "disabled"], ["class", "pi pi-spin pi-spinner", 4, "ngIf"], [1, "pi", "pi-spin", "pi-spinner"]],
      template: function ConfirmarExclusaoMidiaComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](0, ConfirmarExclusaoMidiaComponent_div_0_Template, 12, 4, "div", 0);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.visible);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_1__.NgIf],
      styles: [".overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.45);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 12000;\n}\n\n.dialog[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 1.2rem;\n  padding: 2.8rem 3.2rem;\n  width: 100%;\n  max-width: 42rem;\n  box-shadow: 0 0.8rem 3.2rem rgba(0, 0, 0, 0.18);\n}\n\n.dialog-titulo[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 700;\n  color: #1a1a1a;\n  margin: 0 0 1.2rem;\n  line-height: 1.4;\n}\n\n.dialog-mensagem[_ngcontent-%COMP%] {\n  margin: 0 0 2.4rem;\n  font-size: 1.4rem;\n  line-height: 1.5;\n  color: #36434d;\n}\n\n.dialog-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 1.2rem;\n}\n\n.btn-nao[_ngcontent-%COMP%] {\n  padding: 1rem 2.4rem;\n  border: 0.1rem solid #038e57;\n  border-radius: 0.4rem;\n  background: #fff;\n  color: #038e57;\n  font-size: 1.4rem;\n  font-weight: 500;\n  cursor: pointer;\n}\n.btn-nao[_ngcontent-%COMP%]:hover {\n  background: #f3f4f6;\n}\n\n.btn-sim[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.6rem;\n  padding: 1rem 2.4rem;\n  border: none;\n  border-radius: 0.4rem;\n  background: #dc2626;\n  color: #fff;\n  font-size: 1.4rem;\n  font-weight: 500;\n  cursor: pointer;\n}\n.btn-sim[_ngcontent-%COMP%]:hover {\n  background: #b91c1c;\n}"]
    });
  }
}

/***/ },

/***/ 20751
/*!**************************************************************************************************************************************************************!*\
  !*** ./src/app/pages/conjunto-de-dados/components/inserir-conj-dados/imagem-capa/imagem-capa-modal/biblioteca-midias-tab/biblioteca-midias-tab.component.ts ***!
  \**************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BibliotecaMidiasTabComponent: () => (/* binding */ BibliotecaMidiasTabComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 18530);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 56977);
/* harmony import */ var src_app_modules_core_services_midia_midia_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/modules/core/services/midia/midia.service */ 2085);
/* harmony import */ var primeng_api__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! primeng/api */ 5779);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var primeng_inputtext__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! primeng/inputtext */ 22242);
/* harmony import */ var primeng_dropdown__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! primeng/dropdown */ 88150);
/* harmony import */ var _metadados_imagem_form_metadados_imagem_form_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../metadados-imagem-form/metadados-imagem-form.component */ 60192);
/* harmony import */ var _confirmar_exclusao_midia_confirmar_exclusao_midia_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../confirmar-exclusao-midia/confirmar-exclusao-midia.component */ 1232);











function BibliotecaMidiasTabComponent_p_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "p", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](1, "i", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](2, " Carregando m\u00EDdias... ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
}
function BibliotecaMidiasTabComponent_ng_template_13_div_0_button_1_span_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "span", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](1, "i", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
}
function BibliotecaMidiasTabComponent_ng_template_13_div_0_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "button", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function BibliotecaMidiasTabComponent_ng_template_13_div_0_button_1_Template_button_click_0_listener() {
      const midia_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r2).$implicit;
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r3.selecionar(midia_r3));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](1, "img", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](2, BibliotecaMidiasTabComponent_ng_template_13_div_0_button_1_span_2_Template, 2, 0, "span", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const midia_r3 = ctx.$implicit;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassProp"]("midia-thumb--selecionada", (ctx_r3.selecionada == null ? null : ctx_r3.selecionada.id) === midia_r3.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("src", midia_r3.url, _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsanitizeUrl"])("alt", midia_r3.titulo || midia_r3.nomeArquivo);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", (ctx_r3.selecionada == null ? null : ctx_r3.selecionada.id) === midia_r3.id);
  }
}
function BibliotecaMidiasTabComponent_ng_template_13_div_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](1, BibliotecaMidiasTabComponent_ng_template_13_div_0_button_1_Template, 3, 5, "button", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngForOf", ctx_r3.midias);
  }
}
function BibliotecaMidiasTabComponent_ng_template_13_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "p", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1, "Nenhuma m\u00EDdia encontrada.");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
}
function BibliotecaMidiasTabComponent_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](0, BibliotecaMidiasTabComponent_ng_template_13_div_0_Template, 2, 1, "div", 18)(1, BibliotecaMidiasTabComponent_ng_template_13_ng_template_1_Template, 2, 0, "ng-template", null, 1, _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplateRefExtractor"]);
  }
  if (rf & 2) {
    const vazio_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵreference"](2);
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx_r3.midias.length > 0)("ngIfElse", vazio_r5);
  }
}
function BibliotecaMidiasTabComponent_ng_container_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "div", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](2, "img", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "div", 28)(4, "span", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](8, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](10, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](12, "button", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function BibliotecaMidiasTabComponent_ng_container_18_Template_button_click_12_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r6);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r3.abrirConfirmExclusao());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](13, " Excluir imagem permanentemente ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](14, "hr", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const midia_r7 = ctx.ngIf;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("src", midia_r7.url, _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsanitizeUrl"])("alt", midia_r7.titulo);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](midia_r7.nomeArquivo);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx_r3.formatarData(midia_r7.dataInsercao));
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx_r3.formatarTamanho(midia_r7.tamanhoBytes));
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate2"]("", midia_r7.largura, " por ", midia_r7.altura, " pixels");
  }
}
class BibliotecaMidiasTabComponent {
  constructor(midiaService, messageService) {
    this.midiaService = midiaService;
    this.messageService = messageService;
    this.idParaSelecionar = null;
    this.tipoMidia = 'C';
    this.imagemSelecionada = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
    this.destroy$ = new rxjs__WEBPACK_IMPORTED_MODULE_1__.Subject();
    this.todasMidias = [];
    this.midias = [];
    this.selecionada = null;
    this.filtro = 'TODAS';
    this.filtroOptions = [{
      label: 'Todas',
      value: 'TODAS'
    }, {
      label: 'Recentes',
      value: 'RECENTES'
    }, {
      label: 'Últimos 7 dias',
      value: '7_DIAS'
    }, {
      label: 'Últimos 30 dias',
      value: '30_DIAS'
    }];
    this.termoPesquisa = '';
    this.confirmExclusaoVisivel = false;
    this.excluindo = false;
    this.carregando = false;
  }
  ngOnInit() {
    this.midiaService.midias$.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.takeUntil)(this.destroy$)).subscribe(midias => {
      this.todasMidias = midias.filter(midia => midia.tipoMidia === this.tipoMidia);
      this.aplicarFiltros();
      if (this.selecionada) {
        this.selecionada = midias.find(m => m.id === this.selecionada?.id) ?? null;
      }
    });
    this.carregarMidias();
  }
  carregarMidias() {
    this.carregando = true;
    this.midiaService.carregarDoServidor(this.tipoMidia).subscribe({
      next: () => {
        this.carregando = false;
      },
      error: err => {
        this.carregando = false;
        console.error('Erro ao carregar mídias do usuário', err);
        this.messageService.add({
          severity: 'warn',
          summary: 'Não foi possível carregar a biblioteca de mídias',
          detail: 'Tente novamente em instantes.'
        });
      }
    });
  }
  ngOnChanges(changes) {
    if (changes.idParaSelecionar && this.idParaSelecionar) {
      const midia = this.todasMidias.find(m => m.id === this.idParaSelecionar);
      if (midia) {
        this.selecionada = midia;
      }
    }
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  onFiltroChange() {
    this.aplicarFiltros();
  }
  onPesquisaChange() {
    this.aplicarFiltros();
  }
  aplicarFiltros() {
    const agora = Date.now();
    const limiteMs = {
      TODAS: null,
      RECENTES: 2 * 24 * 60 * 60 * 1000,
      '7_DIAS': 7 * 24 * 60 * 60 * 1000,
      '30_DIAS': 30 * 24 * 60 * 60 * 1000
    };
    const limite = limiteMs[this.filtro];
    const termo = this.termoPesquisa.trim().toLowerCase();
    this.midias = this.todasMidias.filter(m => limite == null ? true : agora - new Date(m.dataInsercao).getTime() <= limite).filter(m => !termo ? true : m.titulo.toLowerCase().includes(termo) || m.descricao.toLowerCase().includes(termo)).sort((a, b) => new Date(b.dataInsercao).getTime() - new Date(a.dataInsercao).getTime());
  }
  selecionar(midia) {
    this.selecionada = this.selecionada?.id === midia.id ? null : midia;
    this.imagemSelecionada.emit(this.selecionada);
  }
  onMetadadosChange(metadados) {
    if (!this.selecionada) {
      return;
    }
    this.midiaService.atualizarMetadados(this.selecionada.id, metadados).subscribe();
  }
  abrirConfirmExclusao() {
    this.confirmExclusaoVisivel = true;
  }
  cancelarExclusao() {
    this.confirmExclusaoVisivel = false;
  }
  confirmarExclusao() {
    if (!this.selecionada) {
      return;
    }
    this.excluindo = true;
    this.midiaService.excluir(this.selecionada.id).subscribe({
      next: () => {
        this.excluindo = false;
        this.confirmExclusaoVisivel = false;
        this.selecionada = null;
        this.imagemSelecionada.emit(null);
      },
      error: err => {
        this.excluindo = false;
        const {
          mensagem
        } = this.midiaService.extrairErro(err);
        this.messageService.add({
          severity: 'warn',
          summary: 'Não foi possível excluir a imagem',
          detail: mensagem
        });
      }
    });
  }
  formatarTamanho(bytes) {
    if (bytes >= 1024 * 1024) {
      return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    }
    return `${Math.round(bytes / 1024)} KB`;
  }
  formatarData(iso) {
    const data = new Date(iso);
    if (isNaN(data.getTime())) {
      return '';
    }
    return data.toLocaleDateString('pt-BR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }
  static {
    this.ɵfac = function BibliotecaMidiasTabComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || BibliotecaMidiasTabComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_modules_core_services_midia_midia_service__WEBPACK_IMPORTED_MODULE_3__.MidiaService), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](primeng_api__WEBPACK_IMPORTED_MODULE_4__.MessageService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: BibliotecaMidiasTabComponent,
      selectors: [["app-biblioteca-midias-tab"]],
      inputs: {
        idParaSelecionar: "idParaSelecionar",
        tipoMidia: "tipoMidia"
      },
      outputs: {
        imagemSelecionada: "imagemSelecionada"
      },
      standalone: false,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵNgOnChangesFeature"]],
      decls: 21,
      vars: 14,
      consts: [["conteudoGrid", ""], ["vazio", ""], [1, "biblioteca"], [1, "biblioteca__corpo"], [1, "biblioteca__principal"], [1, "biblioteca__filtros"], [1, "campo-filtro"], ["optionLabel", "label", "optionValue", "value", "styleClass", "filtro-midia-dropdown", 3, "ngModelChange", "onChange", "ngModel", "options"], [1, "campo-pesquisa"], ["type", "text", "pInputText", "", "maxlength", "150", 3, "ngModelChange", "ngModel"], ["class", "biblioteca__vazio", 4, "ngIf", "ngIfElse"], [1, "biblioteca__detalhes"], [1, "detalhes-titulo"], [4, "ngIf"], [3, "metadadosChange", "textoAlternativo", "titulo", "legenda", "descricao", "urlArquivo", "disabled"], [3, "confirmado", "cancelado", "visible", "excluindo"], [1, "biblioteca__vazio"], [1, "pi", "pi-spin", "pi-spinner"], ["class", "biblioteca__grid", 4, "ngIf", "ngIfElse"], [1, "biblioteca__grid"], ["type", "button", "class", "midia-thumb", 3, "midia-thumb--selecionada", "click", 4, "ngFor", "ngForOf"], ["type", "button", 1, "midia-thumb", 3, "click"], [3, "src", "alt"], ["class", "midia-thumb__check", 4, "ngIf"], [1, "midia-thumb__check"], [1, "pi", "pi-check"], [1, "detalhes-anexo"], [1, "detalhes-anexo__thumb", 3, "src", "alt"], [1, "detalhes-anexo__info"], [1, "detalhes-anexo__nome"], ["type", "button", 1, "btn-excluir-permanente", 3, "click"], [1, "detalhes-divisor"]],
      template: function BibliotecaMidiasTabComponent_Template(rf, ctx) {
        if (rf & 1) {
          const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 2)(1, "div", 3)(2, "div", 4)(3, "div", 5)(4, "div", 6)(5, "label");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, "Filtrar M\u00EDdia");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "p-dropdown", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayListener"]("ngModelChange", function BibliotecaMidiasTabComponent_Template_p_dropdown_ngModelChange_7_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayBindingSet"](ctx.filtro, $event) || (ctx.filtro = $event);
            return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"]($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("onChange", function BibliotecaMidiasTabComponent_Template_p_dropdown_onChange_7_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx.onFiltroChange());
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](8, "div", 8)(9, "label");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](10, "Pesquisar m\u00EDdia");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "input", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayListener"]("ngModelChange", function BibliotecaMidiasTabComponent_Template_input_ngModelChange_11_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayBindingSet"](ctx.termoPesquisa, $event) || (ctx.termoPesquisa = $event);
            return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"]($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("ngModelChange", function BibliotecaMidiasTabComponent_Template_input_ngModelChange_11_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx.onPesquisaChange());
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](12, BibliotecaMidiasTabComponent_p_12_Template, 3, 0, "p", 10)(13, BibliotecaMidiasTabComponent_ng_template_13_Template, 3, 2, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplateRefExtractor"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](15, "aside", 11)(16, "h4", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](17, "Detalhes do anexo");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](18, BibliotecaMidiasTabComponent_ng_container_18_Template, 15, 7, "ng-container", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](19, "app-metadados-imagem-form", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("metadadosChange", function BibliotecaMidiasTabComponent_Template_app_metadados_imagem_form_metadadosChange_19_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx.onMetadadosChange($event));
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](20, "app-confirmar-exclusao-midia", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("confirmado", function BibliotecaMidiasTabComponent_Template_app_confirmar_exclusao_midia_confirmado_20_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx.confirmarExclusao());
          })("cancelado", function BibliotecaMidiasTabComponent_Template_app_confirmar_exclusao_midia_cancelado_20_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx.cancelarExclusao());
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        }
        if (rf & 2) {
          let tmp_7_0;
          let tmp_8_0;
          let tmp_9_0;
          let tmp_10_0;
          let tmp_11_0;
          const conteudoGrid_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵreference"](14);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayProperty"]("ngModel", ctx.filtro);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("options", ctx.filtroOptions);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayProperty"]("ngModel", ctx.termoPesquisa);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.carregando)("ngIfElse", conteudoGrid_r8);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.selecionada);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("textoAlternativo", (tmp_7_0 = ctx.selecionada == null ? null : ctx.selecionada.textoAlternativo) !== null && tmp_7_0 !== undefined ? tmp_7_0 : "")("titulo", (tmp_8_0 = ctx.selecionada == null ? null : ctx.selecionada.titulo) !== null && tmp_8_0 !== undefined ? tmp_8_0 : "")("legenda", (tmp_9_0 = ctx.selecionada == null ? null : ctx.selecionada.legenda) !== null && tmp_9_0 !== undefined ? tmp_9_0 : "")("descricao", (tmp_10_0 = ctx.selecionada == null ? null : ctx.selecionada.descricao) !== null && tmp_10_0 !== undefined ? tmp_10_0 : "")("urlArquivo", (tmp_11_0 = ctx.selecionada == null ? null : ctx.selecionada.urlArquivo) !== null && tmp_11_0 !== undefined ? tmp_11_0 : "")("disabled", !ctx.selecionada);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("visible", ctx.confirmExclusaoVisivel)("excluindo", ctx.excluindo);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_5__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.MaxLengthValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.NgModel, primeng_inputtext__WEBPACK_IMPORTED_MODULE_7__.InputText, primeng_dropdown__WEBPACK_IMPORTED_MODULE_8__.Dropdown, _metadados_imagem_form_metadados_imagem_form_component__WEBPACK_IMPORTED_MODULE_9__.MetadadosImagemFormComponent, _confirmar_exclusao_midia_confirmar_exclusao_midia_component__WEBPACK_IMPORTED_MODULE_10__.ConfirmarExclusaoMidiaComponent],
      styles: [".biblioteca[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-height: 32rem;\n}\n\n.biblioteca__filtros[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  gap: 2rem;\n  margin-bottom: 2rem;\n  flex-wrap: wrap;\n}\n.biblioteca__filtros[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 1.3rem;\n  font-weight: 600;\n  color: #26272b;\n  margin-bottom: 0.4rem;\n}\n\n.biblioteca__corpo[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 26rem;\n  gap: 2.4rem;\n  --area-max-height: clamp(16rem, calc(90vh - 18rem), 62rem);\n  height: var(--area-max-height);\n}\n@media (max-width: 900px) {\n  .biblioteca__corpo[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    --area-max-height: clamp(14rem, calc(90vh - 28rem), 28rem);\n    height: auto;\n  }\n}\n\n.biblioteca__principal[_ngcontent-%COMP%] {\n  min-width: 0;\n  box-sizing: border-box;\n  padding-top: 1.5rem;\n  height: 100%;\n  overflow-y: auto;\n}\n@media (max-width: 900px) {\n  .biblioteca__principal[_ngcontent-%COMP%] {\n    height: auto;\n    max-height: var(--area-max-height);\n  }\n}\n\n.campo-filtro[_ngcontent-%COMP%], \n.campo-pesquisa[_ngcontent-%COMP%] {\n  width: auto;\n}\n\n.campo-pesquisa[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 3.5rem;\n  font-size: 1.4rem;\n  padding: 0.75rem 0.75rem;\n  background: #ffffff;\n  border: 0.2rem solid #d9d9d9 !important;\n  border-radius: 4px;\n}\n\n.biblioteca__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));\n  gap: 1.2rem;\n}\n\n.midia-thumb[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  aspect-ratio: 1;\n  padding: 0;\n  border: 0.15rem solid transparent;\n  border-radius: 0.4rem;\n  overflow: hidden;\n  cursor: pointer;\n  background: #f5f5f5;\n}\n.midia-thumb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n.midia-thumb--selecionada[_ngcontent-%COMP%] {\n  border-color: #038e57;\n}\n\n.midia-thumb__check[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0.4rem;\n  right: 0.4rem;\n  width: 1.8rem;\n  height: 1.8rem;\n  border-radius: 0.3rem;\n  background: #038e57;\n  color: #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1rem;\n}\n\n.biblioteca__vazio[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.8rem;\n  color: #8c9aab;\n  font-size: 1.3rem;\n  text-align: center;\n  padding: 4rem 0;\n}\n\n.biblioteca__detalhes[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  margin: 0;\n  background: #f2f2f2;\n  border-radius: 0.6rem;\n  padding: 2rem;\n  height: 100%;\n  overflow-y: auto;\n}\n@media (max-width: 900px) {\n  .biblioteca__detalhes[_ngcontent-%COMP%] {\n    height: auto;\n    max-height: var(--area-max-height);\n  }\n}\n\n.detalhes-titulo[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 700;\n  color: #26272b;\n  margin: 0 0 1.6rem;\n}\n\n.detalhes-anexo[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1.2rem;\n  margin-bottom: 1.4rem;\n}\n\n.detalhes-anexo__thumb[_ngcontent-%COMP%] {\n  width: 6rem;\n  height: 6rem;\n  object-fit: cover;\n  border-radius: 0.4rem;\n  flex-shrink: 0;\n}\n\n.detalhes-anexo__info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.2rem;\n  font-size: 1.2rem;\n  color: #6b7280;\n  min-width: 0;\n}\n.detalhes-anexo__info[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.detalhes-anexo__nome[_ngcontent-%COMP%] {\n  color: #26272b;\n  font-weight: 600;\n}\n\n.btn-excluir-permanente[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  color: #dc2626;\n  font-size: 1.2rem;\n  padding: 0;\n  cursor: pointer;\n  margin-bottom: 2rem;\n}\n.btn-excluir-permanente[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n\n.detalhes-divisor[_ngcontent-%COMP%] {\n  border: none;\n  border-top: 0.1rem solid #e5e7eb;\n  margin: 0 0 2rem;\n}"]
    });
  }
}

/***/ },

/***/ 95283
/*!**********************************************************************************************************************************************************!*\
  !*** ./src/app/pages/conjunto-de-dados/components/inserir-conj-dados/imagem-capa/imagem-capa-modal/enviar-arquivos-tab/enviar-arquivos-tab.component.ts ***!
  \**********************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EnviarArquivosTabComponent: () => (/* binding */ EnviarArquivosTabComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var src_app_modules_core_services_midia_midia_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/modules/core/services/midia/midia.service */ 2085);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 16213);




function EnviarArquivosTabComponent_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "p", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](2, "Solte arquivos aqui para enviar");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "p", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](4, "OU");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "label", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, " Selecionar arquivos ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "input", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("change", function EnviarArquivosTabComponent_ng_container_1_Template_input_change_7_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r2);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.onFileInputChange($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](8, "p", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](9, "Tamanho m\u00E1ximo de upload de arquivo: 2 MB.");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainerEnd"]();
  }
}
function EnviarArquivosTabComponent_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "i", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "p", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](2, "Enviando imagem...");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
}
function EnviarArquivosTabComponent_div_4_p_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "p", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" Status ", ctx_r2.erroModal.statusCode, " ");
  }
}
function EnviarArquivosTabComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function EnviarArquivosTabComponent_div_4_Template_div_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r4);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.fecharModalErro());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function EnviarArquivosTabComponent_div_4_Template_div_click_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"]($event.stopPropagation());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "h2", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "p", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](6, EnviarArquivosTabComponent_div_4_p_6_Template, 2, 1, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "div", 15)(8, "button", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function EnviarArquivosTabComponent_div_4_Template_button_click_8_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r4);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.fecharModalErro());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](9, " Entendi ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", ctx_r2.erroModal.titulo, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx_r2.erroModal.mensagem);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx_r2.erroModal.statusCode);
  }
}
class EnviarArquivosTabComponent {
  constructor(midiaService) {
    this.midiaService = midiaService;
    this.tipoMidia = 'C';
    this.imagemEnviada = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
    this.arrastando = false;
    this.enviando = false;
    this.modalErroVisivel = false;
    this.erroModal = {
      titulo: 'Não foi possível enviar a imagem',
      statusCode: '',
      mensagem: ''
    };
  }
  onDragOver(event) {
    event.preventDefault();
    this.arrastando = true;
  }
  onDragLeave(event) {
    event.preventDefault();
    this.arrastando = false;
  }
  onDrop(event) {
    event.preventDefault();
    this.arrastando = false;
    const file = event.dataTransfer?.files?.[0];
    if (file) {
      this.processarArquivo(file);
    }
  }
  onFileInputChange(event) {
    const input = event.target;
    const file = input.files?.[0];
    if (file) {
      this.processarArquivo(file);
    }
    input.value = '';
  }
  fecharModalErro() {
    this.modalErroVisivel = false;
  }
  processarArquivo(file) {
    const erro = this.midiaService.validar(file);
    if (erro) {
      this.abrirModalErro(erro);
      return;
    }
    this.enviando = true;
    this.midiaService.upload(file, this.tipoMidia).subscribe({
      next: midia => {
        this.enviando = false;
        this.imagemEnviada.emit(midia);
      },
      error: err => {
        this.enviando = false;
        const {
          mensagem,
          statusCode
        } = this.midiaService.extrairErro(err);
        this.abrirModalErro(mensagem, statusCode);
      }
    });
  }
  abrirModalErro(mensagem, statusCode = '') {
    this.erroModal = {
      titulo: 'Não foi possível enviar a imagem',
      statusCode,
      mensagem
    };
    this.modalErroVisivel = true;
  }
  static {
    this.ɵfac = function EnviarArquivosTabComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || EnviarArquivosTabComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_modules_core_services_midia_midia_service__WEBPACK_IMPORTED_MODULE_1__.MidiaService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: EnviarArquivosTabComponent,
      selectors: [["app-enviar-arquivos-tab"]],
      inputs: {
        tipoMidia: "tipoMidia"
      },
      outputs: {
        imagemEnviada: "imagemEnviada"
      },
      standalone: false,
      decls: 5,
      vars: 5,
      consts: [["carregando", ""], [1, "dropzone", 3, "dragover", "dragleave", "drop"], [4, "ngIf", "ngIfElse"], ["class", "overlay", 3, "click", 4, "ngIf"], [1, "dropzone-titulo"], [1, "dropzone-ou"], [1, "dropzone-botao"], ["type", "file", "accept", "image/png,image/jpeg", "hidden", "", 3, "change"], [1, "dropzone-limite"], [1, "pi", "pi-spin", "pi-spinner", "dropzone-icon"], [1, "overlay", 3, "click"], ["role", "dialog", "aria-modal", "true", "aria-labelledby", "erro-upload-midia-titulo", 1, "dialog", 3, "click"], ["id", "erro-upload-midia-titulo", 1, "dialog-titulo"], [1, "dialog-mensagem"], ["class", "dialog-status", 4, "ngIf"], [1, "dialog-footer"], ["type", "button", 1, "btn-entendi", 3, "click"], [1, "dialog-status"]],
      template: function EnviarArquivosTabComponent_Template(rf, ctx) {
        if (rf & 1) {
          const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("dragover", function EnviarArquivosTabComponent_Template_div_dragover_0_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx.onDragOver($event));
          })("dragleave", function EnviarArquivosTabComponent_Template_div_dragleave_0_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx.onDragLeave($event));
          })("drop", function EnviarArquivosTabComponent_Template_div_drop_0_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx.onDrop($event));
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](1, EnviarArquivosTabComponent_ng_container_1_Template, 10, 0, "ng-container", 2)(2, EnviarArquivosTabComponent_ng_template_2_Template, 3, 0, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplateRefExtractor"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](4, EnviarArquivosTabComponent_div_4_Template, 10, 3, "div", 3);
        }
        if (rf & 2) {
          const carregando_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵreference"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassProp"]("dropzone--arrastando", ctx.arrastando);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", !ctx.enviando)("ngIfElse", carregando_r5);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.modalErroVisivel);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.NgIf],
      styles: [".dropzone[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  width: 100%;\n  min-height: 32rem;\n  border: 0.15rem solid transparent;\n  border-radius: 0.6rem;\n  padding: 4rem 2rem;\n  transition: border-color 0.15s, background-color 0.15s;\n}\n.dropzone--arrastando[_ngcontent-%COMP%] {\n  border-color: #038e57;\n  border-style: dashed;\n  background-color: #f0faf5;\n}\n\n.dropzone-icon[_ngcontent-%COMP%] {\n  font-size: 3.2rem;\n  color: #8c9aab;\n  margin-bottom: 1.2rem;\n}\n\n.dropzone-titulo[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  color: #36434d;\n  margin: 0 0 0.4rem;\n}\n\n.dropzone-ou[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  color: #8c9aab;\n  margin: 0 0 1.2rem;\n}\n\n.dropzone-botao[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0.8rem 1.8rem;\n  border: 0.1rem solid #038e57;\n  border-radius: 0.4rem;\n  color: #038e57;\n  font-size: 1.3rem;\n  font-weight: 500;\n  cursor: pointer;\n  background: #fff;\n  transition: background-color 0.15s;\n}\n.dropzone-botao[_ngcontent-%COMP%]:hover {\n  background: #f0faf5;\n}\n\n.dropzone-limite[_ngcontent-%COMP%] {\n  font-size: 1.15rem;\n  color: #8c9aab;\n  margin: 1.2rem 0 0;\n}\n\n.overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.45);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 12000;\n}\n\n.dialog[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 1.2rem;\n  padding: 2.8rem 3.2rem;\n  width: 100%;\n  max-width: 42rem;\n  box-shadow: 0 0.8rem 3.2rem rgba(0, 0, 0, 0.18);\n}\n\n.dialog-titulo[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 700;\n  color: #1a1a1a;\n  margin: 0 0 1.2rem;\n  line-height: 1.4;\n}\n\n.dialog-mensagem[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  color: #3a4756;\n  line-height: 1.5;\n  margin: 0;\n}\n\n.dialog-status[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  color: #8c9aab;\n  margin: 0.6rem 0 0;\n}\n\n.dialog-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  margin-top: 2rem;\n}\n\n.btn-entendi[_ngcontent-%COMP%] {\n  padding: 1rem 2.4rem;\n  border: none;\n  border-radius: 0.4rem;\n  background: #038e57;\n  color: #fff;\n  font-size: 1.4rem;\n  font-weight: 500;\n  cursor: pointer;\n}\n.btn-entendi[_ngcontent-%COMP%]:hover {\n  background: #026e44;\n}"]
    });
  }
}

/***/ },

/***/ 28728
/*!************************************************************************************************************************************!*\
  !*** ./src/app/pages/conjunto-de-dados/components/inserir-conj-dados/imagem-capa/imagem-capa-modal/imagem-capa-modal.component.ts ***!
  \************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ImagemCapaModalComponent: () => (/* binding */ ImagemCapaModalComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var src_app_modules_core_services_midia_midia_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/modules/core/services/midia/midia.service */ 2085);
/* harmony import */ var primeng_api__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! primeng/api */ 5779);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var primeng_dialog__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! primeng/dialog */ 86781);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! primeng/button */ 81141);
/* harmony import */ var primeng_tabview__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! primeng/tabview */ 74945);
/* harmony import */ var _enviar_arquivos_tab_enviar_arquivos_tab_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./enviar-arquivos-tab/enviar-arquivos-tab.component */ 95283);
/* harmony import */ var _biblioteca_midias_tab_biblioteca_midias_tab_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./biblioteca-midias-tab/biblioteca-midias-tab.component */ 20751);










const _c0 = () => ({
  width: "min(90rem, 95vw)"
});
function ImagemCapaModalComponent_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "span", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx_r0.tituloModal);
  }
}
function ImagemCapaModalComponent_ng_template_7_button_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "button", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ImagemCapaModalComponent_ng_template_7_button_0_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r0.fechar());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
}
function ImagemCapaModalComponent_ng_template_7_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "button", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ImagemCapaModalComponent_ng_template_7_button_1_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r3);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r0.definir());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("label", ctx_r0.textoDefinir)("disabled", ctx_r0.salvando)("loading", ctx_r0.salvando);
  }
}
function ImagemCapaModalComponent_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](0, ImagemCapaModalComponent_ng_template_7_button_0_Template, 1, 0, "button", 9)(1, ImagemCapaModalComponent_ng_template_7_button_1_Template, 1, 3, "button", 10);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx_r0.activeTabIndex === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx_r0.activeTabIndex === 1);
  }
}
class ImagemCapaModalComponent {
  get tituloModal() {
    return this.tipoMidia === 'C' ? 'Imagem Destacada' : 'Logotipo do Produto';
  }
  get textoDefinir() {
    return this.tipoMidia === 'C' ? 'Definir Imagem Destacada' : 'Definir Logotipo';
  }
  constructor(midiaService, messageService) {
    this.midiaService = midiaService;
    this.messageService = messageService;
    this.visible = false;
    this.tipoMidia = 'C';
    this.visibleChange = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
    this.capaDefinida = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
    this.activeTabIndex = 0;
    this.selecionada = null;
    this.salvando = false;
  }
  onImagemEnviada(midia) {
    this.selecionada = midia;
    this.activeTabIndex = 1;
  }
  onImagemSelecionadaBiblioteca(midia) {
    this.selecionada = midia;
  }
  definir() {
    if (!this.selecionada) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Atenção',
        detail: 'Deve ser selecionado uma imagem'
      });
      return;
    }
    this.salvando = true;
    this.midiaService.salvarMetadados(this.selecionada.id).subscribe({
      next: midia => {
        this.salvando = false;
        this.capaDefinida.emit(midia);
        this.fechar();
      },
      error: err => {
        this.salvando = false;
        const {
          mensagem
        } = this.midiaService.extrairErro(err);
        this.messageService.add({
          severity: 'warn',
          summary: 'Não foi possível salvar a imagem destacada',
          detail: mensagem
        });
      }
    });
  }
  fechar() {
    this.visible = false;
    this.visibleChange.emit(false);
    this.selecionada = null;
    this.activeTabIndex = 0;
  }
  static {
    this.ɵfac = function ImagemCapaModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ImagemCapaModalComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_modules_core_services_midia_midia_service__WEBPACK_IMPORTED_MODULE_1__.MidiaService), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](primeng_api__WEBPACK_IMPORTED_MODULE_2__.MessageService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: ImagemCapaModalComponent,
      selectors: [["app-imagem-capa-modal"]],
      inputs: {
        visible: "visible",
        tipoMidia: "tipoMidia"
      },
      outputs: {
        visibleChange: "visibleChange",
        capaDefinida: "capaDefinida"
      },
      standalone: false,
      decls: 8,
      vars: 13,
      consts: [["styleClass", "imagem-capa-dialog", 3, "visibleChange", "onHide", "visible", "modal", "closable", "draggable", "resizable", "baseZIndex"], ["pTemplate", "header"], ["styleClass", "imagem-capa-tabs", 3, "activeIndexChange", "activeIndex"], ["header", "Enviar Arquivos"], [3, "imagemEnviada", "tipoMidia"], ["header", "Biblioteca de M\u00EDdias"], [3, "imagemSelecionada", "tipoMidia", "idParaSelecionar"], ["pTemplate", "footer"], [1, "dialog-titulo"], ["type", "button", "pButton", "", "label", "Cancelar", "class", "btn-cancelar-capa", 3, "click", 4, "ngIf"], ["type", "button", "pButton", "", "class", "btn-definir-capa", 3, "label", "disabled", "loading", "click", 4, "ngIf"], ["type", "button", "pButton", "", "label", "Cancelar", 1, "btn-cancelar-capa", 3, "click"], ["type", "button", "pButton", "", 1, "btn-definir-capa", 3, "click", "label", "disabled", "loading"]],
      template: function ImagemCapaModalComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "p-dialog", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayListener"]("visibleChange", function ImagemCapaModalComponent_Template_p_dialog_visibleChange_0_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayBindingSet"](ctx.visible, $event) || (ctx.visible = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("onHide", function ImagemCapaModalComponent_Template_p_dialog_onHide_0_listener() {
            return ctx.fechar();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](1, ImagemCapaModalComponent_ng_template_1_Template, 2, 1, "ng-template", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "p-tabView", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayListener"]("activeIndexChange", function ImagemCapaModalComponent_Template_p_tabView_activeIndexChange_2_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayBindingSet"](ctx.activeTabIndex, $event) || (ctx.activeTabIndex = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "p-tabPanel", 3)(4, "app-enviar-arquivos-tab", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("imagemEnviada", function ImagemCapaModalComponent_Template_app_enviar_arquivos_tab_imagemEnviada_4_listener($event) {
            return ctx.onImagemEnviada($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "p-tabPanel", 5)(6, "app-biblioteca-midias-tab", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("imagemSelecionada", function ImagemCapaModalComponent_Template_app_biblioteca_midias_tab_imagemSelecionada_6_listener($event) {
            return ctx.onImagemSelecionadaBiblioteca($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](7, ImagemCapaModalComponent_ng_template_7_Template, 2, 2, "ng-template", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        }
        if (rf & 2) {
          let tmp_10_0;
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵstyleMap"](_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](12, _c0));
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayProperty"]("visible", ctx.visible);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("modal", true)("closable", true)("draggable", false)("resizable", false)("baseZIndex", 11000);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayProperty"]("activeIndex", ctx.activeTabIndex);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("tipoMidia", ctx.tipoMidia);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("tipoMidia", ctx.tipoMidia)("idParaSelecionar", (tmp_10_0 = ctx.selecionada == null ? null : ctx.selecionada.id) !== null && tmp_10_0 !== undefined ? tmp_10_0 : null);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.NgIf, primeng_api__WEBPACK_IMPORTED_MODULE_2__.PrimeTemplate, primeng_dialog__WEBPACK_IMPORTED_MODULE_4__.Dialog, primeng_button__WEBPACK_IMPORTED_MODULE_5__.ButtonDirective, primeng_tabview__WEBPACK_IMPORTED_MODULE_6__.TabView, primeng_tabview__WEBPACK_IMPORTED_MODULE_6__.TabPanel, _enviar_arquivos_tab_enviar_arquivos_tab_component__WEBPACK_IMPORTED_MODULE_7__.EnviarArquivosTabComponent, _biblioteca_midias_tab_biblioteca_midias_tab_component__WEBPACK_IMPORTED_MODULE_8__.BibliotecaMidiasTabComponent],
      styles: [".dialog-titulo[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 700;\n  color: #26272b;\n}\n\n.btn-definir-capa[_ngcontent-%COMP%] {\n  background: #038e57;\n  border-color: #038e57;\n  font-size: 1.3rem;\n}\n.btn-definir-capa[_ngcontent-%COMP%]:enabled:hover {\n  background: #026e44;\n  border-color: #026e44;\n}\n.btn-definir-capa[_ngcontent-%COMP%]:disabled {\n  background: #e5e7eb;\n  border-color: #e5e7eb;\n  color: #9ca3af;\n  opacity: 1;\n}\n\n.btn-cancelar-capa[_ngcontent-%COMP%] {\n  background: #fff;\n  color: #038e57;\n  border: 0.1rem solid #038e57;\n  font-size: 1.3rem;\n}\n.btn-cancelar-capa[_ngcontent-%COMP%]:enabled:hover {\n  background: #f0faf5;\n  color: #038e57;\n}\n\n[_nghost-%COMP%]     .p-tabview.imagem-capa-tabs .p-tabview-nav {\n  border-bottom: 0.1rem solid #e5e7eb;\n}\n[_nghost-%COMP%]     .p-tabview.imagem-capa-tabs .p-tabview-nav li {\n  margin-right: 0.4rem;\n}\n[_nghost-%COMP%]     .p-tabview.imagem-capa-tabs .p-tabview-nav li .p-tabview-nav-link {\n  border: 0.1rem solid #e5e7eb;\n  border-bottom: none;\n  border-radius: 0.4rem 0.4rem 0 0;\n  background: #f9fafb;\n  color: #6b7280;\n  padding: 1rem 1.6rem;\n  font-size: 1.4rem;\n  font-weight: 500;\n  box-shadow: none;\n}\n[_nghost-%COMP%]     .p-tabview.imagem-capa-tabs .p-tabview-nav li.p-highlight .p-tabview-nav-link {\n  background: #fff;\n  color: #26272b;\n  font-weight: 700;\n  border-color: #e5e7eb #e5e7eb #fff;\n  margin-bottom: -0.1rem;\n}\n[_nghost-%COMP%]     .p-tabview.imagem-capa-tabs .p-tabview-panels {\n  border: none;\n  padding: 0 0 0;\n  background: transparent;\n}\n[_nghost-%COMP%]     .p-tabview.imagem-capa-tabs .p-tabview-ink-bar {\n  display: none;\n}\n\n[_nghost-%COMP%]     .p-dialog.imagem-capa-dialog .p-dialog-content {\n  overflow: hidden;\n}\n[_nghost-%COMP%]     .p-dialog.imagem-capa-dialog .p-dialog-footer {\n  border-top: 0.1rem solid #e5e7eb;\n}"]
    });
  }
}

/***/ },

/***/ 12435
/*!************************************************************************************************************!*\
  !*** ./src/app/pages/conjunto-de-dados/components/inserir-conj-dados/imagem-capa/imagem-capa.component.ts ***!
  \************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ImagemCapaComponent: () => (/* binding */ ImagemCapaComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var primeng_skeleton__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! primeng/skeleton */ 65716);
/* harmony import */ var _imagem_capa_modal_imagem_capa_modal_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./imagem-capa-modal/imagem-capa-modal.component */ 28728);





function ImagemCapaComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](1, "p-skeleton", 6)(2, "p-skeleton", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
}
function ImagemCapaComponent_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "button", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ImagemCapaComponent_button_2_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r1.abrirModal());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("disabled", ctx_r1.desabilitado);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", ctx_r1.tipoMidia === "C" ? "Imagem de Capa" : "Logotipo do Produto", " ");
  }
}
function ImagemCapaComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](1, "img", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "button", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ImagemCapaComponent_div_3_Template_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r1.removerCapa());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("src", ctx_r1.capaAtual.url, _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsanitizeUrl"])("alt", ctx_r1.capaAtual.titulo || (ctx_r1.tipoMidia === "C" ? "Imagem de capa" : "Logotipo do produto"));
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", ctx_r1.tipoMidia === "C" ? "Remover Capa" : "Remover Logotipo", " ");
  }
}
function ImagemCapaComponent_app_imagem_capa_modal_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "app-imagem-capa-modal", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayListener"]("visibleChange", function ImagemCapaComponent_app_imagem_capa_modal_4_Template_app_imagem_capa_modal_visibleChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r4);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayBindingSet"](ctx_r1.modalVisivel, $event) || (ctx_r1.modalVisivel = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("capaDefinida", function ImagemCapaComponent_app_imagem_capa_modal_4_Template_app_imagem_capa_modal_capaDefinida_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r4);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r1.onCapaDefinida($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayProperty"]("visible", ctx_r1.modalVisivel);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("tipoMidia", ctx_r1.tipoMidia);
  }
}
class ImagemCapaComponent {
  constructor() {
    this.capaChange = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
    this.carregando = false;
    this.tipoMidia = 'C';
    /** Bloqueia a abertura do modal de seleção */
    this.desabilitado = false;
    this.modalVisivel = false;
    this.capaAtual = null;
  }
  get imagemCapaUrl() {
    return this.capaAtual?.urlArquivo ?? null;
  }
  get idMidia() {
    const id = this.capaAtual?.id;
    if (!id) {
      return null;
    }
    const num = Number(id);
    return Number.isFinite(num) ? num : null;
  }
  abrirModal() {
    if (this.desabilitado) {
      return;
    }
    this.modalVisivel = true;
  }
  onCapaDefinida(midia) {
    this.capaAtual = midia;
    this.capaChange.emit(midia);
  }
  removerCapa() {
    this.capaAtual = null;
    this.capaChange.emit(null);
  }
  definirMidiaPorUrl(url, idMidia) {
    if (!url) {
      return;
    }
    this.capaAtual = {
      id: idMidia != null ? String(idMidia) : 'carregada',
      tipoMidia: this.tipoMidia,
      url,
      urlArquivo: url,
      nomeArquivo: '',
      formato: 'PNG',
      tamanhoBytes: 0,
      largura: 0,
      altura: 0,
      dataInsercao: new Date().toISOString(),
      dataProcessamento: '',
      idUsuarioComplemento: null,
      textoAlternativo: '',
      titulo: '',
      legenda: '',
      descricao: ''
    };
  }
  static {
    this.ɵfac = function ImagemCapaComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ImagemCapaComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: ImagemCapaComponent,
      selectors: [["app-imagem-capa"]],
      inputs: {
        carregando: "carregando",
        tipoMidia: "tipoMidia",
        desabilitado: "desabilitado"
      },
      outputs: {
        capaChange: "capaChange"
      },
      standalone: false,
      decls: 5,
      vars: 4,
      consts: [[1, "imagem-capa"], ["class", "imagem-capa__skeleton", "aria-busy", "true", "aria-label", "Carregando imagem de capa", 4, "ngIf"], ["type", "button", "class", "btn-imagem-capa", 3, "disabled", "click", 4, "ngIf"], ["class", "imagem-capa__miniatura", 4, "ngIf"], [3, "visible", "tipoMidia", "visibleChange", "capaDefinida", 4, "ngIf"], ["aria-busy", "true", "aria-label", "Carregando imagem de capa", 1, "imagem-capa__skeleton"], ["width", "16rem", "height", "16rem", "borderRadius", "0.6rem"], ["width", "16rem", "height", "4rem", "borderRadius", "0.4rem"], ["type", "button", 1, "btn-imagem-capa", 3, "click", "disabled"], [1, "imagem-capa__miniatura"], [3, "src", "alt"], ["type", "button", 1, "btn-remover-capa", 3, "click"], [3, "visibleChange", "capaDefinida", "visible", "tipoMidia"]],
      template: function ImagemCapaComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](1, ImagemCapaComponent_div_1_Template, 3, 0, "div", 1)(2, ImagemCapaComponent_button_2_Template, 2, 2, "button", 2)(3, ImagemCapaComponent_div_3_Template, 4, 3, "div", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](4, ImagemCapaComponent_app_imagem_capa_modal_4_Template, 1, 2, "app-imagem-capa-modal", 4);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.carregando);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", !ctx.carregando && !ctx.capaAtual);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", !ctx.carregando && ctx.capaAtual);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.modalVisivel);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_1__.NgIf, primeng_skeleton__WEBPACK_IMPORTED_MODULE_2__.Skeleton, _imagem_capa_modal_imagem_capa_modal_component__WEBPACK_IMPORTED_MODULE_3__.ImagemCapaModalComponent],
      styles: [".imagem-capa__skeleton[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 1rem;\n}\n.imagem-capa__skeleton[_ngcontent-%COMP%]     .p-skeleton {\n  background: #e9eef3;\n}\n.imagem-capa__skeleton[_ngcontent-%COMP%]     .p-skeleton::after {\n  background: linear-gradient(90deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.55) 50%, rgba(255, 255, 255, 0) 100%);\n}\n\n.btn-imagem-capa[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  width: 100%;\n  justify-content: center;\n  padding: 1.2rem;\n  border: 0.1rem solid #038e57;\n  border-radius: 0.8rem;\n  background: #fff;\n  color: #038e57;\n  font-size: 1.3rem;\n  font-weight: 500;\n  cursor: pointer;\n  transition: background-color 0.15s;\n}\n.btn-imagem-capa[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #f0faf5;\n}\n.btn-imagem-capa[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n\n.imagem-capa__miniatura[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 1rem;\n}\n.imagem-capa__miniatura[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 16rem;\n  aspect-ratio: 1;\n  object-fit: cover;\n  border-radius: 0.6rem;\n  border: 0.1rem solid #e5e7eb;\n}\n\n.btn-remover-capa[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 1rem;\n  border: 0.1rem solid #038e57;\n  border-radius: 0.4rem;\n  background: #fff;\n  color: #038e57;\n  font-size: 1.3rem;\n  font-weight: 500;\n  cursor: pointer;\n  transition: background-color 0.15s;\n}\n.btn-remover-capa[_ngcontent-%COMP%]:hover {\n  background: #f0faf5;\n}"]
    });
  }
}

/***/ },

/***/ 79362
/*!*********************************************************************************************************!*\
  !*** ./src/app/pages/conjunto-de-dados/components/inserir-conj-dados/imagem-capa/imagem-capa.module.ts ***!
  \*********************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ImagemCapaModule: () => (/* binding */ ImagemCapaModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var primeng_inputtext__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! primeng/inputtext */ 22242);
/* harmony import */ var primeng_textarea__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! primeng/textarea */ 70063);
/* harmony import */ var primeng_dropdown__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! primeng/dropdown */ 88150);
/* harmony import */ var primeng_dialog__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! primeng/dialog */ 86781);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! primeng/button */ 81141);
/* harmony import */ var primeng_skeleton__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! primeng/skeleton */ 65716);
/* harmony import */ var primeng_tabview__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! primeng/tabview */ 74945);
/* harmony import */ var _imagem_capa_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./imagem-capa.component */ 12435);
/* harmony import */ var _imagem_capa_modal_imagem_capa_modal_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./imagem-capa-modal/imagem-capa-modal.component */ 28728);
/* harmony import */ var _imagem_capa_modal_enviar_arquivos_tab_enviar_arquivos_tab_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./imagem-capa-modal/enviar-arquivos-tab/enviar-arquivos-tab.component */ 95283);
/* harmony import */ var _imagem_capa_modal_biblioteca_midias_tab_biblioteca_midias_tab_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./imagem-capa-modal/biblioteca-midias-tab/biblioteca-midias-tab.component */ 20751);
/* harmony import */ var _metadados_imagem_form_metadados_imagem_form_component__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./metadados-imagem-form/metadados-imagem-form.component */ 60192);
/* harmony import */ var _confirmar_exclusao_midia_confirmar_exclusao_midia_component__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./confirmar-exclusao-midia/confirmar-exclusao-midia.component */ 1232);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/core */ 17705);


// PrimeNG














/**
 * Seletor de imagem de capa (upload + biblioteca de mídias).
 * Compartilhado entre Conjunto de Dados e Produtos.
 */
class ImagemCapaModule {
  static {
    this.ɵfac = function ImagemCapaModule_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ImagemCapaModule)();
    };
  }
  static {
    this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdefineNgModule"]({
      type: ImagemCapaModule
    });
  }
  static {
    this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵdefineInjector"]({
      imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, primeng_inputtext__WEBPACK_IMPORTED_MODULE_2__.InputTextModule, primeng_textarea__WEBPACK_IMPORTED_MODULE_3__.TextareaModule, primeng_dropdown__WEBPACK_IMPORTED_MODULE_4__.DropdownModule, primeng_dialog__WEBPACK_IMPORTED_MODULE_5__.DialogModule, primeng_button__WEBPACK_IMPORTED_MODULE_6__.ButtonModule, primeng_skeleton__WEBPACK_IMPORTED_MODULE_7__.SkeletonModule, primeng_tabview__WEBPACK_IMPORTED_MODULE_8__.TabViewModule]
    });
  }
}
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵsetNgModuleScope"](ImagemCapaModule, {
    declarations: [_imagem_capa_component__WEBPACK_IMPORTED_MODULE_9__.ImagemCapaComponent, _imagem_capa_modal_imagem_capa_modal_component__WEBPACK_IMPORTED_MODULE_10__.ImagemCapaModalComponent, _imagem_capa_modal_enviar_arquivos_tab_enviar_arquivos_tab_component__WEBPACK_IMPORTED_MODULE_11__.EnviarArquivosTabComponent, _imagem_capa_modal_biblioteca_midias_tab_biblioteca_midias_tab_component__WEBPACK_IMPORTED_MODULE_12__.BibliotecaMidiasTabComponent, _metadados_imagem_form_metadados_imagem_form_component__WEBPACK_IMPORTED_MODULE_13__.MetadadosImagemFormComponent, _confirmar_exclusao_midia_confirmar_exclusao_midia_component__WEBPACK_IMPORTED_MODULE_14__.ConfirmarExclusaoMidiaComponent],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, primeng_inputtext__WEBPACK_IMPORTED_MODULE_2__.InputTextModule, primeng_textarea__WEBPACK_IMPORTED_MODULE_3__.TextareaModule, primeng_dropdown__WEBPACK_IMPORTED_MODULE_4__.DropdownModule, primeng_dialog__WEBPACK_IMPORTED_MODULE_5__.DialogModule, primeng_button__WEBPACK_IMPORTED_MODULE_6__.ButtonModule, primeng_skeleton__WEBPACK_IMPORTED_MODULE_7__.SkeletonModule, primeng_tabview__WEBPACK_IMPORTED_MODULE_8__.TabViewModule],
    exports: [_imagem_capa_component__WEBPACK_IMPORTED_MODULE_9__.ImagemCapaComponent]
  });
})();

/***/ },

/***/ 60192
/*!********************************************************************************************************************************************!*\
  !*** ./src/app/pages/conjunto-de-dados/components/inserir-conj-dados/imagem-capa/metadados-imagem-form/metadados-imagem-form.component.ts ***!
  \********************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MetadadosImagemFormComponent: () => (/* binding */ MetadadosImagemFormComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var primeng_inputtext__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! primeng/inputtext */ 22242);
/* harmony import */ var primeng_textarea__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! primeng/textarea */ 70063);





class MetadadosImagemFormComponent {
  constructor() {
    this.textoAlternativo = '';
    this.titulo = '';
    this.legenda = '';
    this.descricao = '';
    this.urlArquivo = '';
    this.disabled = false;
    this.metadadosChange = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
  }
  onCampoChange() {
    this.metadadosChange.emit({
      textoAlternativo: this.textoAlternativo,
      titulo: this.titulo,
      legenda: this.legenda,
      descricao: this.descricao
    });
  }
  static {
    this.ɵfac = function MetadadosImagemFormComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || MetadadosImagemFormComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: MetadadosImagemFormComponent,
      selectors: [["app-metadados-imagem-form"]],
      inputs: {
        textoAlternativo: "textoAlternativo",
        titulo: "titulo",
        legenda: "legenda",
        descricao: "descricao",
        urlArquivo: "urlArquivo",
        disabled: "disabled"
      },
      outputs: {
        metadadosChange: "metadadosChange"
      },
      standalone: false,
      decls: 31,
      vars: 21,
      consts: [[1, "metadados-form"], [1, "campo"], ["for", "textoAlternativo"], ["id", "textoAlternativo", "type", "text", "pInputText", "", "maxlength", "150", 3, "ngModelChange", "ngModel", "disabled"], [1, "contador-caracteres"], [1, "campo-ajuda"], ["for", "titulo"], ["id", "titulo", "type", "text", "pInputText", "", "maxlength", "150", 3, "ngModelChange", "ngModel", "disabled"], ["for", "legenda"], ["id", "legenda", "type", "text", "pInputText", "", "maxlength", "200", 3, "ngModelChange", "ngModel", "disabled"], ["for", "descricao"], ["id", "descricao", "pInputTextarea", "", "rows", "3", "maxlength", "500", 3, "ngModelChange", "ngModel", "disabled"], ["for", "urlArquivo"], ["id", "urlArquivo", "type", "text", "pInputText", "", "readonly", "", 1, "campo-url", 3, "ngModel"]],
      template: function MetadadosImagemFormComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "label", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "Texto alternativo");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "input", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayListener"]("ngModelChange", function MetadadosImagemFormComponent_Template_input_ngModelChange_4_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayBindingSet"](ctx.textoAlternativo, $event) || (ctx.textoAlternativo = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("ngModelChange", function MetadadosImagemFormComponent_Template_input_ngModelChange_4_listener() {
            return ctx.onCampoChange();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "span", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8, " Descreva a finalidade da imagem. Deixe em branco se a imagem \u00E9 apenas decorativa. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "div", 1)(10, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](11, "T\u00EDtulo");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](12, "input", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayListener"]("ngModelChange", function MetadadosImagemFormComponent_Template_input_ngModelChange_12_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayBindingSet"](ctx.titulo, $event) || (ctx.titulo = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("ngModelChange", function MetadadosImagemFormComponent_Template_input_ngModelChange_12_listener() {
            return ctx.onCampoChange();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](13, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](14);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](15, "div", 1)(16, "label", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](17, "Legenda");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](18, "input", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayListener"]("ngModelChange", function MetadadosImagemFormComponent_Template_input_ngModelChange_18_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayBindingSet"](ctx.legenda, $event) || (ctx.legenda = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("ngModelChange", function MetadadosImagemFormComponent_Template_input_ngModelChange_18_listener() {
            return ctx.onCampoChange();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](19, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](20);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](21, "div", 1)(22, "label", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](23, "Descri\u00E7\u00E3o");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](24, "textarea", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayListener"]("ngModelChange", function MetadadosImagemFormComponent_Template_textarea_ngModelChange_24_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayBindingSet"](ctx.descricao, $event) || (ctx.descricao = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("ngModelChange", function MetadadosImagemFormComponent_Template_textarea_ngModelChange_24_listener() {
            return ctx.onCampoChange();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](25, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](26);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](27, "div", 1)(28, "label", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](29, "URL do Arquivo");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](30, "input", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayProperty"]("ngModel", ctx.textoAlternativo);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("disabled", ctx.disabled);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassProp"]("limite-proximo", ctx.textoAlternativo.length >= 135);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", ctx.textoAlternativo.length, "/150 ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayProperty"]("ngModel", ctx.titulo);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("disabled", ctx.disabled);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassProp"]("limite-proximo", ctx.titulo.length >= 135);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", ctx.titulo.length, "/150 ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayProperty"]("ngModel", ctx.legenda);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("disabled", ctx.disabled);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassProp"]("limite-proximo", ctx.legenda.length >= 180);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", ctx.legenda.length, "/200 ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayProperty"]("ngModel", ctx.descricao);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("disabled", ctx.disabled);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassProp"]("limite-proximo", ctx.descricao.length >= 450);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", ctx.descricao.length, "/500 ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngModel", ctx.urlArquivo);
        }
      },
      dependencies: [_angular_forms__WEBPACK_IMPORTED_MODULE_1__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.MaxLengthValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.NgModel, primeng_inputtext__WEBPACK_IMPORTED_MODULE_2__.InputText, primeng_textarea__WEBPACK_IMPORTED_MODULE_3__.Textarea],
      styles: [".metadados-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.6rem;\n}\n\n.campo[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n.campo[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n  font-weight: 600;\n  color: #26272b;\n}\n.campo[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.campo[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  font-size: 1.3rem;\n  border-radius: 0.4rem;\n  background: #fff;\n}\n.campo[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:disabled, \n.campo[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:disabled {\n  background: #fff;\n  color: #9ca3af;\n  cursor: default;\n}\n.campo[_ngcontent-%COMP%]   input.p-inputtext[_ngcontent-%COMP%]:enabled:hover, \n.campo[_ngcontent-%COMP%]   textarea.p-inputtextarea[_ngcontent-%COMP%]:enabled:hover {\n  border-color: #c5d3de !important;\n  box-shadow: none !important;\n  background: #fff !important;\n}\n\n.campo-url[_ngcontent-%COMP%] {\n  background: #fff;\n  color: #6b7280;\n  border-color: #93c5fd !important;\n  cursor: default;\n}\n\n.campo-ajuda[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  color: #6b7280;\n  line-height: 1.4;\n}\n\n.contador-caracteres[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  margin-top: 0.4rem;\n  font-size: 1.2rem;\n  color: #6b7280;\n}\n\n.contador-caracteres.limite-proximo[_ngcontent-%COMP%] {\n  color: #d97706;\n  font-weight: 600;\n}"]
    });
  }
}

/***/ },

/***/ 21142
/*!**********************************************************!*\
  !*** ./node_modules/primeng/fesm2022/primeng-editor.mjs ***!
  \**********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EDITOR_VALUE_ACCESSOR: () => (/* binding */ EDITOR_VALUE_ACCESSOR),
/* harmony export */   Editor: () => (/* binding */ Editor),
/* harmony export */   EditorClasses: () => (/* binding */ EditorClasses),
/* harmony export */   EditorModule: () => (/* binding */ EditorModule),
/* harmony export */   EditorStyle: () => (/* binding */ EditorStyle)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ 69377);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var _primeuix_utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @primeuix/utils */ 17955);
/* harmony import */ var primeng_api__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! primeng/api */ 5779);
/* harmony import */ var primeng_basecomponent__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! primeng/basecomponent */ 13491);
/* harmony import */ var primeng_base__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! primeng/base */ 99734);









const _c0 = ["header"];
const _c1 = [[["p-header"]]];
const _c2 = ["p-header"];
function Editor_div_1_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainer"](0);
  }
}
function Editor_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵprojection"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](2, Editor_div_1_ng_container_2_Template, 1, 0, "ng-container", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngTemplateOutlet", ctx_r0.headerTemplate || ctx_r0._headerTemplate);
  }
}
function Editor_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 3)(1, "span", 5)(2, "select", 6)(3, "option", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4, "Heading");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "option", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](6, "Subheading");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](7, "option", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](8, "Normal");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](9, "select", 10)(10, "option", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](11, "Sans Serif");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](12, "option", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](13, "Serif");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](14, "option", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](15, "Monospace");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](16, "span", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](17, "button", 13)(18, "button", 14)(19, "button", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](20, "span", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](21, "select", 16)(22, "select", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](23, "span", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](24, "button", 18)(25, "button", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](26, "select", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](27, "option", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](28, "option", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](29, "center");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](30, "option", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](31, "right");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](32, "option", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](33, "justify");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](34, "span", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](35, "button", 24)(36, "button", 25)(37, "button", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](38, "span", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](39, "button", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
}
const theme = ({
  dt
}) => `
/*!
* Quill Editor v1.3.3
* https://quilljs.com/
* Copyright (c) 2014, Jason Chen
* Copyright (c) 2013, salesforce.com
*/
.ql-container {
    box-sizing: border-box;
    font-family: Helvetica, Arial, sans-serif;
    font-size: 13px;
    height: 100%;
    margin: 0;
    position: relative;
}
.ql-container.ql-disabled .ql-tooltip {
    visibility: hidden;
}
.ql-container.ql-disabled .ql-editor ul[data-checked] > li::before {
    pointer-events: none;
}
.ql-clipboard {
    inset-inline-start: -100000px;
    height: 1px;
    overflow-y: hidden;
    position: absolute;
    top: 50%;
}
.ql-clipboard p {
    margin: 0;
    padding: 0;
}
.ql-editor {
    box-sizing: border-box;
    line-height: 1.42;
    height: 100%;
    outline: none;
    overflow-y: auto;
    padding: 12px 15px;
    tab-size: 4;
    -moz-tab-size: 4;
    text-align: start;
    white-space: pre-wrap;
    word-wrap: break-word;
}
.ql-editor > * {
    cursor: text;
}
.ql-editor p,
.ql-editor ol,
.ql-editor ul,
.ql-editor pre,
.ql-editor blockquote,
.ql-editor h1,
.ql-editor h2,
.ql-editor h3,
.ql-editor h4,
.ql-editor h5,
.ql-editor h6 {
    margin: 0;
    padding: 0;
    counter-reset: list-1 list-2 list-3 list-4 list-5 list-6 list-7 list-8 list-9;
}
.ql-editor ol,
.ql-editor ul {
    padding-inline-start: 1.5rem;
}
.ql-editor ol > li,
.ql-editor ul > li {
    list-style-type: none;
}
.ql-editor ul > li::before {
    content: '\\2022';
}
.ql-editor ul[data-checked='true'],
.ql-editor ul[data-checked='false'] {
    pointer-events: none;
}
.ql-editor ul[data-checked='true'] > li *,
.ql-editor ul[data-checked='false'] > li * {
    pointer-events: all;
}
.ql-editor ul[data-checked='true'] > li::before,
.ql-editor ul[data-checked='false'] > li::before {
    color: #777;
    cursor: pointer;
    pointer-events: all;
}
.ql-editor ul[data-checked='true'] > li::before {
    content: '\\2611';
}
.ql-editor ul[data-checked='false'] > li::before {
    content: '\\2610';
}
.ql-editor li::before {
    display: inline-block;
    white-space: nowrap;
    width: 1.2rem;
}
.ql-editor li:not(.ql-direction-rtl)::before {
    margin-inline-start: -1.5rem;
    margin-inline-end: 0.3rem;
    text-align: end;
}
.ql-editor li.ql-direction-rtl::before {
    margin-inline-start: 0.3rem;
    margin-inline-end: -1.5rem;
}
.ql-editor ol li:not(.ql-direction-rtl),
.ql-editor ul li:not(.ql-direction-rtl) {
    padding-inline-start: 1.5rem;
}
.ql-editor ol li.ql-direction-rtl,
.ql-editor ul li.ql-direction-rtl {
    padding-inline-end: 1.5rem;
}
.ql-editor ol li {
    counter-reset: list-1 list-2 list-3 list-4 list-5 list-6 list-7 list-8 list-9;
    counter-increment: list-0;
}
.ql-editor ol li:before {
    content: counter(list-0, decimal) '. ';
}
.ql-editor ol li.ql-indent-1 {
    counter-increment: list-1;
}
.ql-editor ol li.ql-indent-1:before {
    content: counter(list-1, lower-alpha) '. ';
}
.ql-editor ol li.ql-indent-1 {
    counter-reset: list-2 list-3 list-4 list-5 list-6 list-7 list-8 list-9;
}
.ql-editor ol li.ql-indent-2 {
    counter-increment: list-2;
}
.ql-editor ol li.ql-indent-2:before {
    content: counter(list-2, lower-roman) '. ';
}
.ql-editor ol li.ql-indent-2 {
    counter-reset: list-3 list-4 list-5 list-6 list-7 list-8 list-9;
}
.ql-editor ol li.ql-indent-3 {
    counter-increment: list-3;
}
.ql-editor ol li.ql-indent-3:before {
    content: counter(list-3, decimal) '. ';
}
.ql-editor ol li.ql-indent-3 {
    counter-reset: list-4 list-5 list-6 list-7 list-8 list-9;
}
.ql-editor ol li.ql-indent-4 {
    counter-increment: list-4;
}
.ql-editor ol li.ql-indent-4:before {
    content: counter(list-4, lower-alpha) '. ';
}
.ql-editor ol li.ql-indent-4 {
    counter-reset: list-5 list-6 list-7 list-8 list-9;
}
.ql-editor ol li.ql-indent-5 {
    counter-increment: list-5;
}
.ql-editor ol li.ql-indent-5:before {
    content: counter(list-5, lower-roman) '. ';
}
.ql-editor ol li.ql-indent-5 {
    counter-reset: list-6 list-7 list-8 list-9;
}
.ql-editor ol li.ql-indent-6 {
    counter-increment: list-6;
}
.ql-editor ol li.ql-indent-6:before {
    content: counter(list-6, decimal) '. ';
}
.ql-editor ol li.ql-indent-6 {
    counter-reset: list-7 list-8 list-9;
}
.ql-editor ol li.ql-indent-7 {
    counter-increment: list-7;
}
.ql-editor ol li.ql-indent-7:before {
    content: counter(list-7, lower-alpha) '. ';
}
.ql-editor ol li.ql-indent-7 {
    counter-reset: list-8 list-9;
}
.ql-editor ol li.ql-indent-8 {
    counter-increment: list-8;
}
.ql-editor ol li.ql-indent-8:before {
    content: counter(list-8, lower-roman) '. ';
}
.ql-editor ol li.ql-indent-8 {
    counter-reset: list-9;
}
.ql-editor ol li.ql-indent-9 {
    counter-increment: list-9;
}
.ql-editor ol li.ql-indent-9:before {
    content: counter(list-9, decimal) '. ';
}
.ql-editor .ql-video {
    display: block;
    max-width: 100%;
}
.ql-editor .ql-video.ql-align-center {
    margin: 0 auto;
}
.ql-editor .ql-video.ql-align-right {
    margin: 0 0 0 auto;
}
.ql-editor .ql-bg-black {
    background: #000;
}
.ql-editor .ql-bg-red {
    background: #e60000;
}
.ql-editor .ql-bg-orange {
    background: #f90;
}
.ql-editor .ql-bg-yellow {
    background: #ff0;
}
.ql-editor .ql-bg-green {
    background: #008a00;
}
.ql-editor .ql-bg-blue {
    background: #06c;
}
.ql-editor .ql-bg-purple {
    background: #93f;
}
.ql-editor .ql-color-white {
    color: #fff;
}
.ql-editor .ql-color-red {
    color: #e60000;
}
.ql-editor .ql-color-orange {
    color: #f90;
}
.ql-editor .ql-color-yellow {
    color: #ff0;
}
.ql-editor .ql-color-green {
    color: #008a00;
}
.ql-editor .ql-color-blue {
    color: #06c;
}
.ql-editor .ql-color-purple {
    color: #93f;
}
.ql-editor .ql-font-serif {
    font-family: Georgia, Times New Roman, serif;
}
.ql-editor .ql-font-monospace {
    font-family: Monaco, Courier New, monospace;
}
.ql-editor .ql-size-small {
    font-size: 0.75rem;
}
.ql-editor .ql-size-large {
    font-size: 1.5rem;
}
.ql-editor .ql-size-huge {
    font-size: 2.5rem;
}
.ql-editor .ql-direction-rtl {
    direction: rtl;
    text-align: inherit;
}
.ql-editor .ql-align-center {
    text-align: center;
}
.ql-editor .ql-align-justify {
    text-align: justify;
}
.ql-editor .ql-align-right {
    text-align: end;
}
.ql-editor.ql-blank::before {
    color: rgba(0, 0, 0, 0.6);
    content: attr(data-placeholder);
    font-style: italic;
    inset-inline-start: 15px;
    pointer-events: none;
    position: absolute;
    inset-inline-end: 15px;
}
.ql-snow.ql-toolbar:after,
.ql-snow .ql-toolbar:after {
    clear: both;
    content: '';
    display: table;
}
.ql-snow.ql-toolbar button,
.ql-snow .ql-toolbar button {
    background: none;
    border: none;
    cursor: pointer;
    display: inline-block;
    float: left;
    height: 24px;
    padding-block: 3px;
    padding-inline: 5px;
    width: 28px;
}
.ql-snow.ql-toolbar button svg,
.ql-snow .ql-toolbar button svg {
    float: left;
    height: 100%;
}
.ql-snow.ql-toolbar button:active:hover,
.ql-snow .ql-toolbar button:active:hover {
    outline: none;
}
.ql-snow.ql-toolbar input.ql-image[type='file'],
.ql-snow .ql-toolbar input.ql-image[type='file'] {
    display: none;
}
.ql-snow.ql-toolbar button:hover,
.ql-snow .ql-toolbar button:hover,
.ql-snow.ql-toolbar button:focus,
.ql-snow .ql-toolbar button:focus,
.ql-snow.ql-toolbar button.ql-active,
.ql-snow .ql-toolbar button.ql-active,
.ql-snow.ql-toolbar .ql-picker-label:hover,
.ql-snow .ql-toolbar .ql-picker-label:hover,
.ql-snow.ql-toolbar .ql-picker-label.ql-active,
.ql-snow .ql-toolbar .ql-picker-label.ql-active,
.ql-snow.ql-toolbar .ql-picker-item:hover,
.ql-snow .ql-toolbar .ql-picker-item:hover,
.ql-snow.ql-toolbar .ql-picker-item.ql-selected,
.ql-snow .ql-toolbar .ql-picker-item.ql-selected {
    color: #06c;
}
.ql-snow.ql-toolbar button:hover .ql-fill,
.ql-snow .ql-toolbar button:hover .ql-fill,
.ql-snow.ql-toolbar button:focus .ql-fill,
.ql-snow .ql-toolbar button:focus .ql-fill,
.ql-snow.ql-toolbar button.ql-active .ql-fill,
.ql-snow .ql-toolbar button.ql-active .ql-fill,
.ql-snow.ql-toolbar .ql-picker-label:hover .ql-fill,
.ql-snow .ql-toolbar .ql-picker-label:hover .ql-fill,
.ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-fill,
.ql-snow .ql-toolbar .ql-picker-label.ql-active .ql-fill,
.ql-snow.ql-toolbar .ql-picker-item:hover .ql-fill,
.ql-snow .ql-toolbar .ql-picker-item:hover .ql-fill,
.ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-fill,
.ql-snow .ql-toolbar .ql-picker-item.ql-selected .ql-fill,
.ql-snow.ql-toolbar button:hover .ql-stroke.ql-fill,
.ql-snow .ql-toolbar button:hover .ql-stroke.ql-fill,
.ql-snow.ql-toolbar button:focus .ql-stroke.ql-fill,
.ql-snow .ql-toolbar button:focus .ql-stroke.ql-fill,
.ql-snow.ql-toolbar button.ql-active .ql-stroke.ql-fill,
.ql-snow .ql-toolbar button.ql-active .ql-stroke.ql-fill,
.ql-snow.ql-toolbar .ql-picker-label:hover .ql-stroke.ql-fill,
.ql-snow .ql-toolbar .ql-picker-label:hover .ql-stroke.ql-fill,
.ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-stroke.ql-fill,
.ql-snow .ql-toolbar .ql-picker-label.ql-active .ql-stroke.ql-fill,
.ql-snow.ql-toolbar .ql-picker-item:hover .ql-stroke.ql-fill,
.ql-snow .ql-toolbar .ql-picker-item:hover .ql-stroke.ql-fill,
.ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-stroke.ql-fill,
.ql-snow .ql-toolbar .ql-picker-item.ql-selected .ql-stroke.ql-fill {
    fill: #06c;
}
.ql-snow.ql-toolbar button:hover .ql-stroke,
.ql-snow .ql-toolbar button:hover .ql-stroke,
.ql-snow.ql-toolbar button:focus .ql-stroke,
.ql-snow .ql-toolbar button:focus .ql-stroke,
.ql-snow.ql-toolbar button.ql-active .ql-stroke,
.ql-snow .ql-toolbar button.ql-active .ql-stroke,
.ql-snow.ql-toolbar .ql-picker-label:hover .ql-stroke,
.ql-snow .ql-toolbar .ql-picker-label:hover .ql-stroke,
.ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-stroke,
.ql-snow .ql-toolbar .ql-picker-label.ql-active .ql-stroke,
.ql-snow.ql-toolbar .ql-picker-item:hover .ql-stroke,
.ql-snow .ql-toolbar .ql-picker-item:hover .ql-stroke,
.ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-stroke,
.ql-snow .ql-toolbar .ql-picker-item.ql-selected .ql-stroke,
.ql-snow.ql-toolbar button:hover .ql-stroke-miter,
.ql-snow .ql-toolbar button:hover .ql-stroke-miter,
.ql-snow.ql-toolbar button:focus .ql-stroke-miter,
.ql-snow .ql-toolbar button:focus .ql-stroke-miter,
.ql-snow.ql-toolbar button.ql-active .ql-stroke-miter,
.ql-snow.ql-toolbar button.ql-active .ql-stroke-miter,
.ql-snow.ql-toolbar .ql-picker-label:hover .ql-stroke-miter,
.ql-snow .ql-toolbar .ql-picker-label:hover .ql-stroke-miter,
.ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-stroke-miter,
.ql-snow .ql-toolbar .ql-picker-label.ql-active .ql-stroke-miter,
.ql-snow.ql-toolbar .ql-picker-item:hover .ql-stroke-miter,
.ql-snow .ql-toolbar .ql-picker-item:hover .ql-stroke-miter,
.ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-stroke-miter,
.ql-snow .ql-toolbar .ql-picker-item.ql-selected .ql-stroke-miter {
    stroke: #06c;
}
@media (pointer: coarse) {
    .ql-snow.ql-toolbar button:hover:not(.ql-active),
    .ql-snow .ql-toolbar button:hover:not(.ql-active) {
        color: #444;
    }
    .ql-snow.ql-toolbar button:hover:not(.ql-active) .ql-fill,
    .ql-snow .ql-toolbar button:hover:not(.ql-active) .ql-fill,
    .ql-snow.ql-toolbar button:hover:not(.ql-active) .ql-stroke.ql-fill,
    .ql-snow .ql-toolbar button:hover:not(.ql-active) .ql-stroke.ql-fill {
        fill: #444;
    }
    .ql-snow.ql-toolbar button:hover:not(.ql-active) .ql-stroke,
    .ql-snow .ql-toolbar button:hover:not(.ql-active) .ql-stroke,
    .ql-snow.ql-toolbar button:hover:not(.ql-active) .ql-stroke-miter,
    .ql-snow .ql-toolbar button:hover:not(.ql-active) .ql-stroke-miter {
        stroke: #444;
    }
}
.ql-snow {
    box-sizing: border-box;
}
.ql-snow * {
    box-sizing: border-box;
}
.ql-snow .ql-hidden {
    display: none;
}
.ql-snow .ql-out-bottom,
.ql-snow .ql-out-top {
    visibility: hidden;
}
.ql-snow .ql-tooltip {
    position: absolute;
    transform: translateY(10px);
}
.ql-snow .ql-tooltip a {
    cursor: pointer;
    text-decoration: none;
}
.ql-snow .ql-tooltip.ql-flip {
    transform: translateY(-10px);
}
.ql-snow .ql-formats {
    display: inline-block;
    vertical-align: middle;
}
.ql-snow .ql-formats:after {
    clear: both;
    content: '';
    display: table;
}
.ql-snow .ql-stroke {
    fill: none;
    stroke: #444;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-width: 2;
}
.ql-snow .ql-stroke-miter {
    fill: none;
    stroke: #444;
    stroke-miterlimit: 10;
    stroke-width: 2;
}
.ql-snow .ql-fill,
.ql-snow .ql-stroke.ql-fill {
    fill: #444;
}
.ql-snow .ql-empty {
    fill: none;
}
.ql-snow .ql-even {
    fill-rule: evenodd;
}
.ql-snow .ql-thin,
.ql-snow .ql-stroke.ql-thin {
    stroke-width: 1;
}
.ql-snow .ql-transparent {
    opacity: 0.4;
}
.ql-snow .ql-direction svg:last-child {
    display: none;
}
.ql-snow .ql-direction.ql-active svg:last-child {
    display: inline;
}
.ql-snow .ql-direction.ql-active svg:first-child {
    display: none;
}
.ql-snow .ql-editor h1 {
    font-size: 2rem;
}
.ql-snow .ql-editor h2 {
    font-size: 1.5rem;
}
.ql-snow .ql-editor h3 {
    font-size: 1.17rem;
}
.ql-snow .ql-editor h4 {
    font-size: 1rem;
}
.ql-snow .ql-editor h5 {
    font-size: 0.83rem;
}
.ql-snow .ql-editor h6 {
    font-size: 0.67rem;
}
.ql-snow .ql-editor a {
    text-decoration: underline;
}
.ql-snow .ql-editor blockquote {
    border-inline-start: 4px solid #ccc;
    margin-block-end: 5px;
    margin-block-start: 5px;
    padding-inline-start: 16px;
}
.ql-snow .ql-editor code,
.ql-snow .ql-editor pre {
    background: #f0f0f0;
    border-radius: 3px;
}
.ql-snow .ql-editor pre {
    white-space: pre-wrap;
    margin-block-end: 5px;
    margin-block-start: 5px;
    padding: 5px 10px;
}
.ql-snow .ql-editor code {
    font-size: 85%;
    padding: 2px 4px;
}
.ql-snow .ql-editor pre.ql-syntax {
    background: #23241f;
    color: #f8f8f2;
    overflow: visible;
}
.ql-snow .ql-editor img {
    max-width: 100%;
}
.ql-snow .ql-picker {
    color: #444;
    display: inline-block;
    float: left;
    inset-inline-start: 0;
    font-size: 14px;
    font-weight: 500;
    height: 24px;
    position: relative;
    vertical-align: middle;
}
.ql-snow .ql-picker-label {
    cursor: pointer;
    display: inline-block;
    height: 100%;
    padding-inline-start: 8px;
    padding-inline-end: 2px;
    position: relative;
    width: 100%;
}
.ql-snow .ql-picker-label::before {
    display: inline-block;
    line-height: 22px;
}
.ql-snow .ql-picker-options {
    background: #fff;
    display: none;
    min-width: 100%;
    padding: 4px 8px;
    position: absolute;
    white-space: nowrap;
}
.ql-snow .ql-picker-options .ql-picker-item {
    cursor: pointer;
    display: block;
    padding-block-end: 5px;
    padding-block-start: 5px;
}
.ql-snow .ql-picker.ql-expanded .ql-picker-label {
    color: #ccc;
    z-index: 2;
}
.ql-snow .ql-picker.ql-expanded .ql-picker-label .ql-fill {
    fill: #ccc;
}
.ql-snow .ql-picker.ql-expanded .ql-picker-label .ql-stroke {
    stroke: #ccc;
}
.ql-snow .ql-picker.ql-expanded .ql-picker-options {
    display: block;
    margin-block-start: -1px;
    top: 100%;
    z-index: 1;
}
.ql-snow .ql-color-picker,
.ql-snow .ql-icon-picker {
    width: 28px;
}
.ql-snow .ql-color-picker .ql-picker-label,
.ql-snow .ql-icon-picker .ql-picker-label {
    padding: 2px 4px;
}
.ql-snow .ql-color-picker .ql-picker-label svg,
.ql-snow .ql-icon-picker .ql-picker-label svg {
    inset-inline-end: 4px;
}
.ql-snow .ql-icon-picker .ql-picker-options {
    padding: 4px 0;
}
.ql-snow .ql-icon-picker .ql-picker-item {
    height: 24px;
    width: 24px;
    padding: 2px 4px;
}
.ql-snow .ql-color-picker .ql-picker-options {
    padding: 3px 5px;
    width: 152px;
}
.ql-snow .ql-color-picker .ql-picker-item {
    border: 1px solid transparent;
    float: left;
    height: 16px;
    margin: 2px;
    padding: 0;
    width: 16px;
}
.ql-snow .ql-picker:not(.ql-color-picker):not(.ql-icon-picker) svg {
    position: absolute;
    margin-block-start: -9px;
    inset-inline-end: 0;
    top: 50%;
    width: 18px;
}
.ql-snow .ql-picker.ql-header .ql-picker-label[data-label]:not([data-label=''])::before,
.ql-snow .ql-picker.ql-font .ql-picker-label[data-label]:not([data-label=''])::before,
.ql-snow .ql-picker.ql-size .ql-picker-label[data-label]:not([data-label=''])::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-label]:not([data-label=''])::before,
.ql-snow .ql-picker.ql-font .ql-picker-item[data-label]:not([data-label=''])::before,
.ql-snow .ql-picker.ql-size .ql-picker-item[data-label]:not([data-label=''])::before {
    content: attr(data-label);
}
.ql-snow .ql-picker.ql-header {
    width: 98px;
}
.ql-snow .ql-picker.ql-header .ql-picker-label::before,
.ql-snow .ql-picker.ql-header .ql-picker-item::before {
    content: 'Normal';
}
.ql-snow .ql-picker.ql-header .ql-picker-label[data-value='1']::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value='1']::before {
    content: 'Heading 1';
}
.ql-snow .ql-picker.ql-header .ql-picker-label[data-value='2']::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value='2']::before {
    content: 'Heading 2';
}
.ql-snow .ql-picker.ql-header .ql-picker-label[data-value='3']::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value='3']::before {
    content: 'Heading 3';
}
.ql-snow .ql-picker.ql-header .ql-picker-label[data-value='4']::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value='4']::before {
    content: 'Heading 4';
}
.ql-snow .ql-picker.ql-header .ql-picker-label[data-value='5']::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value='5']::before {
    content: 'Heading 5';
}
.ql-snow .ql-picker.ql-header .ql-picker-label[data-value='6']::before,
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value='6']::before {
    content: 'Heading 6';
}
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value='1']::before {
    font-size: 2rem;
}
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value='2']::before {
    font-size: 1.5rem;
}
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value='3']::before {
    font-size: 1.17rem;
}
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value='4']::before {
    font-size: 1rem;
}
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value='5']::before {
    font-size: 0.83rem;
}
.ql-snow .ql-picker.ql-header .ql-picker-item[data-value='6']::before {
    font-size: 0.67rem;
}
.ql-snow .ql-picker.ql-font {
    width: 108px;
}
.ql-snow .ql-picker.ql-font .ql-picker-label::before,
.ql-snow .ql-picker.ql-font .ql-picker-item::before {
    content: 'Sans Serif';
}
.ql-snow .ql-picker.ql-font .ql-picker-label[data-value='serif']::before,
.ql-snow .ql-picker.ql-font .ql-picker-item[data-value='serif']::before {
    content: 'Serif';
}
.ql-snow .ql-picker.ql-font .ql-picker-label[data-value='monospace']::before,
.ql-snow .ql-picker.ql-font .ql-picker-item[data-value='monospace']::before {
    content: 'Monospace';
}
.ql-snow .ql-picker.ql-font .ql-picker-item[data-value='serif']::before {
    font-family: Georgia, Times New Roman, serif;
}
.ql-snow .ql-picker.ql-font .ql-picker-item[data-value='monospace']::before {
    font-family: Monaco, Courier New, monospace;
}
.ql-snow .ql-picker.ql-size {
    width: 98px;
}
.ql-snow .ql-picker.ql-size .ql-picker-label::before,
.ql-snow .ql-picker.ql-size .ql-picker-item::before {
    content: 'Normal';
}
.ql-snow .ql-picker.ql-size .ql-picker-label[data-value='small']::before,
.ql-snow .ql-picker.ql-size .ql-picker-item[data-value='small']::before {
    content: 'Small';
}
.ql-snow .ql-picker.ql-size .ql-picker-label[data-value='large']::before,
.ql-snow .ql-picker.ql-size .ql-picker-item[data-value='large']::before {
    content: 'Large';
}
.ql-snow .ql-picker.ql-size .ql-picker-label[data-value='huge']::before,
.ql-snow .ql-picker.ql-size .ql-picker-item[data-value='huge']::before {
    content: 'Huge';
}
.ql-snow .ql-picker.ql-size .ql-picker-item[data-value='small']::before {
    font-size: 10px;
}
.ql-snow .ql-picker.ql-size .ql-picker-item[data-value='large']::before {
    font-size: 18px;
}
.ql-snow .ql-picker.ql-size .ql-picker-item[data-value='huge']::before {
    font-size: 32px;
}
.ql-snow .ql-color-picker.ql-background .ql-picker-item {
    background: #fff;
}
.ql-snow .ql-color-picker.ql-color .ql-picker-item {
    background: #000;
}
.ql-toolbar.ql-snow {
    border: 1px solid #ccc;
    box-sizing: border-box;
    font-family: 'Helvetica Neue', 'Helvetica', 'Arial', sans-serif;
    padding: 8px;
}
.ql-toolbar.ql-snow .ql-formats {
    margin-inline-end: 15px;
}
.ql-toolbar.ql-snow .ql-picker-label {
    border: 1px solid transparent;
}
.ql-toolbar.ql-snow .ql-picker-options {
    border: 1px solid transparent;
    box-shadow: rgba(0, 0, 0, 0.2) 0 2px 8px;
}
.ql-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-label {
    border-color: #ccc;
}
.ql-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-options {
    border-color: #ccc;
}
.ql-toolbar.ql-snow .ql-color-picker .ql-picker-item.ql-selected,
.ql-toolbar.ql-snow .ql-color-picker .ql-picker-item:hover {
    border-color: #000;
}
.ql-toolbar.ql-snow + .ql-container.ql-snow {
    border-block-start: 0;
}
.ql-snow .ql-tooltip {
    background: #fff;
    border: 1px solid #ccc;
    box-shadow: 0 0 5px #ddd;
    color: #444;
    padding: 5px 12px;
    white-space: nowrap;
}
.ql-snow .ql-tooltip::before {
    content: 'Visit URL:';
    line-height: 26px;
    margin-inline-end: 8px;
}
.ql-snow .ql-tooltip input[type='text'] {
    display: none;
    border: 1px solid #ccc;
    font-size: 13px;
    height: 26px;
    margin: 0;
    padding: 3px 5px;
    width: 170px;
}
.ql-snow .ql-tooltip a.ql-preview {
    display: inline-block;
    max-width: 200px;
    overflow-x: hidden;
    text-overflow: ellipsis;
    vertical-align: top;
}
.ql-snow .ql-tooltip a.ql-action::after {
    border-inline-end: 1px solid #ccc;
    content: 'Edit';
    margin-inline-start: 16px;
    padding-inline-end: 8px;
}
.ql-snow .ql-tooltip a.ql-remove::before {
    content: 'Remove';
    margin-inline-start: 8px;
}
.ql-snow .ql-tooltip a {
    line-height: 26px;
}
.ql-snow .ql-tooltip.ql-editing a.ql-preview,
.ql-snow .ql-tooltip.ql-editing a.ql-remove {
    display: none;
}
.ql-snow .ql-tooltip.ql-editing input[type='text'] {
    display: inline-block;
}
.ql-snow .ql-tooltip.ql-editing a.ql-action::after {
    border-inline-end: 0;
    content: 'Save';
    padding-inline-end: 0;
}
.ql-snow .ql-tooltip[data-mode='link']::before {
    content: 'Enter link:';
}
.ql-snow .ql-tooltip[data-mode='formula']::before {
    content: 'Enter formula:';
}
.ql-snow .ql-tooltip[data-mode='video']::before {
    content: 'Enter video:';
}
.ql-snow a {
    color: #06c;
}
.ql-container.ql-snow {
    border: 1px solid #ccc;
}

.p-editor .p-editor-toolbar {
    background: ${dt('editor.toolbar.background')};
    border-start-end-radius: ${dt('editor.toolbar.border.radius')};
    border-start-start-radius: ${dt('editor.toolbar.border.radius')};
}

.p-editor .p-editor-toolbar.ql-snow {
    border: 1px solid ${dt('editor.toolbar.border.color')};
}

.p-editor .p-editor-toolbar.ql-snow .ql-stroke {
    stroke: ${dt('editor.toolbar.item.color')};
}

.p-editor .p-editor-toolbar.ql-snow .ql-fill {
    fill: ${dt('editor.toolbar.item.color')};
}

.p-editor .p-editor-toolbar.ql-snow .ql-picker .ql-picker-label {
    border: 0 none;
    color: ${dt('editor.toolbar.item.color')};
}

.p-editor .p-editor-toolbar.ql-snow .ql-picker .ql-picker-label:hover {
    color: ${dt('editor.toolbar.item.hover.color')};
}

.p-editor .p-editor-toolbar.ql-snow .ql-picker .ql-picker-label:hover .ql-stroke {
    stroke: ${dt('editor.toolbar.item.hover.color')};
}

.p-editor .p-editor-toolbar.ql-snow .ql-picker .ql-picker-label:hover .ql-fill {
    fill: ${dt('editor.toolbar.item.hover.color')};
}

.p-editor .p-editor-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-label {
    color: ${dt('editor.toolbar.item.active.color')};
}

.p-editor .p-editor-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-label .ql-stroke {
    stroke: ${dt('editor.toolbar.item.active.color')};
}

.p-editor .p-editor-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-label .ql-fill {
    fill: ${dt('editor.toolbar.item.active.color')};
}

.p-editor .p-editor-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-options {
    background: ${dt('editor.overlay.background')};
    border: 1px solid ${dt('editor.overlay.border.color')};
    box-shadow: ${dt('editor.overlay.shadow')};
    border-radius: ${dt('editor.overlay.border.radius')};
    padding: ${dt('editor.overlay.padding')};
}

.p-editor .p-editor-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-options .ql-picker-item {
    color: ${dt('editor.overlay.option.color')};
    border-radius: ${dt('editor.overlay.option.border.radius')};
}

.p-editor .p-editor-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-options .ql-picker-item:hover {
    background: ${dt('editor.overlay.option.focus.background')};
    color: ${dt('editor.overlay.option.focus.color')};
}

.p-editor .p-editor-toolbar.ql-snow .ql-picker.ql-expanded:not(.ql-icon-picker) .ql-picker-item {
    padding: ${dt('editor.overlay.option.padding')};
}

.p-editor .p-editor-content {
    border-end-end-radius: ${dt('editor.content.border.radius')};
    border-end-start-radius: ${dt('editor.content.border.radius')};
}

.p-editor .p-editor-content.ql-snow {
    border: 1px solid ${dt('editor.content.border.color')};
}

.p-editor .p-editor-content .ql-editor {
    background: ${dt('editor.content.background')};
    color: ${dt('editor.content.color')};
    border-end-end-radius: ${dt('editor.content.border.radius')};
    border-end-start-radius: ${dt('editor.content.border.radius')};
}

.p-editor .ql-snow.ql-toolbar button:hover,
.p-editor .ql-snow.ql-toolbar button:focus {
    color: ${dt('editor.toolbar.item.hover.color')};
}

.p-editor .ql-snow.ql-toolbar button:hover .ql-stroke,
.p-editor .ql-snow.ql-toolbar button:focus .ql-stroke {
    stroke: ${dt('editor.toolbar.item.hover.color')};
}

.p-editor .ql-snow.ql-toolbar button:hover .ql-fill,
.p-editor .ql-snow.ql-toolbar button:focus .ql-fill {
    fill: ${dt('editor.toolbar.item.hover.color')};
}

.p-editor .ql-snow.ql-toolbar button.ql-active,
.p-editor .ql-snow.ql-toolbar .ql-picker-label.ql-active,
.p-editor .ql-snow.ql-toolbar .ql-picker-item.ql-selected {
    color: ${dt('editor.toolbar.item.active.color')};
}

.p-editor .ql-snow.ql-toolbar button.ql-active .ql-stroke,
.p-editor .ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-stroke,
.p-editor .ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-stroke {
    stroke: ${dt('editor.toolbar.item.active.color')};
}

.p-editor .ql-snow.ql-toolbar button.ql-active .ql-fill,
.p-editor .ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-fill,
.p-editor .ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-fill {
    fill: ${dt('editor.toolbar.item.active.color')};
}

.p-editor .ql-snow.ql-toolbar button.ql-active .ql-picker-label,
.p-editor .ql-snow.ql-toolbar .ql-picker-label.ql-active .ql-picker-label,
.p-editor .ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-picker-label {
    color: ${dt('editor.toolbar.item.active.color')};
}
`;
const classes = {
  root: 'p-editor',
  toolbar: 'p-editor-toolbar',
  content: 'p-editor-content'
};
class EditorStyle extends primeng_base__WEBPACK_IMPORTED_MODULE_7__.BaseStyle {
  name = 'editor';
  theme = theme;
  classes = classes;
  static ɵfac = /* @__PURE__ */(() => {
    let ɵEditorStyle_BaseFactory;
    return function EditorStyle_Factory(__ngFactoryType__) {
      return (ɵEditorStyle_BaseFactory || (ɵEditorStyle_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetInheritedFactory"](EditorStyle)))(__ngFactoryType__ || EditorStyle);
    };
  })();
  static ɵprov = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
    token: EditorStyle,
    factory: EditorStyle.ɵfac
  });
}
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵsetClassMetadata"](EditorStyle, [{
    type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Injectable
  }], null, null);
})();
/**
 *
 * Editor groups a collection of contents in tabs.
 *
 * [Live Demo](https://www.primeng.org/editor/)
 *
 * @module editorstyle
 *
 */
var EditorClasses;
(function (EditorClasses) {
  /**
   * Class name of the root element
   */
  EditorClasses["root"] = "p-editor";
  /**
   * Class name of the toolbar element
   */
  EditorClasses["toolbar"] = "p-editor-toolbar";
  /**
   * Class name of the content element
   */
  EditorClasses["content"] = "p-editor-content";
})(EditorClasses || (EditorClasses = {}));
const EDITOR_VALUE_ACCESSOR = {
  provide: _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NG_VALUE_ACCESSOR,
  useExisting: (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.forwardRef)(() => Editor),
  multi: true
};
/**
 * Editor groups a collection of contents in tabs.
 * @group Components
 */
class Editor extends primeng_basecomponent__WEBPACK_IMPORTED_MODULE_6__.BaseComponent {
  /**
   * Inline style of the container.
   * @group Props
   */
  style;
  /**
   * Style class of the container.
   * @group Props
   */
  styleClass;
  /**
   * Placeholder text to show when editor is empty.
   * @group Props
   */
  placeholder;
  /**
   * Whitelist of formats to display, see here for available options.
   * @group Props
   */
  formats;
  /**
   * Modules configuration of Editor, see here for available options.
   * @group Props
   */
  modules;
  /**
   * DOM Element or a CSS selector for a DOM Element, within which the editor’s p elements (i.e. tooltips, etc.) should be confined. Currently, it only considers left and right boundaries.
   * @group Props
   */
  bounds;
  /**
   * DOM Element or a CSS selector for a DOM Element, specifying which container has the scrollbars (i.e. overflow-y: auto), if is has been changed from the default ql-editor with custom CSS. Necessary to fix scroll jumping bugs when Quill is set to auto grow its height, and another ancestor container is responsible from the scrolling..
   * @group Props
   */
  scrollingContainer;
  /**
   * Shortcut for debug. Note debug is a static method and will affect other instances of Quill editors on the page. Only warning and error messages are enabled by default.
   * @group Props
   */
  debug;
  /**
   * Whether to instantiate the editor to read-only mode.
   * @group Props
   */
  get readonly() {
    return this._readonly;
  }
  set readonly(val) {
    this._readonly = val;
    if (this.quill) {
      if (this._readonly) this.quill.disable();else this.quill.enable();
    }
  }
  /**
   * Callback to invoke when the quill modules are loaded.
   * @param {EditorInitEvent} event - custom event.
   * @group Emits
   */
  onInit = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
  /**
   * Callback to invoke when text of editor changes.
   * @param {EditorTextChangeEvent} event - custom event.
   * @group Emits
   */
  onTextChange = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
  /**
   * Callback to invoke when selection of the text changes.
   * @param {EditorSelectionChangeEvent} event - custom event.
   * @group Emits
   */
  onSelectionChange = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
  toolbar;
  value;
  delayedCommand = null;
  _readonly = false;
  onModelChange = () => {};
  onModelTouched = () => {};
  quill;
  dynamicQuill;
  /**
   * Custom item template.
   * @group Templates
   */
  headerTemplate;
  templates;
  _headerTemplate;
  get isAttachedQuillEditorToDOM() {
    return this.quillElements?.editorElement?.isConnected;
  }
  quillElements;
  _componentStyle = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(EditorStyle);
  constructor() {
    super();
    /**
     * Read or write the DOM once, when initializing non-Angular (Quill) library.
     */
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.afterNextRender)(() => {
      this.initQuillElements();
      this.initQuillEditor();
    });
  }
  ngAfterContentInit() {
    this.templates.forEach(item => {
      switch (item.getType()) {
        case 'header':
          this.headerTemplate = item.template;
          break;
      }
    });
  }
  writeValue(value) {
    this.value = value;
    if (this.quill) {
      if (value) {
        const command = () => {
          this.quill.setContents(this.quill.clipboard.convert(this.dynamicQuill.version.startsWith('2') ? {
            html: this.value
          } : this.value));
        };
        if (this.isAttachedQuillEditorToDOM) {
          command();
        } else {
          this.delayedCommand = command;
        }
      } else {
        const command = () => {
          this.quill.setText('');
        };
        if (this.isAttachedQuillEditorToDOM) {
          command();
        } else {
          this.delayedCommand = command;
        }
      }
    }
  }
  registerOnChange(fn) {
    this.onModelChange = fn;
  }
  registerOnTouched(fn) {
    this.onModelTouched = fn;
  }
  getQuill() {
    return this.quill;
  }
  initQuillEditor() {
    if ((0,_angular_common__WEBPACK_IMPORTED_MODULE_1__.isPlatformServer)(this.platformId)) {
      return;
    }
    /**
     * Importing Quill at top level, throws `document is undefined` error during when
     * building for SSR, so this dynamically loads quill when it's in browser module.
     */
    if (!this.dynamicQuill) {
      __webpack_require__.e(/*! import() */ "node_modules_quill_quill_js").then(__webpack_require__.bind(__webpack_require__, /*! quill */ 13633)).then(quillModule => {
        this.dynamicQuill = quillModule.default;
        this.createQuillEditor();
      }).catch(e => console.error(e.message));
    } else {
      this.createQuillEditor();
    }
  }
  createQuillEditor() {
    this.initQuillElements();
    const {
      toolbarElement,
      editorElement
    } = this.quillElements;
    let defaultModule = {
      toolbar: toolbarElement
    };
    let modules = this.modules ? {
      ...defaultModule,
      ...this.modules
    } : defaultModule;
    this.quill = new this.dynamicQuill(editorElement, {
      modules: modules,
      placeholder: this.placeholder,
      readOnly: this.readonly,
      theme: 'snow',
      formats: this.formats,
      bounds: this.bounds,
      debug: this.debug,
      scrollingContainer: this.scrollingContainer
    });
    const isQuill2 = this.dynamicQuill.version.startsWith('2');
    if (this.value) {
      this.quill.setContents(this.quill.clipboard.convert(isQuill2 ? {
        html: this.value
      } : this.value));
    }
    this.quill.on('text-change', (delta, oldContents, source) => {
      if (source === 'user') {
        let html = isQuill2 ? this.quill.getSemanticHTML() : (0,_primeuix_utils__WEBPACK_IMPORTED_MODULE_4__.findSingle)(editorElement, '.ql-editor').innerHTML;
        let text = this.quill.getText().trim();
        if (html === '<p><br></p>') {
          html = null;
        }
        this.onTextChange.emit({
          htmlValue: html,
          textValue: text,
          delta: delta,
          source: source
        });
        this.onModelChange(html);
        this.onModelTouched();
      }
    });
    this.quill.on('selection-change', (range, oldRange, source) => {
      this.onSelectionChange.emit({
        range: range,
        oldRange: oldRange,
        source: source
      });
    });
    this.onInit.emit({
      editor: this.quill
    });
  }
  initQuillElements() {
    if (!this.quillElements) {
      this.quillElements = {
        editorElement: (0,_primeuix_utils__WEBPACK_IMPORTED_MODULE_4__.findSingle)(this.el.nativeElement, 'div.p-editor-content'),
        toolbarElement: (0,_primeuix_utils__WEBPACK_IMPORTED_MODULE_4__.findSingle)(this.el.nativeElement, 'div.p-editor-toolbar')
      };
    }
  }
  static ɵfac = function Editor_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || Editor)();
  };
  static ɵcmp = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
    type: Editor,
    selectors: [["p-editor"]],
    contentQueries: function Editor_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵcontentQuery"](dirIndex, primeng_api__WEBPACK_IMPORTED_MODULE_5__.Header, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵcontentQuery"](dirIndex, _c0, 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵcontentQuery"](dirIndex, primeng_api__WEBPACK_IMPORTED_MODULE_5__.PrimeTemplate, 4);
      }
      if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵloadQuery"]()) && (ctx.toolbar = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵloadQuery"]()) && (ctx.headerTemplate = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵloadQuery"]()) && (ctx.templates = _t);
      }
    },
    hostAttrs: [1, "p-editor"],
    inputs: {
      style: "style",
      styleClass: "styleClass",
      placeholder: "placeholder",
      formats: "formats",
      modules: "modules",
      bounds: "bounds",
      scrollingContainer: "scrollingContainer",
      debug: "debug",
      readonly: "readonly"
    },
    outputs: {
      onInit: "onInit",
      onTextChange: "onTextChange",
      onSelectionChange: "onSelectionChange"
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵProvidersFeature"]([EDITOR_VALUE_ACCESSOR, EditorStyle]), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵInheritDefinitionFeature"]],
    ngContentSelectors: _c2,
    decls: 4,
    vars: 6,
    consts: [[3, "ngClass"], ["class", "p-editor-toolbar", 4, "ngIf"], [1, "p-editor-content", 3, "ngStyle"], [1, "p-editor-toolbar"], [4, "ngTemplateOutlet"], [1, "ql-formats"], [1, "ql-header"], ["value", "1"], ["value", "2"], ["selected", ""], [1, "ql-font"], ["value", "serif"], ["value", "monospace"], ["aria-label", "Bold", "type", "button", 1, "ql-bold"], ["aria-label", "Italic", "type", "button", 1, "ql-italic"], ["aria-label", "Underline", "type", "button", 1, "ql-underline"], [1, "ql-color"], [1, "ql-background"], ["value", "ordered", "aria-label", "Ordered List", "type", "button", 1, "ql-list"], ["value", "bullet", "aria-label", "Unordered List", "type", "button", 1, "ql-list"], [1, "ql-align"], ["value", "center"], ["value", "right"], ["value", "justify"], ["aria-label", "Insert Link", "type", "button", 1, "ql-link"], ["aria-label", "Insert Image", "type", "button", 1, "ql-image"], ["aria-label", "Insert Code Block", "type", "button", 1, "ql-code-block"], ["aria-label", "Remove Styles", "type", "button", 1, "ql-clean"]],
    template: function Editor_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵprojectionDef"](_c1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](1, Editor_div_1_Template, 3, 1, "div", 1)(2, Editor_div_2_Template, 40, 0, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](3, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassMap"](ctx.styleClass);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngClass", "p-editor-container");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.toolbar || ctx.headerTemplate || ctx._headerTemplate);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx.toolbar && !ctx.headerTemplate && !ctx._headerTemplate);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngStyle", ctx.style);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgClass, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgTemplateOutlet, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgStyle, primeng_api__WEBPACK_IMPORTED_MODULE_5__.SharedModule],
    encapsulation: 2,
    changeDetection: 0
  });
}
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵsetClassMetadata"](Editor, [{
    type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Component,
    args: [{
      selector: 'p-editor',
      standalone: true,
      imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, primeng_api__WEBPACK_IMPORTED_MODULE_5__.SharedModule],
      template: `
        <div [ngClass]="'p-editor-container'" [class]="styleClass">
            <div class="p-editor-toolbar" *ngIf="toolbar || headerTemplate || _headerTemplate">
                <ng-content select="p-header"></ng-content>
                <ng-container *ngTemplateOutlet="headerTemplate || _headerTemplate"></ng-container>
            </div>
            <div class="p-editor-toolbar" *ngIf="!toolbar && !headerTemplate && !_headerTemplate">
                <span class="ql-formats">
                    <select class="ql-header">
                        <option value="1">Heading</option>
                        <option value="2">Subheading</option>
                        <option selected>Normal</option>
                    </select>
                    <select class="ql-font">
                        <option selected>Sans Serif</option>
                        <option value="serif">Serif</option>
                        <option value="monospace">Monospace</option>
                    </select>
                </span>
                <span class="ql-formats">
                    <button class="ql-bold" aria-label="Bold" type="button"></button>
                    <button class="ql-italic" aria-label="Italic" type="button"></button>
                    <button class="ql-underline" aria-label="Underline" type="button"></button>
                </span>
                <span class="ql-formats">
                    <select class="ql-color"></select>
                    <select class="ql-background"></select>
                </span>
                <span class="ql-formats">
                    <button class="ql-list" value="ordered" aria-label="Ordered List" type="button"></button>
                    <button class="ql-list" value="bullet" aria-label="Unordered List" type="button"></button>
                    <select class="ql-align">
                        <option selected></option>
                        <option value="center">center</option>
                        <option value="right">right</option>
                        <option value="justify">justify</option>
                    </select>
                </span>
                <span class="ql-formats">
                    <button class="ql-link" aria-label="Insert Link" type="button"></button>
                    <button class="ql-image" aria-label="Insert Image" type="button"></button>
                    <button class="ql-code-block" aria-label="Insert Code Block" type="button"></button>
                </span>
                <span class="ql-formats">
                    <button class="ql-clean" aria-label="Remove Styles" type="button"></button>
                </span>
            </div>
            <div class="p-editor-content" [ngStyle]="style"></div>
        </div>
    `,
      providers: [EDITOR_VALUE_ACCESSOR, EditorStyle],
      changeDetection: _angular_core__WEBPACK_IMPORTED_MODULE_2__.ChangeDetectionStrategy.OnPush,
      encapsulation: _angular_core__WEBPACK_IMPORTED_MODULE_2__.ViewEncapsulation.None,
      host: {
        class: 'p-editor'
      }
    }]
  }], () => [], {
    style: [{
      type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
    }],
    styleClass: [{
      type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
    }],
    placeholder: [{
      type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
    }],
    formats: [{
      type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
    }],
    modules: [{
      type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
    }],
    bounds: [{
      type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
    }],
    scrollingContainer: [{
      type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
    }],
    debug: [{
      type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
    }],
    readonly: [{
      type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
    }],
    onInit: [{
      type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
    }],
    onTextChange: [{
      type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
    }],
    onSelectionChange: [{
      type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
    }],
    toolbar: [{
      type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.ContentChild,
      args: [primeng_api__WEBPACK_IMPORTED_MODULE_5__.Header]
    }],
    headerTemplate: [{
      type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.ContentChild,
      args: ['header', {
        descendants: false
      }]
    }],
    templates: [{
      type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.ContentChildren,
      args: [primeng_api__WEBPACK_IMPORTED_MODULE_5__.PrimeTemplate]
    }]
  });
})();
class EditorModule {
  static ɵfac = function EditorModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || EditorModule)();
  };
  static ɵmod = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineNgModule"]({
    type: EditorModule
  });
  static ɵinj = /* @__PURE__ */_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({
    imports: [Editor, primeng_api__WEBPACK_IMPORTED_MODULE_5__.SharedModule, primeng_api__WEBPACK_IMPORTED_MODULE_5__.SharedModule]
  });
}
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵsetClassMetadata"](EditorModule, [{
    type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule,
    args: [{
      imports: [Editor, primeng_api__WEBPACK_IMPORTED_MODULE_5__.SharedModule],
      exports: [Editor, primeng_api__WEBPACK_IMPORTED_MODULE_5__.SharedModule]
    }]
  }], null, null);
})();

/**
 * Generated bundle index. Do not edit.
 */


//# sourceMappingURL=primeng-editor.mjs.map

/***/ }

}]);