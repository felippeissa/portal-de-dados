"use strict";
(self["webpackChunkultima_cli"] = self["webpackChunkultima_cli"] || []).push([["src_app_pages_produtos_produtos_module_ts"],{

/***/ 28061
/*!***************************************************************************!*\
  !*** ./src/app/modules/core/services/produto/produto-rascunho.service.ts ***!
  \***************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ProdutoRascunhoService: () => (/* binding */ ProdutoRascunhoService),
/* harmony export */   extrairIdProdutoRascunho: () => (/* binding */ extrairIdProdutoRascunho)
/* harmony export */ });
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common/http */ 58989);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 18810);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 99437);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../environments/environment */ 45312);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 17705);





function extrairIdProdutoRascunho(resposta) {
  const dados = resposta ?? {};
  const candidato = typeof resposta === 'number' ? resposta : dados.idProdutoRascunho ?? dados.id;
  const id = Number(candidato);
  return Number.isInteger(id) && id > 0 ? id : null;
}
class ProdutoRascunhoService {
  constructor(http) {
    this.http = http;
  }
  listar(page = 0, size = 10) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_0__.HttpParams().set('page', String(page)).set('size', String(size));
    return this.http.get(_environments_environment__WEBPACK_IMPORTED_MODULE_3__.environment.apiProdutoRascunho, {
      params
    }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.catchError)(err => {
      console.error('[ProdutoRascunhoService.listar] erro:', err);
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.throwError)(() => err);
    }));
  }
  detalhar(id) {
    return this.http.get(`${_environments_environment__WEBPACK_IMPORTED_MODULE_3__.environment.apiProdutoRascunho}/detalhar/${id}`).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.catchError)(err => {
      console.error('[ProdutoRascunhoService.detalhar] erro:', err);
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.throwError)(() => err);
    }));
  }
  clonar(idProdutoPublicado) {
    return this.http.post(`${_environments_environment__WEBPACK_IMPORTED_MODULE_3__.environment.apiProdutoRascunho}/clonar`, {
      idProdutoPublicado
    }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.catchError)(err => {
      console.error('[ProdutoRascunhoService.clonar] erro:', err);
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.throwError)(() => err);
    }));
  }
  excluir(id) {
    return this.http.delete(`${_environments_environment__WEBPACK_IMPORTED_MODULE_3__.environment.apiProdutoRascunho}/${id}`).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.catchError)(err => {
      console.error('[ProdutoRascunhoService.excluir] erro:', err);
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.throwError)(() => err);
    }));
  }
  salvar(payload) {
    return this.http.post(_environments_environment__WEBPACK_IMPORTED_MODULE_3__.environment.apiProdutoRascunho, payload);
  }
  static {
    this.ɵfac = function ProdutoRascunhoService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ProdutoRascunhoService)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_0__.HttpClient));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineInjectable"]({
      token: ProdutoRascunhoService,
      factory: ProdutoRascunhoService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ },

/***/ 6975
/*!****************************************************************************************!*\
  !*** ./src/app/pages/produtos/components/buscar-produtos/buscar-produtos.component.ts ***!
  \****************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BuscarProdutosComponent: () => (/* binding */ BuscarProdutosComponent)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 18530);
/* harmony import */ var src_app_modules_core_enums_perfil_enum__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/modules/core/enums/perfil.enum */ 42646);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/modules/core/services/usuario/usuario.service */ 885);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 83087);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var _shared_components_card_usuario_card_usuario_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../shared/components/card-usuario/card-usuario.component */ 59125);
/* harmony import */ var _produtos_produtos_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../produtos/produtos.component */ 18557);








function BuscarProdutosComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "app-card-usuario", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("usuario", ctx_r0.usuario);
  }
}
function BuscarProdutosComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 14)(1, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2, "Carregando informa\u00E7\u00F5es do usu\u00E1rio...");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
}
function BuscarProdutosComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 15)(1, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2, "Erro ao carregar informa\u00E7\u00F5es do usu\u00E1rio.");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
}
function BuscarProdutosComponent_ng_container_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "button", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BuscarProdutosComponent_ng_container_8_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.irParaAbaConjuntos("catalogo"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2, " CAT\u00C1LOGO DE DADOS ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "button", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BuscarProdutosComponent_ng_container_8_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.irParaAbaConjuntos("solicitacoes"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4, " SOLICITA\u00C7\u00D5ES ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
  }
}
function BuscarProdutosComponent_button_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "button", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BuscarProdutosComponent_button_9_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r3);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.irParaAbaConjuntos("alterarPerfil"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, " ALTERA\u00C7\u00C3O DE PERFIL ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
class BuscarProdutosComponent {
  constructor(usuarioService, router) {
    this.usuarioService = usuarioService;
    this.router = router;
    this.usuario = null;
    this.isLoading = false;
    this.hasError = false;
    this.destroy$ = new rxjs__WEBPACK_IMPORTED_MODULE_0__.Subject();
  }
  irParaAbaConjuntos(aba) {
    this.router.navigate(['/conjuntodedados'], {
      queryParams: {
        aba
      }
    });
  }
  ngOnInit() {
    this.carregarUsuario();
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  carregarUsuario() {
    this.isLoading = true;
    this.hasError = false;
    this.usuarioService.getUsuario().subscribe({
      next: usuario => {
        this.usuario = usuario;
        this.isLoading = false;
      },
      error: () => {
        this.hasError = true;
        this.isLoading = false;
        this.usuario = null;
      }
    });
  }
  get isAdmin() {
    return Number(this.usuario?.infoPerfil) === src_app_modules_core_enums_perfil_enum__WEBPACK_IMPORTED_MODULE_1__.PerfilUsuario.ADMINISTRADOR;
  }
  get isGestorDeDadosOuAdmin() {
    return this.isAdmin || Number(this.usuario?.infoPerfil) === src_app_modules_core_enums_perfil_enum__WEBPACK_IMPORTED_MODULE_1__.PerfilUsuario.GESTOR_DE_DADOS;
  }
  static {
    this.ɵfac = function BuscarProdutosComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || BuscarProdutosComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_3__.UsuarioService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_4__.Router));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
      type: BuscarProdutosComponent,
      selectors: [["app-buscar-produtos"]],
      standalone: false,
      decls: 14,
      vars: 5,
      consts: [[1, "content"], [1, "header"], ["class", "usuario", 4, "ngIf"], ["class", "loading", 4, "ngIf"], ["class", "error", 4, "ngIf"], [1, "container"], [1, "container-orgaos"], [1, "tabs"], [4, "ngIf"], ["class", "tab", "type", "button", 3, "click", 4, "ngIf"], ["type", "button", "aria-current", "page", 1, "tab", "tab--active"], [1, "tabs__line"], [1, "usuario"], [3, "usuario"], [1, "loading"], [1, "error"], ["type", "button", 1, "tab", 3, "click"]],
      template: function BuscarProdutosComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "div", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](2, BuscarProdutosComponent_div_2_Template, 2, 1, "div", 2)(3, BuscarProdutosComponent_div_3_Template, 3, 0, "div", 3)(4, BuscarProdutosComponent_div_4_Template, 3, 0, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "div", 5)(6, "div", 6)(7, "div", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](8, BuscarProdutosComponent_ng_container_8_Template, 5, 0, "ng-container", 8)(9, BuscarProdutosComponent_button_9_Template, 2, 0, "button", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](10, "button", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](11, " PRODUTOS ");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](12, "div", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](13, "app-produtos");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx.isLoading && !ctx.hasError && ctx.usuario);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.isLoading);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.hasError);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.isGestorDeDadosOuAdmin);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.isAdmin);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.NgIf, _shared_components_card_usuario_card_usuario_component__WEBPACK_IMPORTED_MODULE_6__.CardUsuarioComponent, _produtos_produtos_component__WEBPACK_IMPORTED_MODULE_7__.ProdutosComponent],
      styles: [".content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  width: 100%;\n  color: #36434d;\n}\n\n.header[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  width: 100%;\n  height: 22rem;\n  background: #013c25;\n}\n\n.usuario[_ngcontent-%COMP%] {\n  margin-top: -6rem;\n}\n\n.container[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  padding: 0 7rem;\n  box-sizing: border-box;\n}\n\n.container-orgaos[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 124.8rem;\n  display: flex;\n  flex-direction: column;\n}\n\n.tabs[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  flex-direction: row;\n  align-items: flex-end;\n  gap: 0;\n  margin-bottom: 2.4rem;\n}\n.tabs__line[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  width: 100%;\n  height: 0.1rem;\n  background-color: #d8e1e9;\n  z-index: 0;\n}\n\n.tab[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n  padding: 1rem 2rem;\n  background: transparent;\n  border: none;\n  border-bottom: 0.3rem solid transparent;\n  font-size: 1.4rem;\n  font-weight: 700;\n  font-family: inherit;\n  color: #8c9aab;\n  cursor: pointer;\n  transition: color 0.2s, border-color 0.2s;\n}\n.tab[_ngcontent-%COMP%]:hover {\n  color: #36434d;\n}\n.tab--active[_ngcontent-%COMP%] {\n  color: #038e57;\n  border-bottom-color: #038e57;\n  cursor: default;\n}\n\n@media (max-width: 768px) {\n  .container[_ngcontent-%COMP%] {\n    padding: 1.6rem 1.2rem;\n  }\n}"]
    });
  }
}

/***/ },

/***/ 15331
/*!****************************************************************************************!*\
  !*** ./src/app/pages/produtos/components/inserir-produto/inserir-produto.component.ts ***!
  \****************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   InserirProdutoComponent: () => (/* binding */ InserirProdutoComponent)
/* harmony export */ });
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 27468);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 7673);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 99437);
/* harmony import */ var src_app_shared_utils_icone_tipo_recurso_util__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/shared/utils/icone-tipo-recurso.util */ 54435);
/* harmony import */ var src_app_shared_utils_imagem_recurso_principal_util__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/shared/utils/imagem-recurso-principal.util */ 72441);
/* harmony import */ var _angular_cdk_drag_drop__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/cdk/drag-drop */ 81391);
/* harmony import */ var src_app_modules_core_enums_perfil_enum__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/modules/core/enums/perfil.enum */ 42646);
/* harmony import */ var src_app_modules_core_services_produto_produto_rascunho_service__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! src/app/modules/core/services/produto/produto-rascunho.service */ 28061);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/router */ 83087);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/router */ 49870);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/common */ 96048);
/* harmony import */ var primeng_api__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! primeng/api */ 5779);
/* harmony import */ var src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! src/app/modules/core/services/usuario/usuario.service */ 885);
/* harmony import */ var src_app_modules_core_services_orgao_orgao_service__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! src/app/modules/core/services/orgao/orgao.service */ 46277);
/* harmony import */ var src_app_modules_core_services_conjunto_dados_conjunto_dados_service__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! src/app/modules/core/services/conjunto-dados/conjunto-dados.service */ 34083);
/* harmony import */ var src_app_modules_core_services_produto_produto_service__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! src/app/modules/core/services/produto/produto.service */ 20601);
/* harmony import */ var _shared_components_alert_sucesso_sucesso_rascunho_sucesso_rascunho_component__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../shared/components/alert-sucesso/sucesso-rascunho/sucesso-rascunho.component */ 29518);
/* harmony import */ var _shared_components_alert_sucesso_sucesso_publicado_sucesso_publicado_component__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../shared/components/alert-sucesso/sucesso-publicado/sucesso-publicado.component */ 79506);
/* harmony import */ var primeng_dropdown__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! primeng/dropdown */ 88150);
/* harmony import */ var primeng_toast__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! primeng/toast */ 69998);
/* harmony import */ var primeng_progressspinner__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! primeng/progressspinner */ 7515);
/* harmony import */ var primeng_inputswitch__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! primeng/inputswitch */ 41631);
/* harmony import */ var primeng_inputtext__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! primeng/inputtext */ 22242);
/* harmony import */ var primeng_editor__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! primeng/editor */ 21142);
/* harmony import */ var primeng_radiobutton__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! primeng/radiobutton */ 494);
/* harmony import */ var _conjunto_de_dados_components_inserir_conj_dados_imagem_capa_imagem_capa_component__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ../../../conjunto-de-dados/components/inserir-conj-dados/imagem-capa/imagem-capa.component */ 12435);




























const _c0 = ["imagemCapa"];
const _c1 = ["imagemLogotipo"];
const _c2 = () => ({
  height: "20rem"
});
const _c3 = () => ({
  width: "4rem",
  height: "4rem"
});
function InserirProdutoComponent_app_sucesso_rascunho_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "app-sucesso-rascunho", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("fechado", function InserirProdutoComponent_app_sucesso_rascunho_1_Template_app_sucesso_rascunho_fechado_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r2);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.irParaProdutos());
    })("editando", function InserirProdutoComponent_app_sucesso_rascunho_1_Template_app_sucesso_rascunho_editando_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r2);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.continuarEditando());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
}
function InserirProdutoComponent_app_sucesso_rascunho_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "app-sucesso-rascunho", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("fechado", function InserirProdutoComponent_app_sucesso_rascunho_2_Template_app_sucesso_rascunho_fechado_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r4);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.irParaProdutos());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("exibirContinuarEditando", false);
  }
}
function InserirProdutoComponent_app_sucesso_publicado_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "app-sucesso-publicado", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("fechado", function InserirProdutoComponent_app_sucesso_publicado_3_Template_app_sucesso_publicado_fechado_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r5);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.irParaProdutos());
    })("dispensado", function InserirProdutoComponent_app_sucesso_publicado_3_Template_app_sucesso_publicado_dispensado_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r5);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.irParaProdutos());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("statusPublicado", ctx_r2.statusSucessoPublicado);
  }
}
function InserirProdutoComponent_app_sucesso_publicado_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "app-sucesso-publicado", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("fechado", function InserirProdutoComponent_app_sucesso_publicado_4_Template_app_sucesso_publicado_fechado_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r6);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.irParaProdutos());
    })("dispensado", function InserirProdutoComponent_app_sucesso_publicado_4_Template_app_sucesso_publicado_dispensado_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r6);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.irParaProdutos());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("statusPublicado", ((tmp_3_0 = ctx_r2.form.get("status")) == null ? null : tmp_3_0.value) === "privado" ? "privado" : "publicado");
  }
}
function InserirProdutoComponent_small_28_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "small", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r2.erroTitulo);
  }
}
function InserirProdutoComponent_div_29_small_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "small", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r2.erroGestor);
  }
}
function InserirProdutoComponent_div_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div", 25)(1, "div", 26)(2, "p", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](3, "Esta se\u00E7\u00E3o \u00E9 destinada \u00E0 gest\u00E3o administrativa do produto.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](4, "p", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](5, "As informa\u00E7\u00F5es do produto s\u00E3o utilizadas para controle interno e defini\u00E7\u00E3o de responsabilidades.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](6, "div", 58)(7, "div", 59)(8, "label", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](9, "Gestor Respons\u00E1vel Pelo Produto");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](10, "p-dropdown", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("onChange", function InserirProdutoComponent_div_29_Template_p_dropdown_onChange_10_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r7);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.onGestorChange($event.value));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](11, InserirProdutoComponent_div_29_small_11_Template, 2, 1, "small", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](12, "div", 59)(13, "label", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](14, "\u00D3rg\u00E3o");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](15, "input", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵclassProp"]("admin-dropdown--erro", ctx_r2.erroGestor);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("options", ctx_r2.gestores)("filter", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.erroGestor);
  }
}
function InserirProdutoComponent_small_42_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "small", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r2.erroConjuntos);
  }
}
function InserirProdutoComponent_div_43_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](1, "p-progressSpinner", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](2, "span", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](3, "Carregando conjuntos de dados...");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵstyleMap"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpureFunction0"](2, _c3));
  }
}
function InserirProdutoComponent_ng_container_44_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div", 70)(1, "span", 71);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2, "Classificar de");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](3, "button", 72);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function InserirProdutoComponent_ng_container_44_div_1_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r8);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.alternarOrdemAlfabetica());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](5, "i", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵattribute"]("aria-label", "Ordenar conjuntos de " + (ctx_r2.ordemAlfabetica === "desc" ? "Z a A" : "A a Z"));
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", ctx_r2.ordemAlfabetica === "desc" ? "Z - A" : "A - Z", " ");
  }
}
function InserirProdutoComponent_ng_container_44_div_2_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div", 78)(1, "span", 79);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](3, "button", 80);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function InserirProdutoComponent_ng_container_44_div_2_div_4_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r10);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.limparMarcacao());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4, "Limpar");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](5, "button", 81);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function InserirProdutoComponent_ng_container_44_div_2_div_4_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r10);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.excluirMarcados());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](6, "i", 82);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate2"](" ", ctx_r2.quantidadeMarcados, " ", ctx_r2.quantidadeMarcados === 1 ? "selecionado" : "selecionados", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" Excluir selecionados (", ctx_r2.quantidadeMarcados, ") ");
  }
}
function InserirProdutoComponent_ng_container_44_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div", 74)(1, "label", 75)(2, "input", 76);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("change", function InserirProdutoComponent_ng_container_44_div_2_Template_input_change_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r9);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.alternarMarcarTodos($event.target.checked));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](4, InserirProdutoComponent_ng_container_44_div_2_div_4_Template, 8, 3, "div", 77);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("checked", ctx_r2.todosMarcados)("indeterminate", ctx_r2.algunsMarcados);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" Selecionar todos (", ctx_r2.conjuntosSelecionados.length, ") ");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.quantidadeMarcados);
  }
}
function InserirProdutoComponent_ng_container_44_div_3_article_1_span_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span", 98);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](1, "i", 99);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const conjunto_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]().$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵclassProp"]("conjunto-item__access--restrito", ctx_r2.isAcessoRestrito(conjunto_r13));
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngClass", ctx_r2.isAcessoRestrito(conjunto_r13) ? "pi-lock" : "pi-lock-open");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", conjunto_r13.statClassificacao == null ? null : conjunto_r13.statClassificacao.descricao, " ");
  }
}
function InserirProdutoComponent_ng_container_44_div_3_article_1_div_7_ng_container_1_span_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const recurso_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](recurso_r14.tipoTecnologia == null ? null : recurso_r14.tipoTecnologia.nome);
  }
}
function InserirProdutoComponent_ng_container_44_div_3_article_1_div_7_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](1, InserirProdutoComponent_ng_container_44_div_3_article_1_div_7_ng_container_1_span_1_Template, 2, 1, "span", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const recurso_r14 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", recurso_r14.tipoTecnologia == null ? null : recurso_r14.tipoTecnologia.nome);
  }
}
function InserirProdutoComponent_ng_container_44_div_3_article_1_div_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div", 100);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](1, InserirProdutoComponent_ng_container_44_div_3_article_1_div_7_ng_container_1_Template, 2, 1, "ng-container", 101);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const conjunto_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngForOf", conjunto_r13.recursos);
  }
}
function InserirProdutoComponent_ng_container_44_div_3_article_1_p_12_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, " - por ");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](2, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const conjunto_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](conjunto_r13.nomeUsuarioAtualizacao);
  }
}
function InserirProdutoComponent_ng_container_44_div_3_article_1_p_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p", 102);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](2, InserirProdutoComponent_ng_container_44_div_3_article_1_p_12_ng_container_2_Template, 4, 1, "ng-container", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const conjunto_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]().$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate2"](" ", conjunto_r13.dataAtualizacao ? "Atualizado" : "Criado", " em ", ctx_r2.formatarData(conjunto_r13.dataAtualizacao || conjunto_r13.dataCriacao), "");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", conjunto_r13.nomeUsuarioAtualizacao);
  }
}
function InserirProdutoComponent_ng_container_44_div_3_article_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "article", 85)(1, "input", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("change", function InserirProdutoComponent_ng_container_44_div_3_article_1_Template_input_change_1_listener($event) {
      const conjunto_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r12).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.alternarMarcacaoConjunto(conjunto_r13, $event.target.checked));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](2, "button", 87);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](3, "img", 88);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("error", function InserirProdutoComponent_ng_container_44_div_3_article_1_Template_img_error_3_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r12);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"]($event.target.src = ctx_r2.imagemTipoPadrao);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](4, "div", 89)(5, "div", 90);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](6, InserirProdutoComponent_ng_container_44_div_3_article_1_span_6_Template, 3, 4, "span", 91)(7, InserirProdutoComponent_ng_container_44_div_3_article_1_div_7_Template, 2, 1, "div", 92);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](8, "h3", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](10, "p", 94);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](12, InserirProdutoComponent_ng_container_44_div_3_article_1_p_12_Template, 3, 3, "p", 95);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](13, "button", 96);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function InserirProdutoComponent_ng_container_44_div_3_article_1_Template_button_click_13_listener() {
      const conjunto_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r12).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.removerConjunto(conjunto_r13.id));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](14, "i", 97);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const conjunto_r13 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵclassProp"]("conjunto-item--marcado", ctx_r2.isConjuntoMarcado(conjunto_r13));
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("checked", ctx_r2.isConjuntoMarcado(conjunto_r13));
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵattribute"]("aria-label", "Selecionar " + conjunto_r13.infoTitulo);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("src", ctx_r2.imagemConjunto(conjunto_r13), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵsanitizeUrl"])("alt", conjunto_r13.infoTitulo);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", conjunto_r13.statClassificacao == null ? null : conjunto_r13.statClassificacao.descricao);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", conjunto_r13.recursos == null ? null : conjunto_r13.recursos.length);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](conjunto_r13.infoTitulo);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](conjunto_r13.nomeOrganizacao);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", conjunto_r13.dataAtualizacao || conjunto_r13.dataCriacao);
  }
}
function InserirProdutoComponent_ng_container_44_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div", 83);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("cdkDropListDropped", function InserirProdutoComponent_ng_container_44_div_3_Template_div_cdkDropListDropped_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r11);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.reordenarConjuntos($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](1, InserirProdutoComponent_ng_container_44_div_3_article_1_Template, 15, 11, "article", 84);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngForOf", ctx_r2.conjuntosSelecionados);
  }
}
function InserirProdutoComponent_ng_container_44_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](1, InserirProdutoComponent_ng_container_44_div_1_Template, 6, 2, "div", 67)(2, InserirProdutoComponent_ng_container_44_div_2_Template, 5, 4, "div", 68)(3, InserirProdutoComponent_ng_container_44_div_3_Template, 2, 1, "div", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.conjuntosSelecionados.length);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.conjuntosSelecionados.length);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.conjuntosSelecionados.length);
  }
}
function InserirProdutoComponent_small_50_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "small", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r2.erroDescricao);
  }
}
function InserirProdutoComponent_button_54_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "button", 103);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function InserirProdutoComponent_button_54_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r15);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.salvarRascunho());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, " Salvar Como Rascunho ");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", ctx_r2.salvando || ctx_r2.publicando || ctx_r2.carregandoProduto || !ctx_r2.isStatusRascunho)("title", ctx_r2.isStatusRascunho ? "" : "Dispon\u00EDvel apenas com o status Rascunho");
  }
}
function InserirProdutoComponent_div_61_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div", 104);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](1, "p-radioButton", 105);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](2, "label", 106)(3, "span", 107);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](5, "span", 108);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const status_r16 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("value", status_r16.value)("inputId", "status-" + status_r16.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("for", "status-" + status_r16.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](status_r16.label);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](status_r16.desc);
  }
}
function InserirProdutoComponent_section_62_div_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div", 113)(1, "div", 114);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", ctx_r2.orgaoUsuario || "Nenhum \u00F3rg\u00E3o dispon\u00EDvel", " ");
  }
}
function InserirProdutoComponent_section_62_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "section", 109)(1, "button", 110);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function InserirProdutoComponent_section_62_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r17);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.orgaoAberto = !ctx_r2.orgaoAberto);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](2, "span", 111);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](3, "\u00D3rg\u00E3o");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](4, "i", 99);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](5, InserirProdutoComponent_section_62_div_5_Template, 3, 1, "div", 112);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵattribute"]("aria-expanded", ctx_r2.orgaoAberto);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngClass", ctx_r2.orgaoAberto ? "pi-chevron-up" : "pi-chevron-down");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.orgaoAberto);
  }
}
function InserirProdutoComponent_section_63_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "section", 42)(1, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2, "Destaque de Produto");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](3, "label", 115);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](4, "p-inputSwitch", 116);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](5, "div", 117)(6, "span", 107);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](7, "Destaque");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](8, "span", 108);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](9, "Produto em \u00E1rea de Destaque na p\u00E1gina principal");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()()();
  }
}
function InserirProdutoComponent_footer_78_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "footer", 118)(1, "button", 119);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function InserirProdutoComponent_footer_78_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r18);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.salvarAlteracoes());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", ctx_r2.salvando || ctx_r2.carregandoProduto);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", ctx_r2.salvando ? "Salvando..." : "Salvar Altera\u00E7\u00F5es", " ");
  }
}
function InserirProdutoComponent_footer_79_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "footer", 118)(1, "button", 120);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function InserirProdutoComponent_footer_79_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r19);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.salvarRascunho());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](3, "button", 119);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function InserirProdutoComponent_footer_79_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r19);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.publicar());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", ctx_r2.salvando || ctx_r2.publicando || ctx_r2.carregandoProduto || !ctx_r2.isStatusRascunho)("title", ctx_r2.isStatusRascunho ? "" : "Dispon\u00EDvel apenas com o status Rascunho");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", ctx_r2.salvando ? "Salvando..." : "Salvar Como Rascunho", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", ctx_r2.salvando || ctx_r2.publicando || ctx_r2.carregandoProduto);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r2.publicando ? "Publicando..." : "Publicar Produto");
  }
}
function InserirProdutoComponent_div_80_p_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p", 131);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, " O Gestor Respons\u00E1vel pelo Produto foi alterado com sucesso. Deseja continuar? ");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
}
function InserirProdutoComponent_div_80_p_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p", 131);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, " O gestor selecionado pertence a um \u00F3rg\u00E3o diferente do \u00F3rg\u00E3o atual do Produto. Ao realizar essa altera\u00E7\u00E3o, os conjuntos de dados atualmente vinculados devem ser removidos e somente conjuntos de dados pertencentes ao novo \u00F3rg\u00E3o poder\u00E3o ser vinculados. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
}
function InserirProdutoComponent_div_80_div_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div", 132)(1, "button", 133);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function InserirProdutoComponent_div_80_div_10_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r21);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.fecharModalTrocaGestor());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2, "N\u00E3o");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](3, "button", 134);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function InserirProdutoComponent_div_80_div_10_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r21);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.confirmarModalTrocaGestor());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4, "Sim");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
}
function InserirProdutoComponent_div_80_button_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "button", 134);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function InserirProdutoComponent_div_80_button_11_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r22);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.fecharModalTrocaGestor());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, " OK ");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
}
function InserirProdutoComponent_div_80_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div", 121);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function InserirProdutoComponent_div_80_Template_div_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r20);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.onOverlayModalGestorClick($event));
    })("keydown.escape", function InserirProdutoComponent_div_80_Template_div_keydown_escape_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r20);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.fecharModalTrocaGestor());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](1, "dialog", 122)(2, "div", 123)(3, "h2", 124);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](5, "button", 125);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function InserirProdutoComponent_div_80_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r20);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.fecharModalTrocaGestor());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](6, "i", 126);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](7, 127);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](8, InserirProdutoComponent_div_80_p_8_Template, 2, 0, "p", 128)(9, InserirProdutoComponent_div_80_p_9_Template, 2, 0, "p", 128);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](10, InserirProdutoComponent_div_80_div_10_Template, 5, 0, "div", 129)(11, InserirProdutoComponent_div_80_button_11_Template, 2, 0, "button", 130);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", ctx_r2.modalTrocaGestor === "gestor-alterado" ? "Altera\u00E7\u00E3o do Gestor Respons\u00E1vel" : "Altera\u00E7\u00E3o do \u00F3rg\u00E3o do Produto", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngSwitch", ctx_r2.modalTrocaGestor);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngSwitchCase", "gestor-alterado");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngSwitchCase", "conjuntos-outro-orgao");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.modalTrocaGestor !== "conjuntos-outro-orgao");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.modalTrocaGestor === "conjuntos-outro-orgao");
  }
}
function InserirProdutoComponent_div_81_i_25_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](0, "i", 146);
  }
}
function InserirProdutoComponent_div_81_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div", 121);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function InserirProdutoComponent_div_81_Template_div_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r23);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.onOverlayModalClick($event));
    })("keydown.escape", function InserirProdutoComponent_div_81_Template_div_keydown_escape_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r23);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.fecharModalPublicacao());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](1, "dialog", 135)(2, "div", 123)(3, "h2", 136);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4, "Qual o status da publica\u00E7\u00E3o?");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](5, "button", 125);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function InserirProdutoComponent_div_81_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r23);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.fecharModalPublicacao());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](6, "i", 126);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](7, "p", 131);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](8, "Escolha o tipo de publica\u00E7\u00E3o que voc\u00EA deseja");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](9, "div", 137)(10, "label", 138)(11, "input", 139);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtwoWayListener"]("ngModelChange", function InserirProdutoComponent_div_81_Template_input_ngModelChange_11_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r23);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtwoWayBindingSet"](ctx_r2.statusPublicacaoModal, $event) || (ctx_r2.statusPublicacaoModal = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](12, "span", 140)(13, "span", 141);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](14, "Privado");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](15, "span", 142);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](16, "Vis\u00EDvel apenas para administradores");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](17, "label", 138)(18, "input", 143);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtwoWayListener"]("ngModelChange", function InserirProdutoComponent_div_81_Template_input_ngModelChange_18_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r23);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtwoWayBindingSet"](ctx_r2.statusPublicacaoModal, $event) || (ctx_r2.statusPublicacaoModal = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](19, "span", 140)(20, "span", 141);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](21, "Publicado");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](22, "span", 142);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](23, "Vis\u00EDvel para todos");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](24, "button", 144);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function InserirProdutoComponent_div_81_Template_button_click_24_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r23);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.confirmarPublicacaoModal());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](25, InserirProdutoComponent_div_81_i_25_Template, 1, 0, "i", 145);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](26);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.statusPublicacaoModal);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.statusPublicacaoModal);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", ctx_r2.publicando);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.publicando);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", ctx_r2.publicando ? "Publicando..." : "Publicar Produto", " ");
  }
}
class InserirProdutoComponent {
  get modoEdicao() {
    return this.idProdutoRascunho !== null;
  }
  get edicaoPublicado() {
    return this.idProdutoPublicado !== null;
  }
  get isAdministrador() {
    return this.perfil === src_app_modules_core_enums_perfil_enum__WEBPACK_IMPORTED_MODULE_7__.PerfilUsuario.ADMINISTRADOR;
  }
  get isGestorDeProduto() {
    return this.perfil === src_app_modules_core_enums_perfil_enum__WEBPACK_IMPORTED_MODULE_7__.PerfilUsuario.GESTOR_DE_PRODUTO;
  }
  get isStatusRascunho() {
    return this.form?.get('status')?.value === 'rascunho';
  }
  get tituloVazio() {
    return !(this.form.get('titulo')?.value ?? '').trim();
  }
  get descricaoVazia() {
    const html = this.form.get('descricao')?.value ?? '';
    return !html.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').trim();
  }
  get erroTitulo() {
    if (!this.tentativa || !this.tituloVazio) {
      return null;
    }
    return this.tentativa === 'rascunho' ? this.MSG_TITULO_RASCUNHO : this.MSG_CAMPO_OBRIGATORIO;
  }
  get descricaoCaracteres() {
    const div = document.createElement('div');
    div.innerHTML = this.form?.get('descricao')?.value ?? '';
    return (div.textContent ?? '').replace(/\n$/, '').length;
  }
  get descricaoCaracteresRestantes() {
    return Math.max(this.limiteDescricao - this.descricaoCaracteres, 0);
  }
  get erroDescricao() {
    return this.tentativa === 'publicacao' && this.descricaoVazia ? this.MSG_CAMPO_OBRIGATORIO : null;
  }
  get erroGestor() {
    const gestor = this.form.get('gestor');
    return this.tentativa === 'publicacao' && this.perfil !== null && gestor?.enabled && !gestor.value ? 'Campo obrigatório' : null;
  }
  get erroConjuntos() {
    return this.tentativa === 'publicacao' && !this.conjuntosSelecionados.length ? this.MSG_SEM_CONJUNTO : null;
  }
  get mensagemSemConjuntos() {
    if (this.idOrgaoAtual) {
      return 'Nenhum conjunto de dados encontrado';
    }
    return this.isGestorDeProduto ? 'Nenhum órgão associado ao seu usuário' : 'Selecione um gestor com órgão para listar os conjuntos';
  }
  /** Produto publicado não volta para rascunho pela edição. */
  get opcoesStatus() {
    return this.edicaoPublicado ? this.statusOptions.filter(opcao => opcao.value !== 'rascunho') : this.statusOptions;
  }
  constructor(fb, elementRef, router, route, location, messageService, usuarioService, orgaoService, conjuntoDadosService, produtoRascunhoService, produtoService) {
    this.fb = fb;
    this.elementRef = elementRef;
    this.router = router;
    this.route = route;
    this.location = location;
    this.messageService = messageService;
    this.usuarioService = usuarioService;
    this.orgaoService = orgaoService;
    this.conjuntoDadosService = conjuntoDadosService;
    this.produtoRascunhoService = produtoRascunhoService;
    this.produtoService = produtoService;
    this.salvando = false;
    this.publicando = false;
    this.orgaoAberto = true;
    this.imagemTipoPadrao = src_app_shared_utils_icone_tipo_recurso_util__WEBPACK_IMPORTED_MODULE_4__.IMAGEM_TIPO_PADRAO;
    this.conjuntosDisponiveis = [];
    this.conjuntosSelecionados = [];
    this.imagemCapa = null;
    this.imagemLogotipo = null;
    this.perfil = null;
    this.orgaoUsuario = '';
    this.ordemAlfabetica = null;
    this.idOrgaoAtual = null;
    this.tentativa = null;
    this.modalPublicacaoVisivel = false;
    this.statusPublicacaoModal = 'publicado';
    this.mostrarSucessoRascunho = false;
    this.mostrarSucessoPublicado = false;
    this.statusSucessoPublicado = 'publicado';
    this.idProdutoRascunho = null;
    /** Preenchido na rota editar-publicado/:id */
    this.idProdutoPublicado = null;
    /** Título carregado do produto (publicado ou rascunho), exibido no cabeçalho */
    this.tituloProduto = '';
    /** Rota editar/:id: rascunho já existente aberto pela listagem */
    this.edicaoRascunhoExistente = false;
    this.mostrarSucessoAlteracoesRascunho = false;
    this.mostrarSucessoAlteracoes = false;
    this.carregandoProduto = false;
    /** Seção "Configuração de Conjunto de Dados" aguardando usuário/produto/gestores/conjuntos para montar a lista */
    this.carregandoConjuntos = true;
    this.dataUltimaEdicao = null;
    this.conjuntosPendentes = null;
    this.chaveOrgaosConjuntosAtual = null;
    this.idMidiaCapaOriginal = null;
    this.idMidiaLogotipoOriginal = null;
    this.idUsuarioMantenedorOriginal = null;
    this.idOrgaoProdutoOriginal = null;
    this.nomeOrgaoProdutoOriginal = '';
    /** idOrgao do gestor atual na lista de gestores (mesma base de ids dos demais gestores) */
    this.idOrgaoGestorOriginal = null;
    this.orgaoPorConjunto = new Map();
    /** Ids dos conjuntos vinculados marcados por checkbox (apenas os presentes na lista são considerados) */
    this.idsMarcados = new Set();
    this.modalTrocaGestor = null;
    this.acaoAposConfirmarGestor = null;
    this.limiteDescricao = 3800;
    this.editorDescricao = null;
    this.descricaoPendente = null;
    this.MSG_CAMPO_OBRIGATORIO = 'Campo obrigatório para publicação do produto.';
    this.MSG_TITULO_RASCUNHO = 'Título deve ser informado quando o status for ‘Rascunho’.';
    this.MSG_SEM_CONJUNTO = 'Adicione pelo menos 1 conjunto de dados para publicar o produto.';
    this.MSG_NOME_DUPLICADO = 'Já existe um produto cadastrado com este nome. Informe um nome diferente.';
    this.statusOptions = [{
      value: 'rascunho',
      label: 'Rascunho',
      desc: 'Não está pronto para publicar'
    }, {
      value: 'privado',
      label: 'Privado',
      desc: 'Visível apenas para administradores'
    }, {
      value: 'publicado',
      label: 'Publicado',
      desc: 'Visível para todos'
    }];
    this.gestores = [];
  }
  ngOnInit() {
    this.form = this.fb.group({
      titulo: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_0__.Validators.required],
      gestor: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.Validators.required],
      orgao: [{
        value: '',
        disabled: true
      }],
      conjunto: [null],
      descricao: [''],
      status: ['rascunho'],
      destaque: [false],
      cor: ['#ffffff']
    });
    const idRota = this.route.snapshot.paramMap.get('id');
    if (idRota !== null) {
      const id = Number(idRota);
      const edicaoPublicado = this.route.snapshot.data?.edicaoPublicado === true;
      if (!Number.isInteger(id) || id <= 0) {
        this.falharCarregamentoRascunho(edicaoPublicado);
        return;
      }
      if (edicaoPublicado) {
        this.idProdutoPublicado = id;
      } else {
        this.idProdutoRascunho = id;
        this.edicaoRascunhoExistente = true;
      }
    }
    this.carregarDados();
  }
  carregarDados() {
    this.carregandoProduto = this.modoEdicao || this.edicaoPublicado;
    let produto$ = (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.of)(null);
    if (this.edicaoPublicado) {
      produto$ = this.produtoService.detalhar(this.idProdutoPublicado);
    } else if (this.modoEdicao) {
      produto$ = this.produtoRascunhoService.detalhar(this.idProdutoRascunho);
    }
    (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.forkJoin)({
      usuario: this.usuarioService.getUsuario(),
      produto: produto$
    }).subscribe({
      next: ({
        usuario,
        produto
      }) => {
        this.carregandoProduto = false;
        this.perfil = Number(usuario?.infoPerfil);
        this.orgaoUsuario = usuario?.nomeOrgao ?? '';
        if (produto) {
          this.preencherFormulario(produto);
        }
        if (this.isGestorDeProduto) {
          this.form.get('gestor')?.disable();
          this.form.get('orgao')?.disable();
          this.carregarConjuntos(usuario?.idOrgao ?? null);
        } else {
          this.carregarGestores(produto);
        }
      },
      error: () => {
        this.carregandoProduto = false;
        this.carregandoConjuntos = false;
        if (this.modoEdicao || this.edicaoPublicado) {
          this.falharCarregamentoRascunho(this.edicaoPublicado);
        } else {
          this.perfil = null;
        }
      }
    });
  }
  carregarGestores(produto) {
    // listar-gestores-produto não traz a sigla: busca pelo idOrgao na lista de órgãos
    (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.forkJoin)({
      gestores: this.usuarioService.listarGestoresProduto(),
      orgaos: this.orgaoService.listarParaFiltroSimples()
    }).subscribe({
      next: ({
        gestores,
        orgaos
      }) => {
        const siglaPorOrgao = new Map(orgaos.map(orgao => [Number(orgao.code), orgao.sigla]));
        this.gestores = this.prepararGestores(gestores, siglaPorOrgao);
        if (produto) {
          this.selecionarGestorDoProduto(produto);
        } else {
          // Inserção: a lista só é carregada quando um gestor for escolhido
          this.carregandoConjuntos = false;
        }
      },
      error: () => {
        if (produto) {
          this.usarOrgaoDoProduto(produto);
        } else {
          this.carregandoConjuntos = false;
        }
      }
    });
  }
  falharCarregamentoRascunho(publicado = false) {
    this.router.navigate(['/produtos']).then(() => setTimeout(() => this.messageService.add({
      severity: 'error',
      summary: 'Erro',
      detail: publicado ? 'Não foi possível carregar o produto para edição.' : 'Não foi possível carregar o rascunho para edição.'
    })));
  }
  preencherFormulario(produto) {
    const statusPublicado = String(produto.statPublicacao ?? '').toUpperCase() === 'PRIVADO' ? 'privado' : 'publicado';
    this.form.patchValue({
      titulo: produto.nomeProdutoColecao ?? '',
      descricao: produto.infoDescricao ?? '',
      status: this.edicaoPublicado ? statusPublicado : 'rascunho',
      destaque: produto.indiDestaque === 'SIM',
      cor: produto.infoCor ? `#${produto.infoCor.replace('#', '')}`.toLowerCase() : '#ffffff'
    });
    this.aplicarDescricaoNoEditor(produto.infoDescricao ?? '');
    this.idMidiaCapaOriginal = produto.midiaCapa?.id ?? null;
    this.imagemCapaRef?.definirMidiaPorUrl(produto.midiaCapa?.url ?? produto.midiaCapa?.caminho, produto.midiaCapa?.id);
    this.idMidiaLogotipoOriginal = produto.midiaLogotipo?.id ?? null;
    this.imagemLogotipoRef?.definirMidiaPorUrl(produto.midiaLogotipo?.url ?? produto.midiaLogotipo?.caminho, produto.midiaLogotipo?.id);
    this.idUsuarioMantenedorOriginal = produto.usuarioMantenedor?.id ?? null;
    this.idOrgaoProdutoOriginal = produto.orgao?.id ?? null;
    this.nomeOrgaoProdutoOriginal = produto.orgao?.nome || produto.orgao?.sigla || '';
    (produto.conjuntosDados ?? []).forEach(conjunto => this.orgaoPorConjunto.set(conjunto.id, conjunto.idOrgao ?? this.idOrgaoProdutoOriginal));
    this.tituloProduto = produto.nomeProdutoColecao ?? '';
    this.dataUltimaEdicao = this.edicaoPublicado ? produto.dataAtualizacaoProduto || produto.dataCriacaoProduto || null : produto.dataAtualizacaoRascunho || produto.dataCriacaoRascunho || null;
    this.conjuntosPendentes = [...(produto.conjuntosDados ?? [])].sort((a, b) => (a.numeroOrdem ?? 0) - (b.numeroOrdem ?? 0));
  }
  selecionarGestorDoProduto(produto) {
    const mantenedor = produto.usuarioMantenedor;
    const gestor = mantenedor ? this.gestores.find(item => item.idUsuario != null && Number(item.idUsuario) === Number(mantenedor.id) || item.idUsuario == null && item.nome === mantenedor.nome) : undefined;
    if (gestor) {
      this.idOrgaoGestorOriginal = gestor.idOrgao ?? null;
      this.form.get('gestor')?.setValue(gestor);
      this.onGestorChange(gestor);
      return;
    }
    this.usarOrgaoDoProduto(produto);
  }
  usarOrgaoDoProduto(produto) {
    this.form.get('orgao')?.setValue(produto.orgao?.nome ?? '');
    this.carregarConjuntos(produto.orgao?.id ?? null);
  }
  /** Ponto final de todo carregamento de conjuntos (sucesso, erro ou nada a buscar): encerra o spinner da seção. */
  aplicarConjuntosPendentes(vinculadosPorId) {
    this.carregandoConjuntos = false;
    if (!this.conjuntosPendentes) {
      return;
    }
    const pendentes = this.conjuntosPendentes;
    this.conjuntosPendentes = null;
    this.conjuntosSelecionados = pendentes.map(conjunto => this.conjuntosDisponiveis.find(item => Number(item.id) === Number(conjunto.id)) ?? vinculadosPorId?.get(Number(conjunto.id)) ?? {
      id: conjunto.id,
      infoTitulo: conjunto.titulo || conjunto.nome,
      nomeOrganizacao: conjunto.nomeOrgao,
      infoUrl: null,
      dataAtualizacao: null,
      dataCriacao: null,
      statClassificacao: null,
      nomeUsuarioAtualizacao: null,
      formatoRecursoPrincipal: null,
      recursos: null
    });
  }
  /** Ordena por nome e monta o rótulo "SIGLA - Nome" exibido no dropdown */
  prepararGestores(gestores, siglaPorOrgao) {
    return [...gestores].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR', {
      sensitivity: 'base'
    })).map(gestor => {
      const sigla = gestor.siglaOrgao || (gestor.idOrgao != null ? siglaPorOrgao.get(Number(gestor.idOrgao)) : null);
      return {
        ...gestor,
        siglaOrgao: sigla ?? null,
        rotulo: sigla ? `${sigla} - ${gestor.nome}` : gestor.nome
      };
    });
  }
  onGestorChange(gestor) {
    this.form.get('orgao')?.setValue(gestor?.nomeOrgao ?? '');
    this.carregarConjuntos(gestor?.idOrgao ?? null);
  }
  carregarConjuntos(idOrgao) {
    // Administrador (inserção e edição): lista por conjunto-dados/organizacao/{idOrgao} apenas do órgão
    // do gestor responsável selecionado. Sem gestor/órgão, nenhuma chamada é feita.
    const orgaosVinculados = this.isAdministrador ? [] : (this.conjuntosPendentes ?? []).map(conjunto => conjunto.idOrgao);
    const idsOrgaos = [...new Set([idOrgao, ...orgaosVinculados].filter(id => id !== null && Number.isInteger(Number(id)) && Number(id) > 0).map(Number))].sort((a, b) => a - b);
    const chaveOrgaos = idsOrgaos.join(',');
    if (chaveOrgaos === this.chaveOrgaosConjuntosAtual) {
      this.aplicarConjuntosPendentes();
      return;
    }
    this.chaveOrgaosConjuntosAtual = chaveOrgaos;
    this.idOrgaoAtual = idOrgao;
    this.conjuntosDisponiveis = [];
    if (!this.emEdicaoComOrgao) {
      this.conjuntosSelecionados = [];
      this.ordemAlfabetica = null;
      this.limparMarcacao();
    }
    this.form.get('conjunto')?.reset();
    if (!idsOrgaos.length) {
      this.aplicarConjuntosPendentes();
      return;
    }
    this.carregandoConjuntos = true;
    (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.forkJoin)(idsOrgaos.map(id => this.conjuntoDadosService.listarPorOrganizacao(id))).subscribe({
      next: listas => {
        if (chaveOrgaos !== this.chaveOrgaosConjuntosAtual) {
          return;
        }
        const conjuntosPorId = new Map();
        listas.forEach(lista => lista.forEach(conjunto => {
          if (!conjuntosPorId.has(Number(conjunto.id))) {
            conjuntosPorId.set(Number(conjunto.id), conjunto);
          }
        }));
        this.conjuntosDisponiveis = [...conjuntosPorId.values()];
        this.enriquecerConjuntosPendentes(chaveOrgaos);
      },
      error: () => {
        if (chaveOrgaos === this.chaveOrgaosConjuntosAtual) {
          this.aplicarConjuntosPendentes();
        }
      }
    });
  }
  /**
   * Conjuntos já vinculados ao produto que não vieram na lista do órgão (ex.: de outro órgão): busca os
   * detalhes de cada um só para exibição. Eles não entram em conjuntosDisponiveis (opções do dropdown).
   */
  enriquecerConjuntosPendentes(chaveOrgaos) {
    const pendentes = (this.conjuntosPendentes ?? []).filter(conjunto => !this.conjuntosDisponiveis.some(item => Number(item.id) === Number(conjunto.id)));
    if (!pendentes.length) {
      this.aplicarConjuntosPendentes();
      return;
    }
    (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.forkJoin)(pendentes.map(conjunto => this.conjuntoDadosService.buscarDetalhes(String(conjunto.id)).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_3__.catchError)(err => {
      console.error(`[InserirProdutoComponent] Falha ao carregar detalhes do conjunto ${conjunto.id}:`, err);
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.of)(null);
    })))).subscribe({
      next: detalhes => {
        if (chaveOrgaos !== this.chaveOrgaosConjuntosAtual) {
          return;
        }
        const vinculadosPorId = new Map();
        detalhes.forEach((detalhe, index) => {
          if (detalhe) {
            const conjunto = this.mapearDetalheConjunto(detalhe, pendentes[index]);
            vinculadosPorId.set(conjunto.id, conjunto);
          }
        });
        this.aplicarConjuntosPendentes(vinculadosPorId);
      },
      error: () => {
        if (chaveOrgaos === this.chaveOrgaosConjuntosAtual) {
          this.aplicarConjuntosPendentes();
        }
      }
    });
  }
  mapearDetalheConjunto(detalhe, vinculo) {
    const recursos = detalhe.recursos ?? [];
    const recursoPrincipal = (0,src_app_shared_utils_imagem_recurso_principal_util__WEBPACK_IMPORTED_MODULE_5__.obterRecursoPrincipal)(recursos);
    const formatoPrincipal = recursoPrincipal?.infoFormato ?? recursoPrincipal?.formato?.nome ?? recursoPrincipal?.tipoTecnologia?.nome ?? null;
    return {
      id: Number(vinculo.id),
      infoTitulo: detalhe.infoTitulo || detalhe.infoNome || vinculo.titulo || vinculo.nome,
      nomeOrganizacao: detalhe.orgaoMantenedor?.nome || detalhe.organizacaoAdministrativa?.nome || vinculo.nomeOrgao,
      infoUrl: detalhe.infoUrl ?? null,
      dataAtualizacao: detalhe.dataAtualizacao ?? null,
      dataCriacao: detalhe.dataCriacao ?? null,
      statClassificacao: detalhe.statClassificacao ? {
        id: detalhe.statClassificacao.id,
        descricao: detalhe.statClassificacao.descricao
      } : null,
      nomeUsuarioAtualizacao: detalhe.nomeUsuarioMantenedor ?? detalhe.usuario?.nome ?? null,
      formatoRecursoPrincipal: formatoPrincipal,
      recursos: recursos.map(recurso => ({
        infoFormato: recurso.infoFormato ?? recurso.formato?.nome ?? recurso.tipoTecnologia?.nome ?? null,
        tipoTecnologia: recurso.tipoTecnologia ?? null
      }))
    };
  }
  reordenarConjuntos(event) {
    const conjuntos = [...this.conjuntosSelecionados];
    (0,_angular_cdk_drag_drop__WEBPACK_IMPORTED_MODULE_6__.moveItemInArray)(conjuntos, event.previousIndex, event.currentIndex);
    this.conjuntosSelecionados = conjuntos;
    this.ordemAlfabetica = null;
  }
  alternarOrdemAlfabetica() {
    this.ordemAlfabetica = this.ordemAlfabetica === 'asc' ? 'desc' : 'asc';
    this.ordenarConjuntos();
  }
  ordenarConjuntos() {
    if (!this.ordemAlfabetica) {
      return;
    }
    const fator = this.ordemAlfabetica === 'asc' ? 1 : -1;
    this.conjuntosSelecionados = [...this.conjuntosSelecionados].sort((a, b) => fator * a.infoTitulo.localeCompare(b.infoTitulo, 'pt-BR', {
      sensitivity: 'base'
    }));
  }
  get textoUltimaEdicao() {
    if (this.carregandoProduto) {
      return this.edicaoPublicado ? 'Carregando produto...' : 'Carregando rascunho...';
    }
    if (!this.dataUltimaEdicao) {
      return 'Última edição agora';
    }
    const iso = /^(\d{4})-(\d{2})-(\d{2})/.exec(this.dataUltimaEdicao);
    const data = iso ? `${iso[3]}/${iso[2]}/${iso[1]}` : this.dataUltimaEdicao.replace(/-/g, '/');
    return `Última edição em ${data}`;
  }
  formatarData(data) {
    return data ? data.replace(/-/g, '/') : '';
  }
  isAcessoRestrito(conjunto) {
    return (conjunto.statClassificacao?.descricao ?? '').trim().toLowerCase() !== 'amplo';
  }
  /** Imagem própria do conjunto; senão Painel/Dashboard usa a imagem padrão e os demais o ícone do tipo do recurso principal. */
  imagemConjunto(conjunto) {
    if (conjunto.infoUrl) {
      return conjunto.infoUrl;
    }
    const possuiPainel = (conjunto.recursos ?? []).some(recurso => (recurso.infoFormato ?? '').trim().toLowerCase() === 'painel/dashboard');
    return possuiPainel ? src_app_shared_utils_icone_tipo_recurso_util__WEBPACK_IMPORTED_MODULE_4__.IMAGEM_PAINEL : (0,src_app_shared_utils_icone_tipo_recurso_util__WEBPACK_IMPORTED_MODULE_4__.obterImagemTipoRecurso)(conjunto.formatoRecursoPrincipal);
  }
  adicionarConjunto() {
    const id = this.form.get('conjunto')?.value;
    const conjunto = this.conjuntosDisponiveis.find(item => item.id === id);
    if (!conjunto) {
      return;
    }
    if (this.conjuntosSelecionados.some(item => item.id === conjunto.id)) {
      this.messageService.add({
        severity: 'info',
        summary: 'Conjunto já adicionado',
        detail: 'Este conjunto já está vinculado ao produto.'
      });
      return;
    }
    this.conjuntosSelecionados = [...this.conjuntosSelecionados, conjunto];
    this.orgaoPorConjunto.set(conjunto.id, this.idOrgaoAtual);
    this.ordenarConjuntos();
    this.form.get('conjunto')?.reset();
  }
  // ── Troca de gestor responsável (Administrador) ──
  get emEdicaoComOrgao() {
    return (this.edicaoPublicado || this.edicaoRascunhoExistente) && this.idOrgaoProdutoOriginal !== null;
  }
  get gestorSelecionado() {
    return this.form.get('gestor')?.value ?? null;
  }
  /** Administrador, editando produto existente, escolheu gestor diferente do responsável atual */
  get gestorAlterado() {
    const gestor = this.gestorSelecionado;
    return this.isAdministrador && (this.edicaoPublicado || this.edicaoRascunhoExistente) && this.idUsuarioMantenedorOriginal !== null && gestor?.idUsuario != null && Number(gestor.idUsuario) !== Number(this.idUsuarioMantenedorOriginal);
  }
  /** O novo gestor pertence a um órgão diferente do órgão atual do produto */
  get orgaoAlterado() {
    const gestor = this.gestorSelecionado;
    if (!this.gestorAlterado || this.idOrgaoProdutoOriginal === null || gestor?.idOrgao == null) {
      return false;
    }
    return !this.mesmoOrgaoDoProduto(gestor);
  }
  mesmoOrgaoDoProduto(gestor) {
    const idOrgaoNovo = Number(gestor.idOrgao);
    if (this.idOrgaoGestorOriginal !== null && idOrgaoNovo === Number(this.idOrgaoGestorOriginal)) {
      return true;
    }
    if (idOrgaoNovo === Number(this.idOrgaoProdutoOriginal)) {
      return true;
    }
    const nomeNovo = this.normalizarNomeOrgao(gestor.nomeOrgao);
    return !!nomeNovo && nomeNovo === this.normalizarNomeOrgao(this.nomeOrgaoProdutoOriginal);
  }
  normalizarNomeOrgao(nome) {
    return (nome ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim().toUpperCase();
  }
  /** Conjunto vinculado que não pertence ao órgão do novo gestor (só relevante quando o órgão muda) */
  isConjuntoOutroOrgao(conjunto) {
    if (!this.orgaoAlterado || this.isStatusRascunho) {
      return false;
    }
    if (this.conjuntosDisponiveis.some(item => item.id === conjunto.id)) {
      return false;
    }
    const idOrgao = this.orgaoPorConjunto.get(conjunto.id);
    return idOrgao == null || Number(idOrgao) !== Number(this.idOrgaoAtual);
  }
  get conjuntosOutroOrgao() {
    return this.conjuntosSelecionados.filter(conjunto => this.isConjuntoOutroOrgao(conjunto));
  }
  /** Executa a gravação direto ou após o fluxo de confirmação da troca de gestor/órgão. */
  confirmarTrocaGestor(acao) {
    if (!this.gestorAlterado) {
      acao();
      return;
    }
    this.acaoAposConfirmarGestor = acao;
    const bloquear = this.orgaoAlterado && (this.conjuntosOutroOrgao.length > 0 || !this.conjuntosSelecionados.length);
    this.modalTrocaGestor = bloquear ? 'conjuntos-outro-orgao' : 'gestor-alterado';
  }
  confirmarModalTrocaGestor() {
    const acao = this.acaoAposConfirmarGestor;
    this.fecharModalTrocaGestor();
    acao?.();
  }
  /** Cancelar/fechar: nada é gravado e o usuário permanece na edição. */
  fecharModalTrocaGestor() {
    this.modalTrocaGestor = null;
    this.acaoAposConfirmarGestor = null;
  }
  onOverlayModalGestorClick(event) {
    if (event.target === event.currentTarget) {
      this.fecharModalTrocaGestor();
    }
  }
  removerConjunto(id) {
    this.conjuntosSelecionados = this.conjuntosSelecionados.filter(item => item.id !== id);
    this.idsMarcados.delete(id);
  }
  // ── Seleção múltipla de conjuntos vinculados ──
  isConjuntoMarcado(conjunto) {
    return this.idsMarcados.has(conjunto.id);
  }
  alternarMarcacaoConjunto(conjunto, marcado) {
    if (marcado) {
      this.idsMarcados.add(conjunto.id);
    } else {
      this.idsMarcados.delete(conjunto.id);
    }
  }
  get quantidadeMarcados() {
    return this.conjuntosSelecionados.filter(conjunto => this.idsMarcados.has(conjunto.id)).length;
  }
  get todosMarcados() {
    return this.conjuntosSelecionados.length > 0 && this.quantidadeMarcados === this.conjuntosSelecionados.length;
  }
  get algunsMarcados() {
    return this.quantidadeMarcados > 0 && !this.todosMarcados;
  }
  alternarMarcarTodos(marcado) {
    this.idsMarcados = marcado ? new Set(this.conjuntosSelecionados.map(conjunto => conjunto.id)) : new Set();
  }
  limparMarcacao() {
    this.idsMarcados = new Set();
  }
  excluirMarcados() {
    if (!this.quantidadeMarcados) {
      return;
    }
    this.conjuntosSelecionados = this.conjuntosSelecionados.filter(conjunto => !this.idsMarcados.has(conjunto.id));
    this.limparMarcacao();
  }
  onCapaChange(midia) {
    this.imagemCapa = midia;
    if (!midia) {
      this.idMidiaCapaOriginal = null;
    }
  }
  onLogotipoChange(midia) {
    this.imagemLogotipo = midia;
    if (!midia) {
      this.idMidiaLogotipoOriginal = null;
    }
  }
  onEditorDescricaoInit(event) {
    this.editorDescricao = event?.editor ?? null;
    this.editorDescricao?.on('text-change', delta => this.limitarDescricaoEditor(delta));
    if (this.descricaoPendente !== null) {
      this.aplicarDescricaoNoEditor(this.descricaoPendente);
    }
  }
  /**
   * Impede que a descrição ultrapasse o limite de caracteres. O excedente é removido do próprio trecho
   * inserido (tecla digitada ou texto colado), sem apagar o restante do texto, mesmo com o cursor no meio.
   */
  limitarDescricaoEditor(delta) {
    if (!this.editorDescricao) {
      return;
    }
    const tamanhoTexto = Math.max(this.editorDescricao.getLength() - 1, 0);
    const excedente = tamanhoTexto - this.limiteDescricao;
    if (excedente <= 0) {
      return;
    }
    const fimInsercao = this.fimDaInsercao(delta);
    if (fimInsercao !== null && fimInsercao - excedente >= 0) {
      const inicioCorte = fimInsercao - excedente;
      this.editorDescricao.deleteText(inicioCorte, excedente, 'silent');
      this.editorDescricao.setSelection(inicioCorte, 0, 'silent');
    } else {
      this.editorDescricao.deleteText(this.limiteDescricao, excedente, 'silent');
    }
    const controle = this.form.get('descricao');
    // emitModelToViewChange: false evita o loop writeValue → setContents → text-change no p-editor
    controle?.setValue(this.editorDescricao.root?.innerHTML ?? '', {
      emitModelToViewChange: false
    });
    controle?.markAsDirty();
  }
  /** Posição (no documento) logo após o último trecho inserido pelo delta do Quill; null se não houve inserção. */
  fimDaInsercao(delta) {
    let indice = 0;
    let fim = null;
    for (const op of delta?.ops ?? []) {
      if (typeof op.retain === 'number') {
        indice += op.retain;
      } else if (op.insert !== undefined) {
        indice += typeof op.insert === 'string' ? op.insert.length : 1;
        fim = indice;
      }
    }
    return fim;
  }
  /**
   * O p-editor do PrimeNG 14 chama quill.clipboard.convert(html), mas no Quill 2 a assinatura é convert({ html }):
   * o valor vindo do formulário não aparece no editor. Insere o HTML direto no Quill (mesma solução do cadastro de conjunto).
   */
  aplicarDescricaoNoEditor(html) {
    if (!this.editorDescricao) {
      this.descricaoPendente = html;
      return;
    }
    this.descricaoPendente = null;
    this.editorDescricao.setContents([], 'silent');
    this.editorDescricao.clipboard.dangerouslyPasteHTML(html, 'silent');
  }
  salvarRascunho() {
    if (this.salvando || this.publicando || this.carregandoProduto || !this.isStatusRascunho) {
      return;
    }
    this.tentativa = 'rascunho';
    if (this.erroTitulo) {
      this.avisar(this.MSG_TITULO_RASCUNHO);
      this.rolarParaPrimeiroErro();
      return;
    }
    this.executarSalvarRascunho();
  }
  executarSalvarRascunho() {
    this.salvando = true;
    this.produtoRascunhoService.salvar(this.montarPayload('RASCUNHO')).subscribe({
      next: resposta => {
        this.salvando = false;
        this.manterRascunhoSalvo(resposta);
        this.dataUltimaEdicao = null;
        if (this.edicaoRascunhoExistente) {
          this.mostrarSucessoAlteracoesRascunho = true;
        } else {
          this.mostrarSucessoRascunho = true;
        }
      },
      error: err => {
        this.salvando = false;
        this.exibirErro('Não foi possível salvar o rascunho', err);
      }
    });
  }
  publicar() {
    if (this.salvando || this.publicando || this.carregandoProduto) {
      return;
    }
    this.tentativa = 'publicacao';
    const camposPendentes = !!(this.erroTitulo || this.erroDescricao || this.erroGestor);
    if (camposPendentes) {
      this.avisar(this.MSG_CAMPO_OBRIGATORIO);
    }
    if (this.erroConjuntos) {
      this.avisar(this.MSG_SEM_CONJUNTO);
    }
    if (camposPendentes || this.erroConjuntos) {
      this.rolarParaPrimeiroErro();
      return;
    }
    this.confirmarTrocaGestor(() => {
      if (this.isStatusRascunho) {
        this.statusPublicacaoModal = 'publicado';
        this.modalPublicacaoVisivel = true;
        return;
      }
      this.executarPublicacao(this.form.get('status')?.value);
    });
  }
  confirmarPublicacaoModal() {
    this.modalPublicacaoVisivel = false;
    this.form.get('status')?.setValue(this.statusPublicacaoModal);
    this.executarPublicacao(this.statusPublicacaoModal);
  }
  fecharModalPublicacao() {
    this.modalPublicacaoVisivel = false;
  }
  onOverlayModalClick(event) {
    if (event.target === event.currentTarget) {
      this.fecharModalPublicacao();
    }
  }
  executarPublicacao(status) {
    this.publicando = true;
    this.produtoRascunhoService.salvar(this.montarPayload(status === 'privado' ? 'PRIVADO' : 'PUBLICADO')).subscribe({
      next: () => {
        this.publicando = false;
        this.statusSucessoPublicado = status;
        this.mostrarSucessoPublicado = true;
      },
      error: err => {
        this.publicando = false;
        this.exibirErro('Não foi possível publicar o produto', err);
      }
    });
  }
  /** Edição de produto publicado: valida como publicação e grava via PUT, mantendo o status (Publicado/Privado). */
  salvarAlteracoes() {
    if (this.salvando || this.publicando || this.carregandoProduto || !this.edicaoPublicado) {
      return;
    }
    this.tentativa = 'publicacao';
    const camposPendentes = !!(this.erroTitulo || this.erroDescricao || this.erroGestor);
    if (camposPendentes) {
      this.avisar(this.MSG_CAMPO_OBRIGATORIO);
    }
    if (this.erroConjuntos) {
      this.avisar(this.MSG_SEM_CONJUNTO);
    }
    if (camposPendentes || this.erroConjuntos) {
      this.rolarParaPrimeiroErro();
      return;
    }
    this.confirmarTrocaGestor(() => this.executarSalvarAlteracoes());
  }
  executarSalvarAlteracoes() {
    const status = this.form.get('status')?.value === 'privado' ? 'PRIVADO' : 'PUBLICADO';
    const {
      id: _idRascunho,
      ...dados
    } = this.montarPayload(status);
    const payload = {
      ...dados,
      // Gestor de Produto não escolhe responsável: mantém o atual do produto
      idUsuarioMantenedor: dados.idUsuarioMantenedor ?? this.idUsuarioMantenedorOriginal
    };
    this.salvando = true;
    this.produtoService.atualizar(this.idProdutoPublicado, payload).subscribe({
      next: () => {
        this.salvando = false;
        this.mostrarSucessoAlteracoes = true;
      },
      error: err => {
        this.salvando = false;
        this.exibirErro('Não foi possível salvar as alterações', err);
      }
    });
  }
  irParaProdutos() {
    this.mostrarSucessoRascunho = false;
    this.mostrarSucessoPublicado = false;
    this.mostrarSucessoAlteracoes = false;
    this.mostrarSucessoAlteracoesRascunho = false;
    this.router.navigate(['/produtos']);
  }
  manterRascunhoSalvo(resposta) {
    const id = (0,src_app_modules_core_services_produto_produto_rascunho_service__WEBPACK_IMPORTED_MODULE_8__.extrairIdProdutoRascunho)(resposta);
    if (id === null || id === this.idProdutoRascunho) {
      return;
    }
    this.idProdutoRascunho = id;
    this.location.replaceState(this.router.serializeUrl(this.router.createUrlTree(['/produtos', 'editar', id])));
  }
  continuarEditando() {
    this.mostrarSucessoRascunho = false;
  }
  avisar(detail) {
    this.messageService.add({
      severity: 'warn',
      summary: 'Atenção',
      detail
    });
  }
  rolarParaPrimeiroErro() {
    setTimeout(() => {
      const erro = this.elementRef.nativeElement.querySelector('.form-error');
      const campo = erro?.closest('.form-field, .admin-field, .admin-card') ?? erro;
      campo?.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    });
  }
  montarPayload(statPublicacao) {
    const valor = this.form.getRawValue();
    const idMidiaCapa = Number(this.imagemCapa?.id);
    const idMidiaLogotipo = Number(this.imagemLogotipo?.id);
    const payload = {
      ...(this.idProdutoRascunho !== null ? {
        id: this.idProdutoRascunho
      } : {}),
      nomeProdutoColecao: (valor.titulo ?? '').trim(),
      infoDescricao: valor.descricao ?? '',
      infoCor: (valor.cor ?? '').replace('#', '').toUpperCase(),
      statPublicacao,
      indiDestaque: this.isAdministrador && valor.destaque === true ? 'SIM' : 'NAO',
      idMidiaCapa: Number.isFinite(idMidiaCapa) && idMidiaCapa > 0 ? idMidiaCapa : this.idMidiaCapaOriginal,
      idMidiaLogotipo: Number.isFinite(idMidiaLogotipo) && idMidiaLogotipo > 0 ? idMidiaLogotipo : this.idMidiaLogotipoOriginal,
      idUsuarioMantenedor: this.isAdministrador ? valor.gestor?.idUsuario ?? null : null,
      idsConjuntoDados: this.conjuntosSelecionados.map(conjunto => conjunto.id)
    };
    return payload;
  }
  exibirErro(summary, err) {
    const mensagens = this.mensagensDoBackend(err);
    const detail = mensagens.some(m => this.isErroNomeDuplicado(m)) ? this.MSG_NOME_DUPLICADO : mensagens[0] ?? 'Tente novamente em instantes.';
    this.messageService.add({
      severity: 'error',
      summary,
      detail
    });
  }
  /** O backend pode responder { errors: [...] }, { mensagem }, { message } ou texto puro. */
  mensagensDoBackend(err) {
    const corpo = err?.error;
    return [...(Array.isArray(corpo?.errors) ? corpo.errors : []), corpo?.mensagem, corpo?.message, typeof corpo === 'string' ? corpo : null].filter(m => typeof m === 'string' && m.trim().length > 0);
  }
  /** Erro técnico que o backend devolve quando o nome já existe: "Query did not return a unique result: N results were returned". */
  isErroNomeDuplicado(mensagem) {
    return /Query did not return a unique result:\s*\d+\s*results were returned/i.test(mensagem);
  }
  voltar() {
    this.router.navigate(['/produtos']);
  }
  static {
    this.ɵfac = function InserirProdutoComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || InserirProdutoComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_0__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_9__.ElementRef), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_10__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_10__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_angular_common__WEBPACK_IMPORTED_MODULE_13__.Location), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](primeng_api__WEBPACK_IMPORTED_MODULE_14__.MessageService), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_15__.UsuarioService), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](src_app_modules_core_services_orgao_orgao_service__WEBPACK_IMPORTED_MODULE_16__.OrgaoService), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](src_app_modules_core_services_conjunto_dados_conjunto_dados_service__WEBPACK_IMPORTED_MODULE_17__.ConjuntoDadosService), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](src_app_modules_core_services_produto_produto_rascunho_service__WEBPACK_IMPORTED_MODULE_8__.ProdutoRascunhoService), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](src_app_modules_core_services_produto_produto_service__WEBPACK_IMPORTED_MODULE_18__.ProdutoService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineComponent"]({
      type: InserirProdutoComponent,
      selectors: [["app-inserir-produto"]],
      viewQuery: function InserirProdutoComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵviewQuery"](_c0, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵviewQuery"](_c1, 5);
        }
        if (rf & 2) {
          let _t;
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵloadQuery"]()) && (ctx.imagemCapaRef = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵloadQuery"]()) && (ctx.imagemLogotipoRef = _t.first);
        }
      },
      standalone: false,
      decls: 82,
      vars: 46,
      consts: [["imagemLogotipo", ""], ["imagemCapa", ""], ["position", "top-right", "styleClass", "custom-toast"], ["local", "Produtos", "textoBotao", "Ver meus produtos", 3, "fechado", "editando", 4, "ngIf"], ["local", "Produtos", "titulo", "Altera\u00E7\u00F5es salvas com sucesso", "mensagemPersonalizada", "As altera\u00E7\u00F5es do rascunho foram gravadas.", "textoBotao", "OK", "iconeBotao", "", 3, "exibirContinuarEditando", "fechado", 4, "ngIf"], ["item", "O produto", "textoBotao", "Ver meus produtos", 3, "statusPublicado", "fechado", "dispensado", 4, "ngIf"], ["item", "O produto", "titulo", "Altera\u00E7\u00F5es salvas com sucesso", "mensagemPersonalizada", "As altera\u00E7\u00F5es do produto foram gravadas.", "textoBotao", "OK", "iconeBotao", "", 3, "statusPublicado", "fechado", "dispensado", 4, "ngIf"], [1, "content"], [1, "header"], [1, "header-content"], ["aria-label", "Breadcrumb", 1, "breadcrumb"], ["routerLink", "/portal/home", "aria-label", "Ir para p\u00E1gina inicial", 1, "breadcrumb-home"], ["aria-hidden", "true", 1, "pi", "pi-home", "breadcrumb-home-icon"], [1, "breadcrumb-separator"], ["routerLink", "/produtos", 1, "breadcrumb-link"], [1, "breadcrumb-current"], [1, "title"], [1, "inserir-layout", 3, "formGroup"], [1, "inserir-layout__main"], [1, "produto-form"], [1, "form-field"], ["for", "titulo", 1, "form-label", "form-label--required"], ["pInputText", "", "id", "titulo", "formControlName", "titulo", "placeholder", "Digite o t\u00EDtulo do produto", 1, "form-input"], ["class", "form-error", 4, "ngIf"], ["class", "admin-card", 4, "ngIf"], [1, "admin-card"], [1, "admin-card__body"], [1, "admin-card__title"], [1, "admin-card__subtitle"], [1, "conjunto-add"], ["formControlName", "conjunto", "optionLabel", "infoTitulo", "optionValue", "id", "placeholder", "Digite o nome do conjunto de dados", "filterBy", "infoTitulo", "emptyFilterMessage", "Nenhum conjunto de dados encontrado", "appendTo", "body", 1, "admin-dropdown", 3, "options", "filter", "showClear", "emptyMessage"], ["type", "button", 1, "btn-primary", "btn-add", 3, "click"], [1, "pi", "pi-plus"], ["class", "conjunto-loading", "role", "status", "aria-live", "polite", 4, "ngIf"], [4, "ngIf"], ["for", "descricao", 1, "form-label", "form-label--required"], ["id", "descricao", "formControlName", "descricao", "styleClass", "form-editor", 3, "onInit"], [1, "descricao-rodape"], ["aria-live", "polite", 1, "char-counter"], [1, "inserir-layout__aside"], ["type", "button", "class", "btn-outline btn-save-aside", 3, "disabled", "title", "click", 4, "ngIf"], [1, "last-update"], [1, "aside-section"], [1, "status-options"], ["class", "status-option", 4, "ngFor", "ngForOf"], ["class", "aside-section aside-orgao", 4, "ngIf"], ["class", "aside-section", 4, "ngIf"], ["type", "color", "formControlName", "cor", "aria-label", "Cor do produto", 1, "color-input"], [1, "aside-section", "logo-section"], [3, "capaChange", "tipoMidia", "carregando", "desabilitado"], [1, "aside-section", "capa-section"], ["class", "footer-acoes", 4, "ngIf"], ["class", "modal-overlay", 3, "click", "keydown.escape", 4, "ngIf"], ["local", "Produtos", "textoBotao", "Ver meus produtos", 3, "fechado", "editando"], ["local", "Produtos", "titulo", "Altera\u00E7\u00F5es salvas com sucesso", "mensagemPersonalizada", "As altera\u00E7\u00F5es do rascunho foram gravadas.", "textoBotao", "OK", "iconeBotao", "", 3, "fechado", "exibirContinuarEditando"], ["item", "O produto", "textoBotao", "Ver meus produtos", 3, "fechado", "dispensado", "statusPublicado"], ["item", "O produto", "titulo", "Altera\u00E7\u00F5es salvas com sucesso", "mensagemPersonalizada", "As altera\u00E7\u00F5es do produto foram gravadas.", "textoBotao", "OK", "iconeBotao", "", 3, "fechado", "dispensado", "statusPublicado"], [1, "form-error"], [1, "admin-gestao-row"], [1, "admin-field"], ["for", "gestor", 1, "form-label", "form-label--required"], ["inputId", "gestor", "formControlName", "gestor", "optionLabel", "rotulo", "filterBy", "rotulo", "placeholder", "Selecionar Gestor", "emptyMessage", "Nenhum gestor encontrado", "emptyFilterMessage", "Nenhum gestor encontrado", "appendTo", "body", 1, "admin-dropdown", 3, "onChange", "options", "filter"], ["for", "orgao", 1, "form-label"], ["pInputText", "", "type", "text", "id", "orgao", "formControlName", "orgao", "placeholder", "\u00D3rg\u00E3o", 1, "form-input"], ["role", "status", "aria-live", "polite", 1, "conjunto-loading"], ["strokeWidth", "4", "animationDuration", ".8s"], [1, "conjunto-loading__texto"], ["class", "conjunto-sort", 4, "ngIf"], ["class", "conjunto-selecao", 4, "ngIf"], ["class", "conjunto-list", "cdkDropList", "", 3, "cdkDropListDropped", 4, "ngIf"], [1, "conjunto-sort"], [1, "conjunto-sort__label"], ["type", "button", 1, "conjunto-sort__btn", 3, "click"], ["aria-hidden", "true", 1, "pi", "pi-sort-alt"], [1, "conjunto-selecao"], [1, "conjunto-selecao__todos"], ["type", "checkbox", 1, "conjunto-checkbox", 3, "change", "checked", "indeterminate"], ["class", "conjunto-selecao__acoes", 4, "ngIf"], [1, "conjunto-selecao__acoes"], [1, "conjunto-selecao__contador"], ["type", "button", 1, "conjunto-selecao__limpar", 3, "click"], ["type", "button", 1, "conjunto-selecao__excluir", 3, "click"], ["aria-hidden", "true", 1, "pi", "pi-trash"], ["cdkDropList", "", 1, "conjunto-list", 3, "cdkDropListDropped"], ["class", "conjunto-item", "cdkDrag", "", "cdkDragLockAxis", "y", 3, "conjunto-item--marcado", 4, "ngFor", "ngForOf"], ["cdkDrag", "", "cdkDragLockAxis", "y", 1, "conjunto-item"], ["type", "checkbox", 1, "conjunto-checkbox", 3, "change", "checked"], ["type", "button", "cdkDragHandle", "", "aria-label", "Arrastar para reordenar", 1, "conjunto-item__drag"], [1, "conjunto-item__img", 3, "error", "src", "alt"], [1, "conjunto-item__info"], [1, "conjunto-item__meta"], ["class", "conjunto-item__access", 3, "conjunto-item__access--restrito", 4, "ngIf"], ["class", "conjunto-item__tags", 4, "ngIf"], [1, "conjunto-item__title"], [1, "conjunto-item__orgao"], ["class", "conjunto-item__update", 4, "ngIf"], ["type", "button", "aria-label", "Remover conjunto", 1, "icon-danger", 3, "click"], [1, "pi", "pi-trash"], [1, "conjunto-item__access"], ["aria-hidden", "true", 1, "pi", 3, "ngClass"], [1, "conjunto-item__tags"], [4, "ngFor", "ngForOf"], [1, "conjunto-item__update"], ["type", "button", 1, "btn-outline", "btn-save-aside", 3, "click", "disabled", "title"], [1, "status-option"], ["formControlName", "status", 3, "value", "inputId"], [1, "status-option__text", 3, "for"], [1, "status-option__label"], [1, "status-option__desc"], [1, "aside-section", "aside-orgao"], ["type", "button", 1, "section-toggle", 3, "click"], [1, "section-title"], ["class", "collapsible-content", 4, "ngIf"], [1, "collapsible-content"], [1, "aside-orgao__value"], ["for", "destaque-produto", 1, "destaque-option"], ["formControlName", "destaque", "inputId", "destaque-produto"], [1, "status-option__text"], [1, "footer-acoes"], ["type", "button", 1, "btn-publicar", 3, "click", "disabled"], ["type", "button", 1, "btn-rascunho", 3, "click", "disabled", "title"], [1, "modal-overlay", 3, "click", "keydown.escape"], ["open", "", "aria-modal", "true", "aria-labelledby", "modal-gestor-titulo", 1, "modal-publicacao"], [1, "modal-publicacao__header"], ["id", "modal-gestor-titulo", 1, "modal-publicacao__titulo"], ["type", "button", "aria-label", "Fechar", 1, "modal-publicacao__fechar", 3, "click"], [1, "pi", "pi-times"], [3, "ngSwitch"], ["class", "modal-publicacao__subtitulo", 4, "ngSwitchCase"], ["class", "modal-gestor__acoes", 4, "ngIf"], ["type", "button", "class", "modal-publicacao__btn-confirmar", 3, "click", 4, "ngIf"], [1, "modal-publicacao__subtitulo"], [1, "modal-gestor__acoes"], ["type", "button", 1, "modal-gestor__btn-secundario", 3, "click"], ["type", "button", 1, "modal-publicacao__btn-confirmar", 3, "click"], ["open", "", "aria-modal", "true", "aria-labelledby", "modal-publicacao-titulo", 1, "modal-publicacao"], ["id", "modal-publicacao-titulo", 1, "modal-publicacao__titulo"], [1, "modal-publicacao__opcoes"], [1, "modal-publicacao__opcao"], ["type", "radio", "name", "statusPublicacaoProduto", "value", "privado", 3, "ngModelChange", "ngModel"], [1, "modal-publicacao__opcao-info"], [1, "modal-publicacao__opcao-label"], [1, "modal-publicacao__opcao-desc"], ["type", "radio", "name", "statusPublicacaoProduto", "value", "publicado", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "modal-publicacao__btn-confirmar", 3, "click", "disabled"], ["class", "pi pi-spin pi-spinner", "aria-hidden", "true", 4, "ngIf"], ["aria-hidden", "true", 1, "pi", "pi-spin", "pi-spinner"]],
      template: function InserirProdutoComponent_Template(rf, ctx) {
        if (rf & 1) {
          const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](0, "p-toast", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](1, InserirProdutoComponent_app_sucesso_rascunho_1_Template, 1, 0, "app-sucesso-rascunho", 3)(2, InserirProdutoComponent_app_sucesso_rascunho_2_Template, 1, 1, "app-sucesso-rascunho", 4)(3, InserirProdutoComponent_app_sucesso_publicado_3_Template, 1, 1, "app-sucesso-publicado", 5)(4, InserirProdutoComponent_app_sucesso_publicado_4_Template, 1, 1, "app-sucesso-publicado", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](5, "div", 7)(6, "div", 8)(7, "div", 9)(8, "nav", 10)(9, "a", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](10, "i", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](11, "span", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](12, ">");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](13, "a", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](14, "Produtos");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](15, "span", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](16, ">");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](17, "span", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](18);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](19, "h1", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](20);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](21, "form", 17)(22, "div", 18)(23, "div", 19)(24, "div", 20)(25, "label", 21);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](26, "T\u00EDtulo do Produto");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](27, "input", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](28, InserirProdutoComponent_small_28_Template, 2, 1, "small", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](29, InserirProdutoComponent_div_29_Template, 16, 5, "div", 24);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](30, "div", 25)(31, "div", 26)(32, "div")(33, "p", 27);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](34, "Configura\u00E7\u00E3o de Conjunto de Dados");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](35, "p", 28);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](36, "Selecione os conjuntos de dados que far\u00E3o parte deste produto.");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](37, "div", 29);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](38, "p-dropdown", 30);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](39, "button", 31);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function InserirProdutoComponent_Template_button_click_39_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx.adicionarConjunto());
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](40, "i", 32);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](41, " Adicionar Conjunto de Dados");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](42, InserirProdutoComponent_small_42_Template, 2, 1, "small", 23)(43, InserirProdutoComponent_div_43_Template, 4, 3, "div", 33)(44, InserirProdutoComponent_ng_container_44_Template, 4, 3, "ng-container", 34);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](45, "div", 20)(46, "label", 35);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](47, "Descri\u00E7\u00E3o");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](48, "p-editor", 36);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("onInit", function InserirProdutoComponent_Template_p_editor_onInit_48_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx.onEditorDescricaoInit($event));
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](49, "div", 37);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](50, InserirProdutoComponent_small_50_Template, 2, 1, "small", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](51, "div", 38);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](52);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](53, "aside", 39);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](54, InserirProdutoComponent_button_54_Template, 2, 2, "button", 40);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](55, "span", 41);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](56);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](57, "section", 42)(58, "h3");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](59, "Status e visibilidade");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](60, "div", 43);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](61, InserirProdutoComponent_div_61_Template, 7, 5, "div", 44);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](62, InserirProdutoComponent_section_62_Template, 6, 3, "section", 45)(63, InserirProdutoComponent_section_63_Template, 10, 0, "section", 46);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](64, "section", 42)(65, "h3");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](66, "Customiza\u00E7\u00E3o de Cor");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](67, "input", 47);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](68, "section", 48)(69, "h3");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](70, "Logotipo");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](71, "app-imagem-capa", 49, 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("capaChange", function InserirProdutoComponent_Template_app_imagem_capa_capaChange_71_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx.onLogotipoChange($event));
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](73, "section", 50)(74, "h3");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](75, "Imagem de capa");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](76, "app-imagem-capa", 49, 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("capaChange", function InserirProdutoComponent_Template_app_imagem_capa_capaChange_76_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx.onCapaChange($event));
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](78, InserirProdutoComponent_footer_78_Template, 3, 2, "footer", 51)(79, InserirProdutoComponent_footer_79_Template, 5, 5, "footer", 51);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](80, InserirProdutoComponent_div_80_Template, 12, 6, "div", 52)(81, InserirProdutoComponent_div_81_Template, 27, 5, "div", 52);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.mostrarSucessoRascunho);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.mostrarSucessoAlteracoesRascunho);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.mostrarSucessoPublicado);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.mostrarSucessoAlteracoes);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](14);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx.edicaoPublicado ? "Editar Produto" : ctx.modoEdicao ? "Editar Rascunho" : "Novo Produto");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", ctx.edicaoPublicado || ctx.modoEdicao ? ctx.tituloProduto || "Editar Produto" : "Inserir Produto", " ");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("formGroup", ctx.form);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵattribute"]("aria-invalid", !!ctx.erroTitulo);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.erroTitulo);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.perfil !== null && !ctx.isGestorDeProduto);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵclassProp"]("admin-card--erro", ctx.erroConjuntos);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("options", ctx.conjuntosDisponiveis)("filter", true)("showClear", true)("emptyMessage", ctx.mensagemSemConjuntos);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.erroConjuntos);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.carregandoConjuntos);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", !ctx.carregandoConjuntos);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵclassProp"]("editor--erro", ctx.erroDescricao);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵstyleMap"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpureFunction0"](45, _c2));
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.erroDescricao);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵclassProp"]("char-counter--warning", ctx.descricaoCaracteresRestantes <= 200)("char-counter--limit", ctx.descricaoCaracteresRestantes === 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate2"](" ", ctx.descricaoCaracteres, "/", ctx.limiteDescricao, " ");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", !ctx.edicaoPublicado);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx.textoUltimaEdicao);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngForOf", ctx.opcoesStatus);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.perfil !== null && !ctx.isAdministrador);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.isAdministrador);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("tipoMidia", "L")("carregando", ctx.carregandoProduto)("desabilitado", ctx.salvando || ctx.publicando || ctx.carregandoProduto);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("tipoMidia", "C")("carregando", ctx.carregandoProduto)("desabilitado", ctx.salvando || ctx.publicando || ctx.carregandoProduto);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.edicaoPublicado);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", !ctx.edicaoPublicado);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.modalTrocaGestor);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.modalPublicacaoVisivel);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_12__.NgClass, _angular_common__WEBPACK_IMPORTED_MODULE_12__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_12__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_12__.NgSwitch, _angular_common__WEBPACK_IMPORTED_MODULE_12__.NgSwitchCase, _shared_components_alert_sucesso_sucesso_rascunho_sucesso_rascunho_component__WEBPACK_IMPORTED_MODULE_19__.SucessoRascunhoComponent, _shared_components_alert_sucesso_sucesso_publicado_sucesso_publicado_component__WEBPACK_IMPORTED_MODULE_20__.SucessoPublicadoComponent, _angular_router__WEBPACK_IMPORTED_MODULE_11__.RouterLink, _angular_forms__WEBPACK_IMPORTED_MODULE_0__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_0__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.RadioControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.FormControlName, primeng_dropdown__WEBPACK_IMPORTED_MODULE_21__.Dropdown, primeng_toast__WEBPACK_IMPORTED_MODULE_22__.Toast, primeng_progressspinner__WEBPACK_IMPORTED_MODULE_23__.ProgressSpinner, primeng_inputswitch__WEBPACK_IMPORTED_MODULE_24__.InputSwitch, primeng_inputtext__WEBPACK_IMPORTED_MODULE_25__.InputText, primeng_editor__WEBPACK_IMPORTED_MODULE_26__.Editor, primeng_radiobutton__WEBPACK_IMPORTED_MODULE_27__.RadioButton, _angular_cdk_drag_drop__WEBPACK_IMPORTED_MODULE_6__.CdkDropList, _angular_cdk_drag_drop__WEBPACK_IMPORTED_MODULE_6__.CdkDrag, _angular_cdk_drag_drop__WEBPACK_IMPORTED_MODULE_6__.CdkDragHandle, _conjunto_de_dados_components_inserir_conj_dados_imagem_capa_imagem_capa_component__WEBPACK_IMPORTED_MODULE_28__.ImagemCapaComponent],
      styles: [".content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  width: 100%;\n  color: #36434d;\n}\n\n.header[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  align-items: flex-end;\n  width: 100%;\n  background: #038e57;\n  padding-bottom: 2rem;\n}\n\n.header-content[_ngcontent-%COMP%] {\n  margin: 50px 7rem;\n  width: 100%;\n}\n\n.header[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  color: #fff;\n  font-size: 6.4rem;\n  font-weight: 700;\n  margin: 1rem 0 0;\n}\n\n.breadcrumb[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.8rem;\n  font-size: 1.6rem;\n  margin-bottom: 0.5rem;\n}\n\n.breadcrumb-home[_ngcontent-%COMP%], \n.breadcrumb-link[_ngcontent-%COMP%], \n.breadcrumb-separator[_ngcontent-%COMP%], \n.breadcrumb-current[_ngcontent-%COMP%] {\n  color: #fff;\n  text-decoration: none;\n}\n\n.breadcrumb-home[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n}\n\n.breadcrumb-home-icon[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n}\n\n.inserir-layout[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 2.4rem;\n  width: 100%;\n  padding: 0 7rem;\n  box-sizing: border-box;\n}\n\n.inserir-layout__main[_ngcontent-%COMP%] {\n  flex: 1 1 0;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n}\n\n.inserir-layout__aside[_ngcontent-%COMP%] {\n  flex: 0 0 28.8rem;\n  width: 28.8rem;\n  align-self: flex-start;\n  border-radius: 0.6rem;\n  background: #fafafa;\n  border: 0.1rem solid #d8e1e9;\n  padding: 1.4rem;\n  box-sizing: border-box;\n  margin-top: 3rem;\n}\n\n.produto-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2.4rem;\n  width: 100%;\n  padding: 3rem 0 0;\n  box-sizing: border-box;\n}\n\n.form-field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.8rem;\n}\n\n.form-label[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 500;\n  color: #36434d;\n}\n.form-label--required[_ngcontent-%COMP%]::before {\n  content: \"* \";\n  color: #c0392b;\n}\n\n.produto-form[_ngcontent-%COMP%]     .p-inputtext:enabled:hover {\n  border-color: #c5d3de !important;\n  box-shadow: none !important;\n  background: #fff !important;\n}\n.produto-form[_ngcontent-%COMP%]     .p-inputtext:enabled:focus {\n  border-color: #038e57 !important;\n  box-shadow: 0 0 0 0.2rem rgba(3, 142, 87, 0.12) !important;\n  background: #fff !important;\n}\n.produto-form[_ngcontent-%COMP%]     .p-dropdown:not(.p-disabled):hover {\n  border-color: #c5d3de !important;\n  box-shadow: none !important;\n}\n.produto-form[_ngcontent-%COMP%]     .p-dropdown:not(.p-disabled).p-focus {\n  border-color: #038e57 !important;\n  box-shadow: 0 0 0 0.2rem rgba(3, 142, 87, 0.12) !important;\n}\n\n.form-input[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 4rem;\n  padding: 0 1.2rem;\n  border: 0.1rem solid #c5d3de;\n  border-radius: 0.4rem;\n  font-size: 1.4rem;\n  color: #36434d;\n  background: #fff;\n  box-sizing: border-box;\n  transition: border-color 0.2s;\n}\n.form-input[_ngcontent-%COMP%]::placeholder {\n  color: #8c9aab;\n}\n.form-input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #038e57;\n  box-shadow: 0 0 0 0.2rem rgba(3, 142, 87, 0.12);\n}\n.form-input[_ngcontent-%COMP%]:disabled, .form-input[readonly][_ngcontent-%COMP%] {\n  background: #f5f7fa !important;\n  color: #8c9aab;\n  cursor: not-allowed;\n  border-color: #c5d3de !important;\n  box-shadow: none !important;\n}\n\n.admin-card[_ngcontent-%COMP%] {\n  border: 0.1rem solid #c5d3de;\n  border-radius: 0.6rem;\n}\n\n.admin-card__title[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  font-weight: 600;\n  color: #36434d;\n  margin: 0 0 0.4rem;\n  line-height: 1.4;\n}\n\n.admin-card__subtitle[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  color: #5a6a76;\n  margin: 0 0 1.6rem;\n  line-height: 1.4;\n}\n\n.admin-card__body[_ngcontent-%COMP%] {\n  padding: 1.6rem 2rem;\n  display: flex;\n  flex-direction: column;\n  gap: 1.6rem;\n}\n\n.admin-gestao-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1.6rem;\n  align-items: flex-start;\n}\n\n.admin-field[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 0.8rem;\n  min-width: 0;\n}\n\n.admin-dropdown[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.admin-dropdown[_ngcontent-%COMP%]     .p-dropdown {\n  width: 100%;\n  height: 4rem;\n  border-color: #c5d3de;\n  border-radius: 0.4rem;\n}\n.admin-dropdown[_ngcontent-%COMP%]     .p-dropdown:not(.p-disabled):hover, .admin-dropdown[_ngcontent-%COMP%]     .p-dropdown.p-focus {\n  border-color: #038e57;\n  box-shadow: 0 0 0 0.2rem rgba(3, 142, 87, 0.12);\n}\n.admin-dropdown[_ngcontent-%COMP%]     .p-dropdown .p-select-label {\n  font-size: 1.4rem;\n  color: #36434d;\n  padding: 0 1.2rem;\n  line-height: 4rem;\n}\n.admin-dropdown[_ngcontent-%COMP%]     .p-dropdown .p-select-dropdown {\n  color: #5a6a76;\n}\n\n.produto-form[_ngcontent-%COMP%]     .form-editor .p-editor-container, \n.produto-form[_ngcontent-%COMP%]     .form-editor.p-editor-container {\n  border: 0.1rem solid #c5d3de !important;\n  border-radius: 0.4rem;\n  overflow: hidden;\n  transition: border-color 0.2s, box-shadow 0.2s;\n}\n.produto-form[_ngcontent-%COMP%]     .form-editor .p-editor-container:focus-within, \n.produto-form[_ngcontent-%COMP%]     .form-editor.p-editor-container:focus-within {\n  border-color: #038e57 !important;\n  box-shadow: 0 0 0 0.2rem rgba(3, 142, 87, 0.12) !important;\n}\n.produto-form[_ngcontent-%COMP%]     .form-editor .p-editor-container .p-editor-toolbar, \n.produto-form[_ngcontent-%COMP%]     .form-editor.p-editor-container .p-editor-toolbar {\n  background: #f8fafb !important;\n  border: 0 !important;\n  border-bottom: 0.1rem solid #c5d3de !important;\n  padding: 0.6rem 0.8rem;\n}\n.produto-form[_ngcontent-%COMP%]     .form-editor .p-editor-container .p-editor-toolbar .ql-stroke, \n.produto-form[_ngcontent-%COMP%]     .form-editor.p-editor-container .p-editor-toolbar .ql-stroke {\n  stroke: #5a6a76;\n}\n.produto-form[_ngcontent-%COMP%]     .form-editor .p-editor-container .p-editor-toolbar .ql-fill, \n.produto-form[_ngcontent-%COMP%]     .form-editor.p-editor-container .p-editor-toolbar .ql-fill {\n  fill: #5a6a76;\n}\n.produto-form[_ngcontent-%COMP%]     .form-editor .p-editor-container .p-editor-toolbar .ql-picker-label, \n.produto-form[_ngcontent-%COMP%]     .form-editor.p-editor-container .p-editor-toolbar .ql-picker-label {\n  color: #5a6a76;\n}\n.produto-form[_ngcontent-%COMP%]     .form-editor .p-editor-container .p-editor-toolbar button:hover, \n.produto-form[_ngcontent-%COMP%]     .form-editor .p-editor-container .p-editor-toolbar button.ql-active, \n.produto-form[_ngcontent-%COMP%]     .form-editor .p-editor-container .p-editor-toolbar .ql-picker-label:hover, \n.produto-form[_ngcontent-%COMP%]     .form-editor.p-editor-container .p-editor-toolbar button:hover, \n.produto-form[_ngcontent-%COMP%]     .form-editor.p-editor-container .p-editor-toolbar button.ql-active, \n.produto-form[_ngcontent-%COMP%]     .form-editor.p-editor-container .p-editor-toolbar .ql-picker-label:hover {\n  color: #038e57 !important;\n}\n.produto-form[_ngcontent-%COMP%]     .form-editor .p-editor-container .p-editor-toolbar button:hover .ql-stroke, \n.produto-form[_ngcontent-%COMP%]     .form-editor .p-editor-container .p-editor-toolbar button.ql-active .ql-stroke, \n.produto-form[_ngcontent-%COMP%]     .form-editor .p-editor-container .p-editor-toolbar .ql-picker-label:hover .ql-stroke, \n.produto-form[_ngcontent-%COMP%]     .form-editor.p-editor-container .p-editor-toolbar button:hover .ql-stroke, \n.produto-form[_ngcontent-%COMP%]     .form-editor.p-editor-container .p-editor-toolbar button.ql-active .ql-stroke, \n.produto-form[_ngcontent-%COMP%]     .form-editor.p-editor-container .p-editor-toolbar .ql-picker-label:hover .ql-stroke {\n  stroke: #038e57 !important;\n}\n.produto-form[_ngcontent-%COMP%]     .form-editor .p-editor-container .p-editor-toolbar button:hover .ql-fill, \n.produto-form[_ngcontent-%COMP%]     .form-editor .p-editor-container .p-editor-toolbar button.ql-active .ql-fill, \n.produto-form[_ngcontent-%COMP%]     .form-editor .p-editor-container .p-editor-toolbar .ql-picker-label:hover .ql-fill, \n.produto-form[_ngcontent-%COMP%]     .form-editor.p-editor-container .p-editor-toolbar button:hover .ql-fill, \n.produto-form[_ngcontent-%COMP%]     .form-editor.p-editor-container .p-editor-toolbar button.ql-active .ql-fill, \n.produto-form[_ngcontent-%COMP%]     .form-editor.p-editor-container .p-editor-toolbar .ql-picker-label:hover .ql-fill {\n  fill: #038e57 !important;\n}\n.produto-form[_ngcontent-%COMP%]     .form-editor .p-editor-container .p-editor-content, \n.produto-form[_ngcontent-%COMP%]     .form-editor.p-editor-container .p-editor-content {\n  border: 0 !important;\n}\n.produto-form[_ngcontent-%COMP%]     .form-editor .p-editor-container .p-editor-content .ql-editor, \n.produto-form[_ngcontent-%COMP%]     .form-editor.p-editor-container .p-editor-content .ql-editor {\n  font-size: 1.4rem;\n  font-family: inherit;\n  color: #36434d;\n  line-height: 1.6;\n  padding: 1.2rem;\n}\n.produto-form[_ngcontent-%COMP%]     .form-editor .p-editor-container .p-editor-content .ql-editor.ql-blank::before, \n.produto-form[_ngcontent-%COMP%]     .form-editor.p-editor-container .p-editor-content .ql-editor.ql-blank::before {\n  font-style: normal;\n  color: #8c9aab;\n}\n.produto-form[_ngcontent-%COMP%]     .form-editor .p-editor-container .p-editor-content:hover, \n.produto-form[_ngcontent-%COMP%]     .form-editor.p-editor-container .p-editor-content:hover {\n  background: #fff !important;\n}\n\n.form-error[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  color: #c0392b;\n  margin-top: -0.4rem;\n}\n\n.descricao-rodape[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 1.2rem;\n}\n.descricao-rodape[_ngcontent-%COMP%]   .form-error[_ngcontent-%COMP%] {\n  margin-top: 0.4rem;\n}\n\n.char-counter[_ngcontent-%COMP%] {\n  margin-left: auto;\n  margin-top: 0.4rem;\n  font-size: 1.2rem;\n  color: #64748b;\n  line-height: 1.4;\n}\n\n.char-counter--warning[_ngcontent-%COMP%] {\n  color: #b45309;\n}\n\n.char-counter--limit[_ngcontent-%COMP%] {\n  color: #c0392b;\n  font-weight: 600;\n}\n\n.conjunto-add[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 1.2rem;\n  border-left: 0.3rem solid #038e57;\n  padding-left: 1.2rem;\n}\n\n.btn-primary[_ngcontent-%COMP%], \n.btn-outline[_ngcontent-%COMP%] {\n  min-height: 4rem;\n  border-radius: 0.6rem;\n  padding: 0 2rem;\n  font-size: 1.3rem;\n  cursor: pointer;\n}\n\n.btn-primary[_ngcontent-%COMP%] {\n  border: 1px solid #038e57;\n  background: #038e57;\n  color: #fff;\n}\n\n.btn-outline[_ngcontent-%COMP%] {\n  border: 1px solid #038e57;\n  background: #fff;\n  color: #038e57;\n}\n\n.btn-add[_ngcontent-%COMP%] {\n  width: 100%;\n}\n\n.conjunto-sort[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 1.6rem;\n  padding: 1.2rem 2rem;\n  border: 0.1rem solid #e1e6eb;\n  border-radius: 0.8rem;\n  background-color: #fafafa;\n}\n\n.conjunto-sort__label[_ngcontent-%COMP%] {\n  color: #36434d;\n  font-size: 1.4rem;\n  font-weight: 600;\n}\n\n.conjunto-sort__btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.6rem;\n  padding: 0.4rem 0.6rem;\n  border: 0;\n  border-radius: 0.4rem;\n  background: transparent;\n  color: #038e57;\n  font-family: inherit;\n  font-size: 1.4rem;\n  font-weight: 500;\n  cursor: pointer;\n}\n.conjunto-sort__btn[_ngcontent-%COMP%]:hover {\n  background: #e6f4ee;\n}\n.conjunto-sort__btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 0.2rem solid #038e57;\n  outline-offset: 0.2rem;\n}\n.conjunto-sort__btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n  font-weight: 700;\n}\n\n.conjunto-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin-top: 1.4rem;\n}\n\n.conjunto-item[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 2rem 2rem minmax(0, 22rem) minmax(0, 1fr) 4rem;\n  gap: 2rem;\n  align-items: center;\n  min-height: 18.2rem;\n  box-sizing: border-box;\n  padding: 1.6rem 2rem 1.6rem 1.6rem;\n  border: 0.1rem solid #e1e6eb;\n  border-radius: 0.8rem;\n  background-color: #fafafa;\n}\n.conjunto-item--marcado[_ngcontent-%COMP%] {\n  border-color: #038e57;\n  background-color: #e6f4ee;\n}\n\n.conjunto-loading[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 1.2rem;\n  padding: 3.2rem 2rem;\n}\n\n.conjunto-loading__texto[_ngcontent-%COMP%] {\n  color: #5a6a76;\n  font-size: 1.4rem;\n}\n\n.conjunto-checkbox[_ngcontent-%COMP%] {\n  justify-self: center;\n  width: 2rem;\n  height: 2rem;\n  margin: 0;\n  accent-color: #038e57;\n  cursor: pointer;\n}\n\n.conjunto-selecao[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 1.2rem;\n  padding: 1.2rem 2rem 1.2rem 1.6rem;\n  border: 0.1rem solid #e1e6eb;\n  border-radius: 0.8rem;\n  background-color: #fafafa;\n}\n\n.conjunto-selecao__todos[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 1.2rem;\n  color: #36434d;\n  font-size: 1.4rem;\n  font-weight: 500;\n  cursor: pointer;\n}\n\n.conjunto-selecao__acoes[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 2rem;\n}\n\n.conjunto-selecao__contador[_ngcontent-%COMP%] {\n  color: #038e57;\n  font-size: 1.4rem;\n  font-weight: 600;\n}\n\n.conjunto-selecao__limpar[_ngcontent-%COMP%] {\n  padding: 0;\n  border: 0;\n  background: transparent;\n  color: #36434d;\n  font-family: inherit;\n  font-size: 1.4rem;\n  cursor: pointer;\n}\n.conjunto-selecao__limpar[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n\n.conjunto-selecao__excluir[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.8rem;\n  padding: 0.8rem 1.6rem;\n  border: 0.1rem solid #e34b4b;\n  border-radius: 0.6rem;\n  background: #fff;\n  color: #e34b4b;\n  font-family: inherit;\n  font-size: 1.4rem;\n  font-weight: 600;\n  cursor: pointer;\n}\n.conjunto-selecao__excluir[_ngcontent-%COMP%]:hover {\n  background: #fdeeee;\n}\n.conjunto-selecao__excluir[_ngcontent-%COMP%]:focus-visible {\n  outline: 0.2rem solid #e34b4b;\n  outline-offset: 0.2rem;\n}\n\n.conjunto-item__drag[_ngcontent-%COMP%] {\n  justify-self: center;\n  width: 1.2rem;\n  height: 1.8rem;\n  padding: 0;\n  border: none;\n  background-color: transparent;\n  background-image: radial-gradient(circle, #36434d 0.15rem, transparent 0.16rem);\n  background-size: 0.6rem 0.6rem;\n  cursor: grab;\n}\n.conjunto-item__drag[_ngcontent-%COMP%]:active {\n  cursor: grabbing;\n}\n\n.conjunto-item.cdk-drag-preview[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  box-shadow: 0 0.8rem 2.4rem rgba(0, 0, 0, 0.12);\n}\n\n.conjunto-item.cdk-drag-placeholder[_ngcontent-%COMP%] {\n  opacity: 0.3;\n}\n\n.conjunto-item.cdk-drag-animating[_ngcontent-%COMP%], \n.conjunto-list.cdk-drop-list-dragging[_ngcontent-%COMP%]   .conjunto-item[_ngcontent-%COMP%]:not(.cdk-drag-placeholder) {\n  transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);\n}\n\n.conjunto-item__img[_ngcontent-%COMP%] {\n  display: block;\n  width: 22rem;\n  max-width: 100%;\n  height: auto;\n  aspect-ratio: 22/15;\n  object-fit: cover;\n  border-radius: 0.6rem;\n}\n\n.conjunto-item__info[_ngcontent-%COMP%] {\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0.6rem;\n}\n\n.conjunto-item__meta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 1.6rem;\n}\n\n.conjunto-item__access[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  color: #038e57;\n  font-size: 1.3rem;\n  text-transform: lowercase;\n}\n.conjunto-item__access[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n}\n.conjunto-item__access--restrito[_ngcontent-%COMP%] {\n  color: #dd4540;\n}\n\n.conjunto-item__tags[_ngcontent-%COMP%] {\n  display: inline-flex;\n  gap: 0.6rem;\n}\n\n.conjunto-item__tags[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  padding: 0.3rem 0.8rem;\n  border-radius: 1.2rem;\n  background: #e6f4ee;\n  color: #36434d;\n  font-size: 1.2rem;\n  font-weight: 600;\n  line-height: 1.2;\n}\n\n.conjunto-item__title[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #36434d;\n  font-size: 2.2rem;\n  font-weight: 600;\n  line-height: 1.3;\n  overflow-wrap: anywhere;\n}\n\n.conjunto-item__orgao[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #36434d;\n  font-size: 1.4rem;\n  font-weight: 500;\n}\n\n.conjunto-item__update[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #5a6a76;\n  font-size: 1.4rem;\n}\n.conjunto-item__update[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #36434d;\n  font-weight: 600;\n}\n\n.icon-danger[_ngcontent-%COMP%] {\n  justify-self: center;\n  border: 0;\n  background: transparent;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0;\n  color: #e34b4b;\n  cursor: pointer;\n}\n.icon-danger[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 1.8rem;\n  height: 2rem;\n  font-size: 2rem;\n  line-height: 1;\n}\n\n.btn-save-aside[_ngcontent-%COMP%] {\n  width: 100%;\n  margin-bottom: 0.8rem;\n}\n\n.last-update[_ngcontent-%COMP%] {\n  display: block;\n  text-align: center;\n  color: #777;\n  font-size: 1.1rem;\n  padding-bottom: 1.6rem;\n}\n\n.aside-section[_ngcontent-%COMP%] {\n  border-top: 1px solid #e4e8eb;\n  padding: 1.8rem 0.6rem;\n}\n\n.aside-section[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 1.2rem;\n  color: #344454;\n  font-size: 1.25rem;\n  font-weight: 500;\n}\n\n.section-toggle[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0;\n  font-family: inherit;\n  text-align: left;\n  background: transparent;\n  border: 0;\n  color: #344454;\n  cursor: pointer;\n}\n\n.section-title[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  font-weight: 500;\n}\n\n.section-toggle[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #94a3b8;\n  font-size: 1.2rem;\n}\n\n.collapsible-content[_ngcontent-%COMP%] {\n  padding: 1.2rem 0 0;\n}\n\n.status-options[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.2rem;\n}\n\n.status-option[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  cursor: pointer;\n}\n.status-option__text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.2rem;\n  cursor: pointer;\n}\n.status-option__label[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 600;\n  color: #36434d;\n  line-height: 1;\n}\n.status-option__desc[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  color: #8c9aab;\n  line-height: 1.4;\n}\n.status-option[_ngcontent-%COMP%]     .p-radiobutton {\n  margin-top: 0.1rem;\n}\n.status-option[_ngcontent-%COMP%]     .p-radiobutton .p-radiobutton-box {\n  border-color: #c5d3de;\n}\n.status-option[_ngcontent-%COMP%]     .p-radiobutton .p-radiobutton-box.p-highlight {\n  border-color: #038e57;\n}\n.status-option[_ngcontent-%COMP%]     .p-radiobutton .p-radiobutton-box.p-highlight .p-radiobutton-icon {\n  background: #038e57;\n}\n\n.aside-orgao__value[_ngcontent-%COMP%] {\n  color: #36434d;\n  font-size: 1.2rem;\n  line-height: 1.25;\n}\n\n.color-input[_ngcontent-%COMP%] {\n  width: 4.4rem;\n  height: 2.4rem;\n  padding: 0.2rem;\n  border: 1px solid #cfd8df;\n}\n\n.logo-section[_ngcontent-%COMP%], \n.capa-section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n\n.footer-acoes[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  gap: 1.2rem;\n  padding: 2.4rem 7rem;\n  width: 100%;\n  box-sizing: border-box;\n}\n\n.btn-rascunho[_ngcontent-%COMP%], \n.btn-publicar[_ngcontent-%COMP%] {\n  min-height: 4rem;\n  padding: 0 2rem;\n  border-radius: 0.6rem;\n  font-family: \"Public Sans\", sans-serif;\n  font-size: 1.7rem;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n}\n\n.btn-rascunho[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 0.1rem solid #28c76f;\n  color: #28c76f;\n}\n\n.btn-publicar[_ngcontent-%COMP%] {\n  background: #038e57;\n  border: none;\n  color: #fff;\n}\n\n.btn-rascunho[_ngcontent-%COMP%]:disabled, \n.btn-publicar[_ngcontent-%COMP%]:disabled, \n.btn-save-aside[_ngcontent-%COMP%]:disabled, \n.logo-section[_ngcontent-%COMP%]   .btn-outline[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n\n.destaque-option[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  cursor: pointer;\n}\n.destaque-option[_ngcontent-%COMP%]     .p-toggleswitch {\n  flex-shrink: 0;\n  margin-top: 0.1rem;\n}\n.destaque-option[_ngcontent-%COMP%]     .p-toggleswitch.p-toggleswitch-checked .p-toggleswitch-slider {\n  background: #038e57;\n}\n.destaque-option[_ngcontent-%COMP%]     .p-toggleswitch.p-focus .p-toggleswitch-slider {\n  box-shadow: 0 0 0 0.2rem rgba(3, 142, 87, 0.25);\n}\n\n.produto-form[_ngcontent-%COMP%]   .admin-dropdown--erro[_ngcontent-%COMP%]     .p-dropdown {\n  border-color: #c0392b !important;\n}\n\n.produto-form[_ngcontent-%COMP%]   .editor--erro[_ngcontent-%COMP%]     .p-editor-container {\n  border-color: #c0392b !important;\n}\n\n.admin-card.admin-card--erro[_ngcontent-%COMP%] {\n  border-color: #c0392b;\n}\n\n.produto-form[_ngcontent-%COMP%]   .form-input.ng-invalid.ng-dirty[_ngcontent-%COMP%] {\n  background-image: none !important;\n}\n\n@media (max-width: 1024px) {\n  .header-content[_ngcontent-%COMP%] {\n    margin: 0 4rem;\n  }\n  .inserir-layout[_ngcontent-%COMP%] {\n    flex-direction: column;\n    padding: 0 4rem;\n  }\n  .inserir-layout__main[_ngcontent-%COMP%], \n   .inserir-layout__aside[_ngcontent-%COMP%] {\n    flex: none;\n    width: 100%;\n  }\n}\n@media (max-width: 768px) {\n  .header-content[_ngcontent-%COMP%] {\n    margin: 0 2rem;\n  }\n  .header[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n    font-size: 4.8rem;\n  }\n  .admin-gestao-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    gap: 1.2rem;\n  }\n  .admin-card__body[_ngcontent-%COMP%] {\n    padding: 1.2rem 1.4rem;\n  }\n}\n@media (max-width: 600px) {\n  .header[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n    font-size: 3.2rem;\n  }\n  .conjunto-item[_ngcontent-%COMP%] {\n    grid-template-columns: 1.6rem 1.5rem minmax(0, 10rem) minmax(0, 1fr) 2.4rem;\n    gap: 1rem;\n    min-height: 0;\n    padding: 1.2rem;\n  }\n  .conjunto-item__title[_ngcontent-%COMP%] {\n    font-size: 1.6rem;\n  }\n  .conjunto-item__orgao[_ngcontent-%COMP%], \n   .conjunto-item__update[_ngcontent-%COMP%] {\n    font-size: 1.2rem;\n  }\n  .footer-acoes[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n    padding: 2.4rem 2rem;\n  }\n}", ".modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.45);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n}\n\n.modal-publicacao[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 1.2rem;\n  padding: 3.2rem 3.2rem 2.8rem;\n  width: 46rem;\n  max-width: calc(100vw - 4rem);\n  box-sizing: border-box;\n  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);\n  position: relative;\n  margin: 0;\n  border: none;\n  color: inherit;\n}\n.modal-publicacao__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 1.6rem;\n  margin-bottom: 1.2rem;\n}\n.modal-publicacao__titulo[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  font-weight: 700;\n  color: #1a2935;\n  margin: 0;\n  line-height: 1.3;\n}\n.modal-publicacao__fechar[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  cursor: pointer;\n  color: #666;\n  padding: 0.4rem;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  transition: color 0.2s;\n}\n.modal-publicacao__fechar[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n}\n.modal-publicacao__fechar[_ngcontent-%COMP%]:hover {\n  color: #1a2935;\n}\n.modal-publicacao__subtitulo[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  color: #4a5568;\n  margin: 0 0 2.4rem;\n}\n.modal-publicacao__opcoes[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  gap: 1.6rem;\n  margin-bottom: 2.8rem;\n}\n.modal-publicacao__opcao[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  cursor: pointer;\n}\n.modal-publicacao__opcao[_ngcontent-%COMP%]   input[type=radio][_ngcontent-%COMP%] {\n  margin-top: 0.3rem;\n  width: 1.8rem;\n  height: 1.8rem;\n  flex-shrink: 0;\n  accent-color: #038e57;\n  cursor: pointer;\n}\n.modal-publicacao__opcao-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.2rem;\n}\n.modal-publicacao__opcao-label[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n  font-weight: 600;\n  color: #1a2935;\n}\n.modal-publicacao__opcao-desc[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n  color: #718096;\n}\n.modal-publicacao__btn-confirmar[_ngcontent-%COMP%] {\n  width: 100%;\n  background: #038e57;\n  color: #fff;\n  border: none;\n  border-radius: 0.8rem;\n  padding: 1.4rem 2rem;\n  font-family: inherit;\n  font-size: 1.5rem;\n  font-weight: 600;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.6rem;\n  transition: background 0.2s, opacity 0.2s;\n}\n.modal-publicacao__btn-confirmar[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #026e44;\n}\n.modal-publicacao__btn-confirmar[_ngcontent-%COMP%]:disabled {\n  opacity: 0.65;\n  cursor: not-allowed;\n}\n\n.modal-gestor__acoes[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1.2rem;\n}\n.modal-gestor__acoes[_ngcontent-%COMP%]    > *[_ngcontent-%COMP%] {\n  flex: 1;\n}\n\n.modal-gestor__btn-secundario[_ngcontent-%COMP%] {\n  background: #fff;\n  color: #038e57;\n  border: 1px solid #038e57;\n  border-radius: 0.8rem;\n  padding: 1.4rem 2rem;\n  font-family: inherit;\n  font-size: 1.5rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 0.2s;\n}\n.modal-gestor__btn-secundario[_ngcontent-%COMP%]:hover {\n  background: #f0faf5;\n}\n\n@media (max-width: 600px) {\n  .modal-publicacao__opcoes[_ngcontent-%COMP%], \n   .modal-gestor__acoes[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n}"]
    });
  }
}

/***/ },

/***/ 19998
/*!*****************************************************************************************************************************!*\
  !*** ./src/app/pages/produtos/components/produtos/modal/confirmar-exclusao-produto/confirmar-exclusao-produto.component.ts ***!
  \*****************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ConfirmarExclusaoProdutoComponent: () => (/* binding */ ConfirmarExclusaoProdutoComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ 16213);



function ConfirmarExclusaoProdutoComponent_strong_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "strong", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"]("\"", ctx_r0.nomeProduto, "\"");
  }
}
function ConfirmarExclusaoProdutoComponent_i_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "i", 14);
  }
}
class ConfirmarExclusaoProdutoComponent {
  constructor() {
    this.tipo = 'publicado';
    this.nomeProduto = '';
    this.isExcluindo = false;
    this.confirmado = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
    this.cancelado = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
  }
  get titulo() {
    return this.tipo === 'rascunho' ? 'Excluir Rascunho' : 'Deseja Excluir Produto?';
  }
  get mensagemPrefixo() {
    return this.tipo === 'rascunho' ? 'Tem certeza que deseja excluir o rascunho' : 'Tem certeza que deseja excluir o produto';
  }
  onEscape() {
    this.onCancelar();
  }
  onConfirmar() {
    if (this.isExcluindo) {
      return;
    }
    this.confirmado.emit();
  }
  onCancelar() {
    if (this.isExcluindo) {
      return;
    }
    this.cancelado.emit();
  }
  static {
    this.ɵfac = function ConfirmarExclusaoProdutoComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ConfirmarExclusaoProdutoComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: ConfirmarExclusaoProdutoComponent,
      selectors: [["app-confirmar-exclusao-produto"]],
      hostBindings: function ConfirmarExclusaoProdutoComponent_HostBindings(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("keydown.escape", function ConfirmarExclusaoProdutoComponent_keydown_escape_HostBindingHandler() {
            return ctx.onEscape();
          }, false, _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresolveDocument"]);
        }
      },
      inputs: {
        tipo: "tipo",
        nomeProduto: "nomeProduto",
        isExcluindo: "isExcluindo"
      },
      outputs: {
        confirmado: "confirmado",
        cancelado: "cancelado"
      },
      standalone: false,
      decls: 18,
      vars: 8,
      consts: [[1, "overlay"], ["open", "", "aria-modal", "true", "aria-labelledby", "dialog-titulo-produto", 1, "dialog"], [1, "dialog-header"], ["id", "dialog-titulo-produto", 1, "dialog-titulo"], ["type", "button", "aria-label", "Fechar", 1, "dialog-fechar", 3, "click", "disabled"], ["aria-hidden", "true", 1, "pi", "pi-times-circle"], [1, "dialog-divisor"], [1, "dialog-mensagem"], ["class", "dialog-nome-conjunto", 4, "ngIf"], [1, "dialog-footer"], ["type", "button", 1, "btn-cancelar", 3, "click", "disabled"], ["type", "button", 1, "btn-confirmar", 3, "click", "disabled"], ["class", "pi pi-spin pi-spinner btn-confirmar__spinner", "aria-hidden", "true", 4, "ngIf"], [1, "dialog-nome-conjunto"], ["aria-hidden", "true", 1, "pi", "pi-spin", "pi-spinner", "btn-confirmar__spinner"]],
      template: function ConfirmarExclusaoProdutoComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0)(1, "dialog", 1)(2, "div", 2)(3, "h2", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "button", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ConfirmarExclusaoProdutoComponent_Template_button_click_5_listener() {
            return ctx.onCancelar();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](6, "i", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](7, "hr", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](8, "p", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](9);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](10, ConfirmarExclusaoProdutoComponent_strong_10_Template, 2, 1, "strong", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](11, "? ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](12, "div", 9)(13, "button", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ConfirmarExclusaoProdutoComponent_Template_button_click_13_listener() {
            return ctx.onCancelar();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](14, " Cancelar ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](15, "button", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ConfirmarExclusaoProdutoComponent_Template_button_click_15_listener() {
            return ctx.onConfirmar();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](16, ConfirmarExclusaoProdutoComponent_i_16_Template, 1, 0, "i", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](17);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.titulo);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("disabled", ctx.isExcluindo);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", ctx.mensagemPrefixo, " ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.nomeProduto);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("disabled", ctx.isExcluindo);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("disabled", ctx.isExcluindo);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.isExcluindo);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", ctx.isExcluindo ? "Excluindo..." : "Sim, estou ciente", " ");
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_1__.NgIf],
      styles: [".overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.45);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n}\n\n.dialog[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 12px;\n  padding: 28px 32px;\n  width: 100%;\n  max-width: 440px;\n  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);\n  position: relative;\n  margin: 0;\n  border: 0;\n  box-sizing: border-box;\n  color: inherit;\n}\n.dialog-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 16px;\n}\n.dialog-titulo[_ngcontent-%COMP%] {\n  font-size: 2.2rem;\n  font-weight: 700;\n  color: #1a1a1a;\n  margin: 0;\n}\n.dialog-fechar[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  cursor: pointer;\n  padding: 0;\n  color: #555;\n  line-height: 1;\n}\n.dialog-fechar[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n}\n.dialog-fechar[_ngcontent-%COMP%]:hover {\n  color: #1a1a1a;\n}\n.dialog-divisor[_ngcontent-%COMP%] {\n  border: none;\n  border-top: 1px solid #e5e7eb;\n  margin: 0 0 24px;\n}\n.dialog-mensagem[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n  color: #374151;\n  margin: 0 0 32px;\n  line-height: 1.6;\n}\n.dialog-nome-conjunto[_ngcontent-%COMP%] {\n  color: #18181b;\n  font-weight: 700;\n}\n.dialog-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n}\n\n.btn-cancelar[_ngcontent-%COMP%] {\n  padding: 10px 24px;\n  border: 1px solid #038E57;\n  border-radius: 4px;\n  background: #fff;\n  color: #038E57;\n  font-family: Inter;\n  font-size: 1.6rem;\n  font-weight: 500;\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.btn-cancelar[_ngcontent-%COMP%]:hover {\n  background: #f3f4f6;\n}\n\n.btn-confirmar[_ngcontent-%COMP%] {\n  padding: 10px 24px;\n  border: 1px;\n  border-radius: 4px;\n  background: #038E57;\n  color: #fff;\n  font-family: Inter;\n  font-size: 1.6rem;\n  font-weight: 500;\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.btn-confirmar[_ngcontent-%COMP%]:hover {\n  background: #15803d;\n}\n\n.btn-confirmar__spinner[_ngcontent-%COMP%] {\n  margin-right: 0.6rem;\n}"]
    });
  }
}

/***/ },

/***/ 62892
/*!*******************************************************************************************************************!*\
  !*** ./src/app/pages/produtos/components/produtos/modal/detalhe-produto-modal/detalhe-produto-modal.component.ts ***!
  \*******************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DetalheProdutoModalComponent: () => (/* binding */ DetalheProdutoModalComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var primeng_dynamicdialog__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! primeng/dynamicdialog */ 32100);
/* harmony import */ var src_app_modules_core_services_produto_produto_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/modules/core/services/produto/produto.service */ 20601);
/* harmony import */ var src_app_modules_core_services_produto_produto_rascunho_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/modules/core/services/produto/produto-rascunho.service */ 28061);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! primeng/button */ 81141);
/* harmony import */ var primeng_progressspinner__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! primeng/progressspinner */ 7515);







function DetalheProdutoModalComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](1, "p-progressSpinner");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "Carregando detalhes do produto...");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
  }
}
function DetalheProdutoModalComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](1, "i", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "N\u00E3o foi poss\u00EDvel carregar os detalhes do produto.");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "button", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function DetalheProdutoModalComponent_div_2_Template_button_click_4_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r1.carregarDetalhe());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "button", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function DetalheProdutoModalComponent_div_2_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r1.fechar());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
  }
}
function DetalheProdutoModalComponent_ng_container_3_img_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "img", 22);
  }
  if (rf & 2) {
    const item_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]().ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("src", item_r4.midiaCapa.url, _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsanitizeUrl"])("alt", "Capa do produto " + item_r4.nomeProdutoColecao);
  }
}
function DetalheProdutoModalComponent_ng_container_3_img_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "img", 23);
  }
  if (rf & 2) {
    const item_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]().ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("src", item_r4.midiaLogotipo.url, _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsanitizeUrl"])("alt", "Logotipo do produto " + item_r4.nomeProdutoColecao);
  }
}
function DetalheProdutoModalComponent_ng_container_3_section_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "section", 24)(1, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](2, "Descri\u00E7\u00E3o");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](3, "div", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]().ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("innerHTML", item_r4.infoDescricao, _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsanitizeHtml"]);
  }
}
function DetalheProdutoModalComponent_ng_container_3_p_52_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1, "Nenhum conjunto de dados vinculado.");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
}
function DetalheProdutoModalComponent_ng_container_3_ul_53_li_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "li")(1, "span", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "div")(4, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "small");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const conjunto_r5 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](conjunto_r5.numeroOrdem);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](conjunto_r5.titulo || conjunto_r5.nome);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](conjunto_r5.nomeOrgao);
  }
}
function DetalheProdutoModalComponent_ng_container_3_ul_53_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "ul");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](1, DetalheProdutoModalComponent_ng_container_3_ul_53_li_1_Template, 8, 3, "li", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]().ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngForOf", item_r4.conjuntosDados);
  }
}
function DetalheProdutoModalComponent_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "header", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](2, DetalheProdutoModalComponent_ng_container_3_img_2_Template, 1, 2, "img", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](4, DetalheProdutoModalComponent_ng_container_3_img_4_Template, 1, 2, "img", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "div")(6, "span", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](8, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](10, "span", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](12, "main", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](13, DetalheProdutoModalComponent_ng_container_3_section_13_Template, 4, 1, "section", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](14, "section", 17)(15, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](16, "Informa\u00E7\u00F5es do produto");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](17, "dl")(18, "div")(19, "dt");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](20, "Destaque");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](21, "dd");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](22);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](23, "div")(24, "dt");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](25, "Cor");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](26, "dd", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](27, "span", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](28);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](29, "div")(30, "dt");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](31, "Criado por");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](32, "dd");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](33);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](34, "div")(35, "dt");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](36, "Mantenedor");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](37, "dd");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](38);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](39, "div")(40, "dt");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](41, "Criado em");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](42, "dd");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](43);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](44, "div")(45, "dt");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](46, "Atualizado em");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](47, "dd");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](48);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](49, "section", 20)(50, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](51);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](52, DetalheProdutoModalComponent_ng_container_3_p_52_Template, 2, 0, "p", 3)(53, DetalheProdutoModalComponent_ng_container_3_ul_53_Template, 2, 1, "ul", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](54, "footer", 21)(55, "button", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function DetalheProdutoModalComponent_ng_container_3_Template_button_click_55_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r1.fechar());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const item_r4 = ctx.ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", item_r4.midiaCapa == null ? null : item_r4.midiaCapa.url);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", item_r4.midiaLogotipo == null ? null : item_r4.midiaLogotipo.url);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate2"]("", item_r4.orgao == null ? null : item_r4.orgao.sigla, "", (item_r4.orgao == null ? null : item_r4.orgao.nome) ? " - " + item_r4.orgao.nome : "", "");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](item_r4.nomeProdutoColecao);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](item_r4.statPublicacao);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", item_r4.infoDescricao);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](item_r4.indiDestaque === "SIM" ? "Sim" : "N\u00E3o");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵstyleProp"]("background-color", "#" + item_r4.infoCor);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", item_r4.infoCor ? "#" + item_r4.infoCor : "N\u00E3o informada", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"]((item_r4.usuarioCriador == null ? null : item_r4.usuarioCriador.nome) || "N\u00E3o informado");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"]((item_r4.usuarioMantenedor == null ? null : item_r4.usuarioMantenedor.nome) || "N\u00E3o informado");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](item_r4.dataCriacaoProduto || item_r4.dataCriacaoRascunho || "N\u00E3o informado");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](item_r4.dataAtualizacaoProduto || item_r4.dataAtualizacaoRascunho || "N\u00E3o informado");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"]("Conjuntos de dados (", (item_r4.conjuntosDados == null ? null : item_r4.conjuntosDados.length) || 0, ")");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", !(item_r4.conjuntosDados == null ? null : item_r4.conjuntosDados.length));
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", item_r4.conjuntosDados == null ? null : item_r4.conjuntosDados.length);
  }
}
class DetalheProdutoModalComponent {
  constructor(ref, config, produtoService, produtoRascunhoService) {
    this.ref = ref;
    this.config = config;
    this.produtoService = produtoService;
    this.produtoRascunhoService = produtoRascunhoService;
    this.produto = null;
    this.carregando = false;
    this.erro = false;
    this.idProduto = Number(this.config.data?.idProduto);
    this.rascunho = this.config.data?.rascunho === true;
  }
  ngOnInit() {
    this.carregarDetalhe();
  }
  carregarDetalhe() {
    if (!Number.isInteger(this.idProduto) || this.idProduto <= 0) {
      this.erro = true;
      return;
    }
    this.carregando = true;
    this.erro = false;
    const detalhe$ = this.rascunho ? this.produtoRascunhoService.detalhar(this.idProduto) : this.produtoService.detalhar(this.idProduto);
    detalhe$.subscribe({
      next: produto => {
        this.produto = produto;
        this.carregando = false;
      },
      error: () => {
        this.produto = null;
        this.carregando = false;
        this.erro = true;
      }
    });
  }
  fechar() {
    this.ref.close(null);
  }
  static {
    this.ɵfac = function DetalheProdutoModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || DetalheProdutoModalComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](primeng_dynamicdialog__WEBPACK_IMPORTED_MODULE_1__.DynamicDialogRef), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](primeng_dynamicdialog__WEBPACK_IMPORTED_MODULE_1__.DynamicDialogConfig), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_modules_core_services_produto_produto_service__WEBPACK_IMPORTED_MODULE_2__.ProdutoService), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_modules_core_services_produto_produto_rascunho_service__WEBPACK_IMPORTED_MODULE_3__.ProdutoRascunhoService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: DetalheProdutoModalComponent,
      selectors: [["app-detalhe-produto-modal"]],
      standalone: false,
      decls: 4,
      vars: 3,
      consts: [[1, "detalhe-produto"], ["class", "loading", "role", "status", 4, "ngIf"], ["class", "erro", "role", "alert", 4, "ngIf"], [4, "ngIf"], ["role", "status", 1, "loading"], ["role", "alert", 1, "erro"], ["aria-hidden", "true", 1, "pi", "pi-exclamation-circle"], ["pButton", "", "type", "button", "label", "Tentar novamente", 3, "click"], ["pButton", "", "type", "button", "label", "Fechar", 1, "p-button-outlined", 3, "click"], [1, "header-modal"], ["class", "capa", 3, "src", "alt", 4, "ngIf"], [1, "titulo"], ["class", "logotipo", 3, "src", "alt", 4, "ngIf"], [1, "orgao"], [1, "status"], [1, "content"], ["class", "descricao", 4, "ngIf"], [1, "informacoes"], [1, "cor"], ["aria-hidden", "true"], [1, "conjuntos"], [1, "actions"], [1, "capa", 3, "src", "alt"], [1, "logotipo", 3, "src", "alt"], [1, "descricao"], [3, "innerHTML"], [4, "ngFor", "ngForOf"], [1, "ordem"]],
      template: function DetalheProdutoModalComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](1, DetalheProdutoModalComponent_div_1_Template, 4, 0, "div", 1)(2, DetalheProdutoModalComponent_div_2_Template, 6, 0, "div", 2)(3, DetalheProdutoModalComponent_ng_container_3_Template, 56, 18, "ng-container", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.carregando);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", !ctx.carregando && ctx.erro);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", !ctx.carregando && ctx.produto);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_4__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_4__.NgIf, primeng_button__WEBPACK_IMPORTED_MODULE_5__.ButtonDirective, primeng_progressspinner__WEBPACK_IMPORTED_MODULE_6__.ProgressSpinner],
      styles: [".detalhe-produto[_ngcontent-%COMP%] {\n  color: #36434d;\n  background: #fff;\n  font-family: Inter, sans-serif;\n}\n.detalhe-produto[_ngcontent-%COMP%]   .header-modal[_ngcontent-%COMP%]   .capa[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 28rem;\n  object-fit: cover;\n  background: #f2f5f8;\n}\n.detalhe-produto[_ngcontent-%COMP%]   .header-modal[_ngcontent-%COMP%]   .titulo[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1.2rem;\n  padding: 2rem 2.4rem;\n  border-bottom: 1px solid #d8e1e9;\n}\n.detalhe-produto[_ngcontent-%COMP%]   .header-modal[_ngcontent-%COMP%]   .logotipo[_ngcontent-%COMP%] {\n  width: 5.6rem;\n  height: 5.6rem;\n  object-fit: cover;\n  border-radius: 0.4rem;\n}\n.detalhe-produto[_ngcontent-%COMP%]   .header-modal[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0.4rem 0 0;\n  color: #36434d;\n  font-size: 2rem;\n}\n.detalhe-produto[_ngcontent-%COMP%]   .header-modal[_ngcontent-%COMP%]   .orgao[_ngcontent-%COMP%] {\n  color: #038e57;\n  font-size: 1.2rem;\n  font-weight: 600;\n}\n.detalhe-produto[_ngcontent-%COMP%]   .header-modal[_ngcontent-%COMP%]   .status[_ngcontent-%COMP%] {\n  margin-left: auto;\n  padding: 0.5rem 1rem;\n  border-radius: 2rem;\n  background: #e6f4ee;\n  color: #038e57;\n  font-size: 1.2rem;\n  font-weight: 600;\n}\n.detalhe-produto[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%] {\n  max-height: 55vh;\n  overflow-y: auto;\n  padding: 0 2.4rem;\n}\n.detalhe-produto[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   section[_ngcontent-%COMP%] {\n  padding: 1.6rem 0;\n  border-bottom: 1px solid #e7edf1;\n}\n.detalhe-produto[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 1rem;\n  color: #006b45;\n  font-size: 1.5rem;\n}\n.detalhe-produto[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   .descricao[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  line-height: 1.6;\n}\n.detalhe-produto[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   dl[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 1.2rem;\n  margin: 0;\n}\n.detalhe-produto[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] {\n  margin-bottom: 0.3rem;\n  color: #687782;\n  font-size: 1.2rem;\n}\n.detalhe-produto[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.4rem;\n  font-weight: 500;\n}\n.detalhe-produto[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   .cor[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.6rem;\n}\n.detalhe-produto[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   .cor[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  width: 1.6rem;\n  height: 1.6rem;\n  border: 1px solid #d8e1e9;\n  border-radius: 50%;\n}\n.detalhe-produto[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 0.8rem;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n.detalhe-produto[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  padding: 1rem;\n  border-radius: 0.5rem;\n  background: #f6f8fa;\n}\n.detalhe-produto[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   .ordem[_ngcontent-%COMP%] {\n  display: grid;\n  width: 2.8rem;\n  height: 2.8rem;\n  place-items: center;\n  border-radius: 50%;\n  background: #e6f4ee;\n  color: #038e57;\n  font-weight: 700;\n}\n.detalhe-produto[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 0.3rem;\n}\n.detalhe-produto[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #687782;\n  font-size: 1.2rem;\n}\n.detalhe-produto[_ngcontent-%COMP%]   .actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  padding: 1.4rem 2.4rem;\n}\n.detalhe-produto[_ngcontent-%COMP%]   .loading[_ngcontent-%COMP%], \n.detalhe-produto[_ngcontent-%COMP%]   .erro[_ngcontent-%COMP%] {\n  display: flex;\n  min-height: 24rem;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 1rem;\n  padding: 2rem;\n  text-align: center;\n  font-size: 1.4rem;\n}\n.detalhe-produto[_ngcontent-%COMP%]   .erro[_ngcontent-%COMP%] {\n  color: #b42318;\n}\n\n@media (max-width: 600px) {\n  .detalhe-produto[_ngcontent-%COMP%]   .header-modal[_ngcontent-%COMP%]   .capa[_ngcontent-%COMP%] {\n    height: 18rem;\n  }\n  .detalhe-produto[_ngcontent-%COMP%]   .header-modal[_ngcontent-%COMP%]   .titulo[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n    padding: 1.6rem;\n  }\n  .detalhe-produto[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%] {\n    padding: 0 1.6rem;\n  }\n  .detalhe-produto[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]   dl[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .detalhe-produto[_ngcontent-%COMP%]   .actions[_ngcontent-%COMP%] {\n    padding: 1.2rem 1.6rem;\n  }\n}"]
    });
  }
}

/***/ },

/***/ 18557
/*!**************************************************************************!*\
  !*** ./src/app/pages/produtos/components/produtos/produtos.component.ts ***!
  \**************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ProdutosComponent: () => (/* binding */ ProdutosComponent)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 18530);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 27468);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 19724);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 7673);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs */ 56173);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs */ 99437);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs */ 70274);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs */ 96354);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! rxjs */ 25558);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! rxjs */ 96697);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! rxjs */ 56977);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! rxjs */ 56594);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var primeng_api__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! primeng/api */ 5779);
/* harmony import */ var src_app_modules_core_services_produto_produto_service__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! src/app/modules/core/services/produto/produto.service */ 20601);
/* harmony import */ var src_app_modules_core_services_produto_produto_rascunho_service__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! src/app/modules/core/services/produto/produto-rascunho.service */ 28061);
/* harmony import */ var src_app_modules_core_services_conjunto_dados_conjunto_dados_regras_service__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! src/app/modules/core/services/conjunto-dados/conjunto-dados-regras-service */ 40253);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @angular/router */ 83087);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var primeng_dropdown__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! primeng/dropdown */ 88150);
/* harmony import */ var primeng_toast__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! primeng/toast */ 69998);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! primeng/button */ 81141);
/* harmony import */ var primeng_dialog__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! primeng/dialog */ 86781);
/* harmony import */ var _modal_confirmar_exclusao_produto_confirmar_exclusao_produto_component__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ./modal/confirmar-exclusao-produto/confirmar-exclusao-produto.component */ 19998);














const _c0 = () => ({
  width: "42rem"
});
const _c1 = () => [1, 2, 3, 4, 5, 6];
const _c2 = (a0, a1, a2, a3) => ({
  total: a0,
  atual: a1,
  totalPaginas: a2,
  paginas: a3,
  secao: "rascunhos",
  rotulo: "Pagina\u00E7\u00E3o Rascunhos"
});
const _c3 = a0 => ({
  $implicit: a0
});
const _c4 = (a0, a1, a2, a3) => ({
  total: a0,
  atual: a1,
  totalPaginas: a2,
  paginas: a3,
  secao: "publicados",
  rotulo: "Pagina\u00E7\u00E3o Publicados"
});
function ProdutosComponent_div_2_button_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "button", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("click", function ProdutosComponent_div_2_button_6_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r3);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](ctx_r3.limparPesquisa());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](1, "svg", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](2, "line", 35)(3, "line", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
  }
}
function ProdutosComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "div", 18)(1, "div", 19)(2, "div", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](3, "svg", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](4, "path", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](5, "input", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("keydown.enter", function ProdutosComponent_div_2_Template_input_keydown_enter_5_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"]($event.preventDefault());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](6, ProdutosComponent_div_2_button_6_Template, 4, 0, "button", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](7, "div", 25)(8, "button", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("click", function ProdutosComponent_div_2_Template_button_click_8_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r2);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](ctx_r3.inserirProduto());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](9, " Inserir um Produto ");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](10, "div", 27)(11, "button", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("click", function ProdutosComponent_div_2_Template_button_click_11_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r2);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](ctx_r3.setViewMode("grid"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](12, "svg", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](13, "path", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](14, "button", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("click", function ProdutosComponent_div_2_Template_button_click_14_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r2);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](ctx_r3.setViewMode("list"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](15, "svg", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](16, "path", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()()()()();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", (tmp_3_0 = ctx_r3.form.get("pesquisa")) == null ? null : tmp_3_0.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵclassProp"]("view-toggle__btn--active", ctx_r3.viewMode === "grid");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵattribute"]("aria-pressed", ctx_r3.viewMode === "grid");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵclassProp"]("view-toggle__btn--active", ctx_r3.viewMode === "list");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵattribute"]("aria-pressed", ctx_r3.viewMode === "list");
  }
}
function ProdutosComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "div", 37)(1, "span", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](2, "Filtros de pesquisa");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](3, "div", 39)(4, "div", 40)(5, "label", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](6, "\u00D3rg\u00E3o");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](7, "p-dropdown", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](8, "div", 40)(9, "label", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](10, "Gestor Respons\u00E1vel");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](11, "p-dropdown", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("options", ctx_r3.orgaos)("filter", true)("showClear", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("options", ctx_r3.gestores)("filter", true)("showClear", true);
  }
}
function ProdutosComponent_ng_container_4_div_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "div", 51)(1, "div", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](2, "div", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](3, "div", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](4, "div", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](5, "div", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](6, "div", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](7, "div", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](8, "div", 59)(9, "div", 60)(10, "div", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
  }
}
function ProdutosComponent_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](1, "output", 45)(2, "div", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](3, "div", 47)(4, "div", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](5, "div", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](6, ProdutosComponent_ng_container_4_div_6_Template, 11, 0, "div", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngForOf", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpureFunction0"](1, _c1));
  }
}
function ProdutosComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "div", 62)(1, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](2, "N\u00E3o foi poss\u00EDvel carregar os produtos.");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](3, "button", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("click", function ProdutosComponent_div_5_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r5);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](ctx_r3.obterPaginacao());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](4, "Tentar novamente");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
  }
}
function ProdutosComponent_div_6_section_1_article_8_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainer"](0);
  }
}
function ProdutosComponent_div_6_section_1_article_8_p_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "p", 84);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const produto_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](produto_r7.orgao);
  }
}
function ProdutosComponent_div_6_section_1_article_8_ng_container_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](1, " - por ");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](2, "span", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](4, "titlecase");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const produto_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](4, 1, produto_r7.autor));
  }
}
function ProdutosComponent_div_6_section_1_article_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "article", 75)(1, "div", 76)(2, "img", 77);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("error", function ProdutosComponent_div_6_section_1_article_8_Template_img_error_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r6);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](ctx_r3.onImagemError($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](3, ProdutosComponent_div_6_section_1_article_8_ng_container_3_Template, 1, 0, "ng-container", 74);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](4, "div", 78)(5, "span", 79);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](6, "Rascunho");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](7, "h3", 80);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](8, " Rascunho: ");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](9, "span", 81);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](11, ProdutosComponent_div_6_section_1_article_8_p_11_Template, 2, 1, "p", 82);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](12, "p", 83);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](14, ProdutosComponent_div_6_section_1_article_8_ng_container_14_Template, 5, 3, "ng-container", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const produto_r7 = ctx.$implicit;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](3);
    const overlayAcoes_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵreference"](19);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("src", ctx_r3.getImagemUrl(produto_r7), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵsanitizeUrl"])("alt", produto_r7.nome);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngTemplateOutlet", overlayAcoes_r8)("ngTemplateOutletContext", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpureFunction1"](8, _c3, produto_r7));
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](produto_r7.nome);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", produto_r7.orgao);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate1"](" Criado em ", ctx_r3.formatarData(produto_r7.dataCriacao), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", produto_r7.autor);
  }
}
function ProdutosComponent_div_6_section_1_ng_container_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainer"](0);
  }
}
function ProdutosComponent_div_6_section_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "section", 67)(1, "div", 68)(2, "h2", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](3, " Rascunhos ");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](4, "span", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](6, "hr", 71);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](7, "div", 72);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](8, ProdutosComponent_div_6_section_1_article_8_Template, 15, 10, "article", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](9, ProdutosComponent_div_6_section_1_ng_container_9_Template, 1, 0, "ng-container", 74);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2);
    const paginacao_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵreference"](21);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate1"]("(", ctx_r3.rascunhos.length, ")");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵclassProp"]("produtos-grid--lista", ctx_r3.viewMode === "list");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngForOf", ctx_r3.rascunhosPaginados)("ngForTrackBy", ctx_r3.trackById);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngTemplateOutlet", paginacao_r9)("ngTemplateOutletContext", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpureFunction4"](7, _c2, ctx_r3.rascunhos.length, ctx_r3.currentPageRascunhos, ctx_r3.totalPagesRascunhos, ctx_r3.paginasVisiveisRascunhos));
  }
}
function ProdutosComponent_div_6_section_2_article_8_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainer"](0);
  }
}
function ProdutosComponent_div_6_section_2_article_8_p_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "p", 84);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const produto_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](produto_r11.orgao);
  }
}
function ProdutosComponent_div_6_section_2_article_8_ng_container_21_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](1, " - por ");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](2, "strong", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](4, "titlecase");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const produto_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](4, 1, produto_r11.autor));
  }
}
function ProdutosComponent_div_6_section_2_article_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "article", 75)(1, "div", 76)(2, "img", 77);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("error", function ProdutosComponent_div_6_section_2_article_8_Template_img_error_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r10);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](ctx_r3.onImagemError($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](3, ProdutosComponent_div_6_section_2_article_8_ng_container_3_Template, 1, 0, "ng-container", 74);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](4, "div", 87)(5, "div", 88)(6, "div", 89)(7, "span", 90);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](9, "div", 91)(10, "span", 92);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](11, "i", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](13, "span", 92);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](14, "i", 94);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](16, "h3", 95);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](18, ProdutosComponent_div_6_section_2_article_8_p_18_Template, 2, 1, "p", 82);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](19, "p", 83);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](20);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](21, ProdutosComponent_div_6_section_2_article_8_ng_container_21_Template, 5, 3, "ng-container", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const produto_r11 = ctx.$implicit;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](3);
    const overlayAcoes_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵreference"](19);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("src", ctx_r3.getImagemUrl(produto_r11), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵsanitizeUrl"])("alt", produto_r11.nome);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngTemplateOutlet", overlayAcoes_r8)("ngTemplateOutletContext", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpureFunction1"](15, _c3, produto_r11));
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate2"](" ", produto_r11.quantidadeConjuntos, " ", produto_r11.quantidadeConjuntos === 1 ? "Conjunto" : "Conjuntos", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵattribute"]("aria-label", produto_r11.curtidas + " curtidas");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate1"](" ", ctx_r3.formatarNumero(produto_r11.curtidas), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵattribute"]("aria-label", produto_r11.visualizacoes + " visualiza\u00E7\u00F5es");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate1"](" ", ctx_r3.formatarNumero(produto_r11.visualizacoes), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](produto_r11.nome);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", produto_r11.orgao);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate2"](" ", produto_r11.dataAtualizacao ? "Atualizado em" : "Criado em", " ", ctx_r3.formatarData(produto_r11.dataAtualizacao || produto_r11.dataCriacao), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", produto_r11.autor);
  }
}
function ProdutosComponent_div_6_section_2_ng_container_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainer"](0);
  }
}
function ProdutosComponent_div_6_section_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "section", 86)(1, "div", 68)(2, "h2", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](3, " Publicados ");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](4, "span", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](6, "hr", 71);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](7, "div", 72);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](8, ProdutosComponent_div_6_section_2_article_8_Template, 22, 17, "article", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](9, ProdutosComponent_div_6_section_2_ng_container_9_Template, 1, 0, "ng-container", 74);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2);
    const paginacao_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵreference"](21);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate1"]("(", ctx_r3.publicados.length, ")");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵclassProp"]("produtos-grid--lista", ctx_r3.viewMode === "list");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngForOf", ctx_r3.publicadosPaginados)("ngForTrackBy", ctx_r3.trackById);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngTemplateOutlet", paginacao_r9)("ngTemplateOutletContext", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpureFunction4"](7, _c4, ctx_r3.publicados.length, ctx_r3.currentPagePublicados, ctx_r3.totalPagesPublicados, ctx_r3.paginasVisiveisPublicados));
  }
}
function ProdutosComponent_div_6_div_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "div", 96)(1, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](2, "Nenhum produto encontrado para os filtros aplicados.");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
  }
}
function ProdutosComponent_div_6_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](1, "div", 97)(2, "p", 98);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](3, "Voc\u00EA n\u00E3o possui nenhum produto cadastrado.");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](4, "img", 99);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](5, "div", 100)(6, "button", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("click", function ProdutosComponent_div_6_ng_container_4_Template_button_click_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r12);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](ctx_r3.inserirProduto());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](7, "Inserir um Produto");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerEnd"]();
  }
}
function ProdutosComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "div", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](1, ProdutosComponent_div_6_section_1_Template, 10, 12, "section", 64)(2, ProdutosComponent_div_6_section_2_Template, 10, 12, "section", 65)(3, ProdutosComponent_div_6_div_3_Template, 3, 0, "div", 66)(4, ProdutosComponent_div_6_ng_container_4_Template, 8, 0, "ng-container", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", ctx_r3.rascunhos.length > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", ctx_r3.publicados.length > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", ctx_r3.semResultadoFiltro);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", !ctx_r3.possuiDados);
  }
}
function ProdutosComponent_app_confirmar_exclusao_produto_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "app-confirmar-exclusao-produto", 101);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("confirmado", function ProdutosComponent_app_confirmar_exclusao_produto_7_Template_app_confirmar_exclusao_produto_confirmado_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r13);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](ctx_r3.onConfirmarExclusao());
    })("cancelado", function ProdutosComponent_app_confirmar_exclusao_produto_7_Template_app_confirmar_exclusao_produto_cancelado_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r13);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](ctx_r3.onCancelarExclusao());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("tipo", ctx_r3.produtoPendenteExclusao.rascunho ? "rascunho" : "publicado")("nomeProduto", ctx_r3.produtoPendenteExclusao.nome)("isExcluindo", ctx_r3.isExcluindo);
  }
}
function ProdutosComponent_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "div", 102);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](1, "i", 103);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](2, "span", 104);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](3, "Link copiado com sucesso!");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
  }
}
function ProdutosComponent_ng_template_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "p-button", 105);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("click", function ProdutosComponent_ng_template_17_Template_p_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r14);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](ctx_r3.linkCopiado = false);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
}
function ProdutosComponent_ng_template_18_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "button", 108);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("click", function ProdutosComponent_ng_template_18_button_1_Template_button_click_0_listener($event) {
      const acao_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r15).$implicit;
      const produto_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]().$implicit;
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](ctx_r3.onClickAcao($event, acao_r16.tipo, produto_r17));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](1, "span", 109);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](2, "i", 110);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](3, "span", 111);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const acao_r16 = ctx.$implicit;
    const produto_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]().$implicit;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵclassProp"]("overlay-btn--danger", acao_r16.perigo);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("disabled", !acao_r16.disponivel || acao_r16.tipo === "clone" && ctx_r3.isClonando(produto_r17.id))("title", acao_r16.disponivel ? acao_r16.label + " " + produto_r17.nome : acao_r16.motivo);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵattribute"]("aria-label", acao_r16.label + " " + produto_r17.nome + (acao_r16.disponivel ? "" : " (indispon\u00EDvel)"));
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngClass", acao_r16.tipo === "clone" && ctx_r3.isClonando(produto_r17.id) ? "pi-spin pi-spinner" : acao_r16.icone);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](acao_r16.label);
  }
}
function ProdutosComponent_ng_template_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "div", 106);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](1, ProdutosComponent_ng_template_18_button_1_Template, 5, 7, "button", 107);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const produto_r17 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngForOf", produto_r17.acoes);
  }
}
function ProdutosComponent_ng_template_20_nav_0_ng_container_4_span_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "span", 120);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](1, "\u2026");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
}
function ProdutosComponent_ng_template_20_nav_0_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](1, ProdutosComponent_ng_template_20_nav_0_ng_container_4_span_1_Template, 2, 0, "span", 118);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](2, "button", 119);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("click", function ProdutosComponent_ng_template_20_nav_0_ng_container_4_Template_button_click_2_listener() {
      const p_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r20).$implicit;
      const secao_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2).secao;
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](secao_r19 === "rascunhos" ? ctx_r3.irParaPaginaRascunhos(p_r21) : ctx_r3.irParaPaginaPublicados(p_r21));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const p_r21 = ctx.$implicit;
    const i_r22 = ctx.index;
    const ctx_r22 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2);
    const atual_r24 = ctx_r22.atual;
    const paginas_r25 = ctx_r22.paginas;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", i_r22 > 0 && p_r21 - paginas_r25[i_r22 - 1] > 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵclassProp"]("is-active", p_r21 === atual_r24);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵattribute"]("aria-current", p_r21 === atual_r24 ? "page" : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate1"](" ", p_r21, " ");
  }
}
function ProdutosComponent_ng_template_20_nav_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "nav", 113)(1, "div", 114)(2, "button", 115);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("click", function ProdutosComponent_ng_template_20_nav_0_Template_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r18);
      const secao_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]().secao;
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](secao_r19 === "rascunhos" ? ctx_r3.anteriorRascunhos() : ctx_r3.anteriorPublicados());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](3, " \u2039 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](4, ProdutosComponent_ng_template_20_nav_0_ng_container_4_Template, 4, 5, "ng-container", 116);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](5, "button", 117);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("click", function ProdutosComponent_ng_template_20_nav_0_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r18);
      const secao_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]().secao;
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](secao_r19 === "rascunhos" ? ctx_r3.proximaRascunhos() : ctx_r3.proximaPublicados());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](6, " \u203A ");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r22 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
    const atual_r24 = ctx_r22.atual;
    const totalPaginas_r26 = ctx_r22.totalPaginas;
    const paginas_r25 = ctx_r22.paginas;
    const rotulo_r27 = ctx_r22.rotulo;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵattribute"]("aria-label", rotulo_r27);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("disabled", atual_r24 === 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngForOf", paginas_r25);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("disabled", atual_r24 === totalPaginas_r26);
  }
}
function ProdutosComponent_ng_template_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](0, ProdutosComponent_ng_template_20_nav_0_Template, 7, 4, "nav", 112);
  }
  if (rf & 2) {
    const total_r28 = ctx.total;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", total_r28 > ctx_r3.pageSize);
  }
}
const ACOES_RASCUNHO = [{
  tipo: 'edit',
  label: 'Editar',
  icone: 'pi-pencil',
  disponivel: true
}, {
  tipo: 'delete',
  label: 'Excluir',
  icone: 'pi-trash',
  perigo: true,
  disponivel: true
}];
const ACOES_PUBLICADO = [{
  tipo: 'edit',
  label: 'Editar',
  icone: 'pi-pencil',
  disponivel: true
}, {
  tipo: 'view',
  label: 'Visualizar',
  icone: 'pi-eye',
  disponivel: true
}, {
  tipo: 'delete',
  label: 'Excluir',
  icone: 'pi-trash',
  perigo: true,
  disponivel: true
}, {
  tipo: 'link',
  label: 'Link',
  icone: 'pi-link',
  disponivel: true,
  motivo: 'Produto ainda não possui página pública no portal'
}, {
  tipo: 'clone',
  label: 'Clonar',
  icone: 'pi-copy',
  disponivel: true
}];
const IMAGEM_PADRAO = 'assets/images/produto-padrao.png';
const IMAGEM_FALLBACK = 'assets/images/padrao-catalogo.svg';
class ProdutosComponent {
  constructor(fb, messageService, produtoService, produtoRascunhoService, regrasService, router) {
    this.fb = fb;
    this.messageService = messageService;
    this.produtoService = produtoService;
    this.produtoRascunhoService = produtoRascunhoService;
    this.regrasService = regrasService;
    this.router = router;
    this.viewMode = 'grid';
    this.pageSize = 6;
    this.carregando = true;
    this.erroCarregamento = false;
    this.isAdmin = false;
    this.linkCopiado = false;
    this.linkCopiadoUrl = '';
    this.rascunhos = [];
    this.publicados = [];
    this.currentPageRascunhos = 1;
    this.currentPagePublicados = 1;
    this.orgaos = [];
    this.gestores = [];
    this.todosRascunhos = [];
    this.todosPublicados = [];
    this.requisicaoAtual = 0;
    this.clonandoIds = new Set();
    this.produtoPendenteExclusao = null;
    this.isExcluindo = false;
    this.destroy$ = new rxjs__WEBPACK_IMPORTED_MODULE_0__.Subject();
    this.form = this.fb.group({
      pesquisa: [''],
      orgaoFiltro: [null],
      gestorFiltro: [null]
    });
  }
  ngOnInit() {
    this.form.valueChanges.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_10__.takeUntil)(this.destroy$)).subscribe(() => this.filtrarProdutos());
    this.regrasService.isAdministrador().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_9__.take)(1)).subscribe(admin => this.isAdmin = admin);
    this.obterPaginacao();
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  get possuiDados() {
    return this.todosRascunhos.length + this.todosPublicados.length > 0;
  }
  get temFiltroAtivo() {
    const {
      pesquisa,
      orgaoFiltro,
      gestorFiltro
    } = this.form.value;
    return !!(pesquisa?.trim() || orgaoFiltro || gestorFiltro);
  }
  get semResultadoFiltro() {
    return this.possuiDados && !this.rascunhos.length && !this.publicados.length;
  }
  setViewMode(mode) {
    this.viewMode = mode;
  }
  limparPesquisa() {
    this.form.get('pesquisa')?.setValue('');
  }
  inserirProduto() {
    this.router.navigate(['/produtos/inserir']);
  }
  trackById(_index, item) {
    return item?.id ?? _index;
  }
  get totalPagesRascunhos() {
    return Math.max(1, Math.ceil(this.rascunhos.length / this.pageSize));
  }
  get totalPagesPublicados() {
    return Math.max(1, Math.ceil(this.publicados.length / this.pageSize));
  }
  get paginasVisiveisRascunhos() {
    return this.buildPaginasVisiveis(this.totalPagesRascunhos, this.currentPageRascunhos);
  }
  get paginasVisiveisPublicados() {
    return this.buildPaginasVisiveis(this.totalPagesPublicados, this.currentPagePublicados);
  }
  get rascunhosPaginados() {
    const inicio = (this.currentPageRascunhos - 1) * this.pageSize;
    return this.rascunhos.slice(inicio, inicio + this.pageSize);
  }
  get publicadosPaginados() {
    const inicio = (this.currentPagePublicados - 1) * this.pageSize;
    return this.publicados.slice(inicio, inicio + this.pageSize);
  }
  irParaPaginaRascunhos(pagina) {
    this.currentPageRascunhos = Math.min(this.totalPagesRascunhos, Math.max(1, pagina));
  }
  anteriorRascunhos() {
    this.irParaPaginaRascunhos(this.currentPageRascunhos - 1);
  }
  proximaRascunhos() {
    this.irParaPaginaRascunhos(this.currentPageRascunhos + 1);
  }
  irParaPaginaPublicados(pagina) {
    this.currentPagePublicados = Math.min(this.totalPagesPublicados, Math.max(1, pagina));
  }
  anteriorPublicados() {
    this.irParaPaginaPublicados(this.currentPagePublicados - 1);
  }
  proximaPublicados() {
    this.irParaPaginaPublicados(this.currentPagePublicados + 1);
  }
  buildPaginasVisiveis(total, atual) {
    if (total <= 5) {
      return Array.from({
        length: total
      }, (_, i) => i + 1);
    }
    const paginas = new Set([1, total, atual - 1, atual, atual + 1]);
    return Array.from(paginas).filter(p => p >= 1 && p <= total).sort((a, b) => a - b);
  }
  onClickAcao(ev, acao, produto) {
    ev.preventDefault();
    ev.stopPropagation();
    if (!produto.acoes.some(item => item.tipo === acao && item.disponivel)) {
      return;
    }
    switch (acao) {
      case 'edit':
        this.router.navigate([produto.rascunho ? '/produtos/editar' : '/produtos/editar-publicado', produto.id]);
        return;
      case 'view':
        this.router.navigate(['/portal/produto', produto.id]);
        return;
      case 'link':
        this.copiarLinkProduto(produto);
        return;
      case 'clone':
        this.clonarProduto(produto);
        return;
      case 'delete':
        this.produtoPendenteExclusao = produto;
        return;
    }
  }
  copiarLinkProduto(produto) {
    const url = `${window.location.origin}/#/portal/produto/${produto.id}`;
    this.linkCopiadoUrl = url;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url).then(() => {
        this.linkCopiado = true;
      }, () => this.copiarLinkFallback(url));
    } else {
      this.copiarLinkFallback(url);
    }
  }
  copiarLinkFallback(url) {
    const el = document.createElement('textarea');
    el.value = url;
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.focus();
    el.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(el);
    if (ok) {
      this.linkCopiado = true;
    } else {
      this.messageService.add({
        severity: 'error',
        summary: 'Erro',
        detail: 'Não foi possível copiar o link.',
        life: 4000
      });
    }
  }
  onConfirmarExclusao() {
    const produto = this.produtoPendenteExclusao;
    if (!produto || this.isExcluindo) {
      return;
    }
    this.isExcluindo = true;
    const exclusao$ = produto.rascunho ? this.produtoRascunhoService.excluir(produto.id) : this.produtoService.excluir(produto.id);
    exclusao$.subscribe({
      next: () => {
        this.isExcluindo = false;
        this.produtoPendenteExclusao = null;
        this.messageService.add({
          severity: 'success',
          summary: 'Sucesso',
          detail: produto.rascunho ? `Rascunho "${produto.nome}" excluído com sucesso.` : `Produto "${produto.nome}" excluído com sucesso.`
        });
        this.obterPaginacao();
      },
      error: err => {
        this.isExcluindo = false;
        this.produtoPendenteExclusao = null;
        this.messageService.add({
          severity: 'error',
          summary: 'Erro',
          detail: err?.error?.mensagem ?? err?.error?.message ?? 'Não foi possível excluir. Tente novamente.'
        });
      }
    });
  }
  onCancelarExclusao() {
    if (this.isExcluindo) {
      return;
    }
    this.produtoPendenteExclusao = null;
  }
  isClonando(id) {
    return this.clonandoIds.has(id);
  }
  clonarProduto(produto) {
    if (produto.rascunho || this.isClonando(produto.id)) {
      return;
    }
    this.clonandoIds.add(produto.id);
    this.produtoRascunhoService.clonar(produto.id).subscribe({
      next: () => {
        this.clonandoIds.delete(produto.id);
        this.messageService.add({
          severity: 'success',
          summary: 'Produto clonado',
          detail: `Um rascunho de "${produto.nome}" foi criado em Rascunhos.`
        });
        this.obterPaginacao();
      },
      error: err => {
        this.clonandoIds.delete(produto.id);
        this.messageService.add({
          severity: 'error',
          summary: 'Não foi possível clonar o produto',
          detail: err?.error?.mensagem ?? err?.error?.message ?? 'Tente novamente em instantes.'
        });
      }
    });
  }
  obterPaginacao() {
    const requisicao = ++this.requisicaoAtual;
    this.carregando = true;
    this.erroCarregamento = false;
    (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.forkJoin)({
      rascunhos: this.listarTodasPaginas(this.produtoRascunhoService.listar(0, 10), page => this.produtoRascunhoService.listar(page, 10)),
      publicados: this.listarTodasPaginas(this.produtoService.listarProdutosConjuntoDado(0, 10), page => this.produtoService.listarProdutosConjuntoDado(page, 10))
    }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_8__.switchMap)(({
      rascunhos,
      publicados
    }) => {
      const idsPublicados = [...new Set(publicados.map(item => item.idProdutoColecao).filter(id => Number.isInteger(id) && id !== null && id > 0))];
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.forkJoin)({
        rascunhos: this.carregarDetalhesEmLotes(rascunhos.map(item => item.id), id => this.produtoRascunhoService.detalhar(id)),
        publicados: this.carregarDetalhesEmLotes(idsPublicados, id => this.produtoService.detalhar(id))
      });
    })).subscribe({
      next: ({
        rascunhos,
        publicados
      }) => {
        if (requisicao === this.requisicaoAtual) {
          this.handleSuccess(rascunhos, publicados);
        }
      },
      error: () => {
        if (requisicao === this.requisicaoAtual) {
          this.handleError();
        }
      }
    });
  }
  listarTodasPaginas(primeiraPagina$, carregarPagina) {
    return primeiraPagina$.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_8__.switchMap)(primeiraPagina => {
      const paginas = Array.from({
        length: Math.max(0, primeiraPagina.totalPages - 1)
      }, (_, index) => carregarPagina(index + 1));
      if (!paginas.length) {
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.of)(primeiraPagina.content ?? []);
      }
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.forkJoin)(paginas).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_7__.map)(restantes => [primeiraPagina, ...restantes].reduce((itens, pagina) => itens.concat(pagina.content ?? []), [])));
    }));
  }
  carregarDetalhesEmLotes(ids, carregarDetalhe) {
    if (!ids.length) {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.of)([]);
    }
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.from)(ids).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.bufferCount)(10), (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.concatMap)(lote => (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.forkJoin)(lote.map(id => carregarDetalhe(id).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_5__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.of)(null)))))), (0,rxjs__WEBPACK_IMPORTED_MODULE_11__.toArray)(), (0,rxjs__WEBPACK_IMPORTED_MODULE_7__.map)(lotes => lotes.reduce((detalhes, lote) => detalhes.concat(lote), []).filter(detalhe => detalhe !== null)));
  }
  handleSuccess(rascunhos, publicados) {
    this.todosRascunhos = this.uniqueById((rascunhos ?? []).map(produto => this.mapearProduto(produto, true)));
    this.todosPublicados = this.uniqueById((publicados ?? []).map(produto => this.mapearProduto(produto, false)));
    this.montarOpcoesFiltro();
    this.carregando = false;
    this.filtrarProdutos();
  }
  handleError() {
    this.carregando = false;
    this.erroCarregamento = true;
    this.todosRascunhos = [];
    this.todosPublicados = [];
    this.rascunhos = [];
    this.publicados = [];
    this.messageService.add({
      severity: 'error',
      summary: 'Erro',
      detail: 'Não foi possível carregar os produtos'
    });
  }
  uniqueById(arr) {
    const seen = new Set();
    return arr.filter(x => {
      if (seen.has(x.id)) {
        return false;
      }
      seen.add(x.id);
      return true;
    });
  }
  montarOpcoesFiltro() {
    const todos = [...this.todosRascunhos, ...this.todosPublicados];
    this.orgaos = this.opcoesUnicas(todos.map(produto => produto.orgao));
    this.gestores = this.opcoesUnicas(todos.map(produto => produto.gestor));
  }
  opcoesUnicas(valores) {
    return [...new Set(valores.filter(valor => !!valor))].sort((a, b) => a.localeCompare(b, 'pt-BR', {
      sensitivity: 'base'
    })).map(valor => ({
      valor,
      label: valor
    }));
  }
  filtrarProdutos() {
    const {
      pesquisa,
      orgaoFiltro,
      gestorFiltro
    } = this.form.value;
    const termo = this.normalizar(pesquisa ?? '');
    const filtrar = lista => lista.filter(produto => produto.textoBusca.includes(termo) && (!orgaoFiltro || produto.orgao === orgaoFiltro) && (!gestorFiltro || produto.gestor === gestorFiltro));
    this.rascunhos = filtrar(this.todosRascunhos);
    this.publicados = filtrar(this.todosPublicados);
    this.currentPageRascunhos = 1;
    this.currentPagePublicados = 1;
  }
  mapearProduto(produto, rascunho) {
    const card = {
      id: produto.id,
      nome: produto.nomeProdutoColecao || 'Sem título',
      orgao: produto.orgao?.sigla || produto.orgao?.nome || '',
      descricao: produto.infoDescricao,
      urlCapa: produto.midiaCapa?.url || '',
      dataCriacao: produto.dataCriacaoProduto || produto.dataCriacaoRascunho || '',
      dataAtualizacao: rascunho ? '' : produto.dataAtualizacaoProduto || '',
      curtidas: Number(produto.curtidas ?? 0),
      visualizacoes: Number(produto.visualizacoes ?? 0),
      autor: produto.usuarioCriador?.nome || produto.usuarioMantenedor?.nome || '',
      gestor: produto.usuarioMantenedor?.nome || '',
      quantidadeConjuntos: produto.conjuntosDados?.length ?? 0,
      visibilidade: String(produto.statPublicacao ?? '').toUpperCase() === 'PRIVADO' ? 'Privado' : 'Publicado',
      rascunho,
      acoes: rascunho ? ACOES_RASCUNHO : ACOES_PUBLICADO
    };
    const textoBusca = this.normalizar([rascunho ? 'Rascunho' : card.visibilidade, card.nome, card.orgao, card.descricao, card.dataCriacao, card.autor].filter(valor => valor !== null && valor !== undefined).join(' '));
    return {
      ...card,
      textoBusca
    };
  }
  normalizar(valor) {
    return String(valor).trim().toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[̀-ͯ]/g, '');
  }
  getImagemUrl(produto) {
    return produto.urlCapa?.trim() ? produto.urlCapa : IMAGEM_PADRAO;
  }
  onImagemError(event) {
    const img = event.target;
    if (!img.src.includes(IMAGEM_PADRAO)) {
      img.src = IMAGEM_PADRAO;
    } else {
      img.src = IMAGEM_FALLBACK;
      img.onerror = null;
    }
  }
  formatarData(data) {
    if (!data) {
      return 'Data não informada';
    }
    const iso = /^(\d{4})-(\d{2})-(\d{2})/.exec(data);
    if (iso) {
      return `${iso[3]}/${iso[2]}/${iso[1]}`;
    }
    const br = /^(\d{2})[/-](\d{2})[/-](\d{4})/.exec(data);
    return br ? `${br[1]}/${br[2]}/${br[3]}` : data;
  }
  formatarNumero(valor) {
    const numero = Number(valor ?? 0);
    return numero >= 1000 ? (numero / 1000).toFixed(1) + 'k' : String(numero);
  }
  static {
    this.ɵfac = function ProdutosComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ProdutosComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdirectiveInject"](primeng_api__WEBPACK_IMPORTED_MODULE_14__.MessageService), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdirectiveInject"](src_app_modules_core_services_produto_produto_service__WEBPACK_IMPORTED_MODULE_15__.ProdutoService), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdirectiveInject"](src_app_modules_core_services_produto_produto_rascunho_service__WEBPACK_IMPORTED_MODULE_16__.ProdutoRascunhoService), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdirectiveInject"](src_app_modules_core_services_conjunto_dados_conjunto_dados_regras_service__WEBPACK_IMPORTED_MODULE_17__.ConjuntoDadosRegrasService), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_18__.Router));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdefineComponent"]({
      type: ProdutosComponent,
      selectors: [["app-produtos"]],
      standalone: false,
      decls: 22,
      vars: 16,
      consts: [["overlayAcoes", ""], ["paginacao", ""], ["position", "top-right", "styleClass", "custom-toast"], [3, "formGroup"], ["class", "filtros", 4, "ngIf"], ["class", "filtros-admin", 4, "ngIf"], [4, "ngIf"], ["class", "estado-erro", "role", "alert", 4, "ngIf"], ["class", "listar-produtos", 4, "ngIf"], [3, "tipo", "nomeProduto", "isExcluindo", "confirmado", "cancelado", 4, "ngIf"], ["styleClass", "dialog-link-copiado", 3, "visibleChange", "visible", "modal", "closable", "draggable", "resizable"], ["pTemplate", "header"], [1, "dialog-link-body"], [1, "dialog-link-descricao"], [1, "dialog-link-url-box"], [1, "pi", "pi-link", "dialog-link-url-icon"], [1, "dialog-link-url-texto"], ["pTemplate", "footer"], [1, "filtros"], [1, "filtros__esquerda"], [1, "filtro-pesquisa"], ["xmlns", "http://www.w3.org/2000/svg", "viewBox", "0 0 24 24", "fill", "currentColor", "aria-hidden", "true", 1, "filtro-pesquisa__icon"], ["d", "M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"], ["type", "text", "placeholder", "Pesquisar", "aria-label", "Pesquisar produtos", "formControlName", "pesquisa", "maxlength", "150", 1, "filtro-pesquisa__input", 3, "keydown.enter"], ["class", "filtro-pesquisa__limpar", "type", "button", "title", "Limpar pesquisa", "aria-label", "Limpar pesquisa", 3, "click", 4, "ngIf"], [1, "filtros__direita"], ["type", "button", 1, "btn-inserir", 3, "click"], [1, "view-toggle"], ["type", "button", "title", "Visualiza\u00E7\u00E3o em cards", 1, "view-toggle__btn", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "viewBox", "0 0 24 24", "fill", "currentColor", "aria-hidden", "true"], ["d", "M3 3h8v8H3V3zm0 10h8v8H3v-8zm10-10h8v8h-8V3zm0 10h8v8h-8v-8z"], ["type", "button", "title", "Visualiza\u00E7\u00E3o em lista", 1, "view-toggle__btn", 3, "click"], ["d", "M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"], ["type", "button", "title", "Limpar pesquisa", "aria-label", "Limpar pesquisa", 1, "filtro-pesquisa__limpar", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "width", "18", "height", "18", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round", "aria-hidden", "true"], ["x1", "18", "y1", "6", "x2", "6", "y2", "18"], ["x1", "6", "y1", "6", "x2", "18", "y2", "18"], [1, "filtros-admin"], [1, "filtros-admin__titulo"], [1, "filtros-admin__campos"], [1, "filtros-admin__campo"], ["for", "filtro-orgao", 1, "filtros-admin__label"], ["inputId", "filtro-orgao", "formControlName", "orgaoFiltro", "optionLabel", "label", "optionValue", "valor", "placeholder", "Todos", "filterPlaceholder", "Pesquisar...", "appendTo", "body", "styleClass", "filtro-admin-dropdown", "panelStyleClass", "filtro-admin-panel", 3, "options", "filter", "showClear"], ["for", "filtro-gestor", 1, "filtros-admin__label"], ["inputId", "filtro-gestor", "formControlName", "gestorFiltro", "optionLabel", "label", "optionValue", "valor", "placeholder", "Todos", "filterPlaceholder", "Pesquisar...", "appendTo", "body", "styleClass", "filtro-admin-dropdown", "panelStyleClass", "filtro-admin-panel", 3, "options", "filter", "showClear"], ["aria-live", "polite", "aria-label", "Carregando produtos", 1, "skeleton-secao"], [1, "skeleton-secao__header"], [1, "sk", "sk--title"], [1, "sk", "sk--divider"], [1, "skeleton-grid"], ["class", "skeleton-card", 4, "ngFor", "ngForOf"], [1, "skeleton-card"], [1, "skeleton-thumbnail"], [1, "sk", "sk--thumb"], [1, "skeleton-badges"], [1, "sk", "sk--badge"], [1, "skeleton-meta"], [1, "sk", "sk--meta-left"], [1, "skeleton-info"], [1, "sk", "sk--line", "sk--w75"], [1, "sk", "sk--line", "sk--w55"], [1, "sk", "sk--line-sm", "sk--w65"], ["role", "alert", 1, "estado-erro"], [1, "listar-produtos"], ["class", "secao-produtos", "aria-label", "Rascunhos", 4, "ngIf"], ["class", "secao-produtos", "aria-label", "Publicados", 4, "ngIf"], ["class", "estado-vazio estado-vazio--filtro", 4, "ngIf"], ["aria-label", "Rascunhos", 1, "secao-produtos"], [1, "secao-header"], [1, "secao-titulo"], [1, "secao-contador"], [1, "secao-divisor"], [1, "produtos-grid"], ["class", "produto-card", 4, "ngFor", "ngForOf", "ngForTrackBy"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "produto-card"], [1, "card-thumbnail"], [3, "error", "src", "alt"], [1, "card-info", "card-info--rascunho"], [1, "card-tag-rascunho"], [1, "card-titulo--rascunho"], [1, "produto-titulo-rascunho"], ["class", "card-organizacao", 4, "ngIf"], [1, "card-atualizacao"], [1, "card-organizacao"], [1, "card-autor"], ["aria-label", "Publicados", 1, "secao-produtos"], [1, "card-info"], [1, "card-topbar"], [1, "card-topbar__esquerda"], [1, "quantidade-conjuntos"], [1, "card-stats"], [1, "stat"], ["aria-hidden", "true", 1, "stat-icon", "pi", "pi-heart-fill"], ["aria-hidden", "true", 1, "stat-icon", "pi", "pi-eye"], [1, "card-titulo"], [1, "estado-vazio", "estado-vazio--filtro"], [1, "estado-vazio"], [1, "estado-vazio__texto"], ["src", "assets/images/imagem-vetor-9.png", "alt", "Nenhum produto cadastrado", 1, "estado-vazio__imagem"], [1, "inserir-wrapper"], [3, "confirmado", "cancelado", "tipo", "nomeProduto", "isExcluindo"], [1, "dialog-link-header"], [1, "pi", "pi-check-circle", "dialog-link-icon"], [1, "dialog-link-titulo"], ["label", "Fechar", "styleClass", "p-button-success", 3, "click"], [1, "card-overlay"], ["type", "button", "class", "overlay-btn", 3, "overlay-btn--danger", "disabled", "title", "click", 4, "ngFor", "ngForOf"], ["type", "button", 1, "overlay-btn", 3, "click", "disabled", "title"], [1, "overlay-btn__icon-wrap"], ["aria-hidden", "true", 1, "pi", 3, "ngClass"], [1, "overlay-btn__label"], ["class", "pagination-wrapper", 4, "ngIf"], [1, "pagination-wrapper"], [1, "pagination"], ["type", "button", "aria-label", "P\u00E1gina anterior", 1, "pg-btn", 3, "click", "disabled"], [4, "ngFor", "ngForOf"], ["type", "button", "aria-label", "Pr\u00F3xima p\u00E1gina", 1, "pg-btn", 3, "click", "disabled"], ["class", "pg-ellipsis", 4, "ngIf"], ["type", "button", 1, "pg-page", 3, "click"], [1, "pg-ellipsis"]],
      template: function ProdutosComponent_Template(rf, ctx) {
        if (rf & 1) {
          const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](0, "p-toast", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](1, "form", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](2, ProdutosComponent_div_2_Template, 17, 7, "div", 4)(3, ProdutosComponent_div_3_Template, 12, 6, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](4, ProdutosComponent_ng_container_4_Template, 7, 2, "ng-container", 6)(5, ProdutosComponent_div_5_Template, 5, 0, "div", 7)(6, ProdutosComponent_div_6_Template, 5, 4, "div", 8)(7, ProdutosComponent_app_confirmar_exclusao_produto_7_Template, 1, 3, "app-confirmar-exclusao-produto", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](8, "p-dialog", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtwoWayListener"]("visibleChange", function ProdutosComponent_Template_p_dialog_visibleChange_8_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r1);
            _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtwoWayBindingSet"](ctx.linkCopiado, $event) || (ctx.linkCopiado = $event);
            return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"]($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](9, ProdutosComponent_ng_template_9_Template, 4, 0, "ng-template", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](10, "div", 12)(11, "p", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](12, " O link do produto foi copiado para a \u00E1rea de transfer\u00EAncia. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](13, "div", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](14, "i", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](15, "span", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](16);
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](17, ProdutosComponent_ng_template_17_Template, 1, 0, "ng-template", 17);
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](18, ProdutosComponent_ng_template_18_Template, 2, 1, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplateRefExtractor"])(20, ProdutosComponent_ng_template_20_Template, 1, 1, "ng-template", null, 1, _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplateRefExtractor"]);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("formGroup", ctx.form);
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", ctx.possuiDados);
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", ctx.isAdmin && ctx.possuiDados);
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", ctx.carregando);
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", !ctx.carregando && ctx.erroCarregamento);
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", !ctx.carregando && !ctx.erroCarregamento);
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", ctx.produtoPendenteExclusao);
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵstyleMap"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpureFunction0"](15, _c0));
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtwoWayProperty"]("visible", ctx.linkCopiado);
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("modal", true)("closable", true)("draggable", false)("resizable", false);
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](ctx.linkCopiadoUrl);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_19__.NgClass, _angular_common__WEBPACK_IMPORTED_MODULE_19__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_19__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_19__.NgTemplateOutlet, _angular_forms__WEBPACK_IMPORTED_MODULE_13__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_13__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.MaxLengthValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_13__.FormControlName, primeng_dropdown__WEBPACK_IMPORTED_MODULE_20__.Dropdown, primeng_api__WEBPACK_IMPORTED_MODULE_14__.PrimeTemplate, primeng_toast__WEBPACK_IMPORTED_MODULE_21__.Toast, primeng_button__WEBPACK_IMPORTED_MODULE_22__.Button, primeng_dialog__WEBPACK_IMPORTED_MODULE_23__.Dialog, _modal_confirmar_exclusao_produto_confirmar_exclusao_produto_component__WEBPACK_IMPORTED_MODULE_24__.ConfirmarExclusaoProdutoComponent, _angular_common__WEBPACK_IMPORTED_MODULE_19__.TitleCasePipe],
      styles: ["[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n  margin-bottom: 3rem;\n}\n\n[_nghost-%COMP%]     .dialog-link-copiado .p-dialog-header {\n  padding: 2rem 2rem 1rem;\n  border-bottom: 1px solid #e5e7eb;\n}\n[_nghost-%COMP%]     .dialog-link-copiado .p-dialog-content {\n  padding: 2rem;\n}\n[_nghost-%COMP%]     .dialog-link-copiado .p-dialog-footer {\n  padding: 1rem 2rem 2rem;\n  display: flex;\n  justify-content: flex-end;\n}\n\n.dialog-link-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n}\n\n.dialog-link-icon[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  color: #038e57;\n}\n\n.dialog-link-titulo[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 700;\n  color: #18181b;\n}\n\n.dialog-link-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.6rem;\n}\n\n.dialog-link-descricao[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  color: #6b7280;\n  margin: 0;\n}\n\n.dialog-link-url-box[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  background: #f4f4f5;\n  border: 1px solid #e4e4e7;\n  border-radius: 0.6rem;\n  padding: 1rem 1.4rem;\n  overflow: hidden;\n}\n\n.dialog-link-url-icon[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n  color: #038e57;\n  flex-shrink: 0;\n}\n\n.dialog-link-url-texto[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  color: #3f3f46;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.filtros[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1.6rem;\n  margin-bottom: 2.4rem;\n  flex-wrap: wrap;\n}\n\n.filtros__esquerda[_ngcontent-%COMP%], \n.filtros__direita[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1.2rem;\n}\n\n.filtro-pesquisa[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.8rem;\n  border: 0.1rem solid #c5d3de;\n  border-radius: 0.4rem;\n  padding: 0 1.2rem;\n  height: 3.6rem;\n  background: #fff;\n  min-width: 18rem;\n  transition: border-color 0.2s;\n}\n.filtro-pesquisa[_ngcontent-%COMP%]:focus-within {\n  border-color: #038e57;\n}\n.filtro-pesquisa__icon[_ngcontent-%COMP%] {\n  width: 1.6rem;\n  height: 1.6rem;\n  color: #8c9aab;\n  flex-shrink: 0;\n}\n.filtro-pesquisa__input[_ngcontent-%COMP%] {\n  border: none;\n  outline: none;\n  font-size: 1.4rem;\n  color: #36434d;\n  background: transparent;\n  width: 100%;\n}\n.filtro-pesquisa__input[_ngcontent-%COMP%]::placeholder {\n  color: #8c9aab;\n}\n.filtro-pesquisa__limpar[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  cursor: pointer;\n  padding: 0.4rem;\n  display: flex;\n  align-items: center;\n  color: #666;\n}\n\n.btn-inserir[_ngcontent-%COMP%] {\n  height: 3.6rem;\n  padding: 0 2rem;\n  background-color: #038e57;\n  color: #fff;\n  border: none;\n  border-radius: 0.4rem;\n  font-size: 1.4rem;\n  font-weight: 600;\n  font-family: Inter, sans-serif;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 0.2s;\n}\n.btn-inserir[_ngcontent-%COMP%]:hover {\n  background-color: rgb(2.155862069, 102.044137931, 62.52);\n}\n.btn-inserir[_ngcontent-%COMP%]:active {\n  background-color: rgb(1.5227586207, 72.0772413793, 44.16);\n}\n\n.view-toggle[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  border: 0.1rem solid #c5d3de;\n  border-radius: 0.4rem;\n  overflow: hidden;\n}\n.view-toggle__btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 3.6rem;\n  height: 3.6rem;\n  background: #fff;\n  border: none;\n  cursor: pointer;\n  color: #8c9aab;\n  transition: background-color 0.2s, color 0.2s;\n}\n.view-toggle__btn[_ngcontent-%COMP%]    + .view-toggle__btn[_ngcontent-%COMP%] {\n  border-left: 0.1rem solid #c5d3de;\n}\n.view-toggle__btn[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 1.8rem;\n  height: 1.8rem;\n}\n.view-toggle__btn[_ngcontent-%COMP%]:hover {\n  background-color: #f0f4f7;\n  color: #36434d;\n}\n.view-toggle__btn--active[_ngcontent-%COMP%] {\n  background-color: #038e57;\n  color: #fff;\n}\n.view-toggle__btn--active[_ngcontent-%COMP%]:hover {\n  background-color: rgb(2.155862069, 102.044137931, 62.52);\n}\n\n.filtros-admin[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.2rem;\n  padding: 1.6rem 2rem;\n  border-radius: 0.6rem;\n  background: #f5f7fa;\n  margin-bottom: 1.6rem;\n}\n.filtros-admin__titulo[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 700;\n  color: #36434d;\n}\n.filtros-admin__campos[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  gap: 1.6rem;\n}\n.filtros-admin__campo[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n  flex: 1 1 22rem;\n  min-width: 22rem;\n}\n.filtros-admin__label[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n  font-weight: 400;\n  color: #36434d;\n}\n@media (max-width: 768px) {\n  .filtros-admin[_ngcontent-%COMP%] {\n    padding: 1.4rem 1.6rem;\n  }\n  .filtros-admin__campos[_ngcontent-%COMP%] {\n    gap: 1.2rem;\n  }\n  .filtros-admin__campo[_ngcontent-%COMP%] {\n    flex: 1 1 100%;\n    min-width: 0;\n  }\n}\n@media (max-width: 480px) {\n  .filtros-admin[_ngcontent-%COMP%] {\n    padding: 1.2rem 1.4rem;\n  }\n}\n\n  .filtro-admin-dropdown {\n  width: 100%;\n}\n  .filtro-admin-dropdown.p-dropdown {\n  width: 100%;\n  height: 3.6rem;\n  border: 0.1rem solid #c5d3de;\n  border-radius: 0.4rem;\n  background: #fff !important;\n  box-shadow: none !important;\n}\n  .filtro-admin-dropdown.p-dropdown:not(.p-disabled):hover,   .filtro-admin-dropdown.p-dropdown.p-focus,   .filtro-admin-dropdown.p-dropdown.p-inputwrapper-focus,   .filtro-admin-dropdown.p-dropdown.p-select-open {\n  border-color: #c5d3de;\n  background: #fff !important;\n  box-shadow: none !important;\n}\n  .filtro-admin-dropdown .p-select-label {\n  font-size: 1.4rem;\n  color: #36434d;\n  padding: 0 0.8rem;\n  line-height: 3.4rem;\n}\n  .filtro-admin-dropdown .p-select-label.p-placeholder {\n  color: #8c9aab;\n}\n  .filtro-admin-dropdown .p-select-dropdown {\n  width: 3rem;\n  color: #8c9aab;\n}\n  .filtro-admin-dropdown .p-select-clear-icon {\n  color: #8c9aab;\n  font-size: 1.2rem;\n}\n  .filtro-admin-dropdown .p-select-clear-icon:hover {\n  color: #36434d;\n}\n\n.listar-produtos[_ngcontent-%COMP%] {\n  width: 100%;\n}\n\n.secao-produtos[_ngcontent-%COMP%] {\n  margin-bottom: 4rem;\n}\n\n.secao-header[_ngcontent-%COMP%] {\n  margin-bottom: 2rem;\n}\n\n.secao-titulo[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 700;\n  color: #038e57;\n  margin: 0 0 0.8rem 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n}\n\n.secao-contador[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #038e57;\n}\n\n.secao-divisor[_ngcontent-%COMP%] {\n  border: none;\n  border-top: 0.1rem solid #d8e1e9;\n  margin: 0;\n}\n\n.produtos-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 2rem;\n}\n@media (max-width: 1024px) {\n  .produtos-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 600px) {\n  .produtos-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n\n.produto-card[_ngcontent-%COMP%] {\n  min-width: 0;\n  border: 0.1rem solid #d8e1e9;\n  border-radius: 0.7rem;\n  overflow: hidden;\n  background: #fff;\n  display: flex;\n  flex-direction: column;\n  cursor: pointer;\n  transition: box-shadow 0.2s ease;\n}\n.produto-card[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 0.4rem 1.2rem rgba(0, 0, 0, 0.1);\n}\n\n.card-thumbnail[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  height: 20rem;\n  background-color: #e8edf1;\n  overflow: hidden;\n}\n.card-thumbnail[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n.card-thumbnail[_ngcontent-%COMP%]:hover   .card-overlay[_ngcontent-%COMP%], .card-thumbnail[_ngcontent-%COMP%]:focus-within   .card-overlay[_ngcontent-%COMP%] {\n  opacity: 1;\n  pointer-events: auto;\n}\n\n.card-info[_ngcontent-%COMP%] {\n  padding: 0.8rem 1.2rem 1.6rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.4rem;\n  flex: 1;\n  min-width: 0;\n}\n\n.card-info--rascunho[_ngcontent-%COMP%] {\n  gap: 0.2rem;\n}\n\n.card-topbar[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 1rem;\n}\n.card-topbar__esquerda[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.8rem;\n  min-width: 0;\n}\n\n.quantidade-conjuntos[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 700;\n  color: #038e57;\n  white-space: nowrap;\n}\n\n.card-stats[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 1.2rem;\n  flex-shrink: 0;\n}\n\n.stat[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  font-size: 1.2rem;\n  color: #838383;\n}\n.stat[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  color: #838383;\n}\n\n.card-titulo[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 700;\n  color: #36434d;\n  margin: 0;\n  line-height: 1.3;\n}\n\n.card-tag-rascunho[_ngcontent-%COMP%] {\n  display: inline-block;\n  font-size: 1.1rem;\n  font-weight: 600;\n  color: #038e57;\n}\n\n.card-titulo--rascunho[_ngcontent-%COMP%] {\n  color: #038e57;\n  font-size: 1.4rem;\n  font-weight: 700;\n  margin: 0;\n}\n\n.produto-titulo-rascunho[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 700;\n  color: #36434d;\n}\n\n.card-organizacao[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 600;\n  color: #36434d;\n  margin: 0;\n  text-transform: uppercase;\n}\n\n.card-atualizacao[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  color: #757575;\n  margin: 0;\n}\n\n.card-autor[_ngcontent-%COMP%] {\n  color: #36434d;\n  font-weight: 500;\n}\n\n.card-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-wrap: wrap;\n  gap: 1.2rem 2rem;\n  padding: 1.2rem;\n  background: rgba(0, 0, 0, 0.6);\n  border-radius: inherit;\n  z-index: 2;\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity 0.2s ease;\n}\n\n.overlay-btn[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.8rem;\n  background: transparent;\n  border: none;\n  cursor: pointer;\n  padding: 0;\n}\n.overlay-btn__icon-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0.8rem 1.2rem;\n  border-radius: 0.8rem;\n  transition: background 0.2s;\n}\n.overlay-btn__icon-wrap[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  color: #ffffff;\n  transition: color 0.2s;\n}\n.overlay-btn__label[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n  color: #ffffff;\n}\n.overlay-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.overlay-btn[_ngcontent-%COMP%]:not(:disabled):hover, .overlay-btn[_ngcontent-%COMP%]:not(:disabled):focus-visible {\n  outline: none;\n}\n.overlay-btn[_ngcontent-%COMP%]:not(:disabled):hover   .overlay-btn__icon-wrap[_ngcontent-%COMP%], .overlay-btn[_ngcontent-%COMP%]:not(:disabled):focus-visible   .overlay-btn__icon-wrap[_ngcontent-%COMP%] {\n  background: #ffffff;\n}\n.overlay-btn[_ngcontent-%COMP%]:not(:disabled):hover   .overlay-btn__icon-wrap[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .overlay-btn[_ngcontent-%COMP%]:not(:disabled):focus-visible   .overlay-btn__icon-wrap[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #038e57;\n}\n.overlay-btn--danger[_ngcontent-%COMP%]:not(:disabled):hover   .overlay-btn__icon-wrap[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], .overlay-btn--danger[_ngcontent-%COMP%]:not(:disabled):focus-visible   .overlay-btn__icon-wrap[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #dc2626;\n}\n\n.produtos-grid--lista[_ngcontent-%COMP%] {\n  grid-template-columns: 1fr !important;\n}\n.produtos-grid--lista[_ngcontent-%COMP%]   .produto-card[_ngcontent-%COMP%] {\n  flex-direction: row;\n  align-items: stretch;\n  min-height: 10rem;\n}\n.produtos-grid--lista[_ngcontent-%COMP%]   .card-thumbnail[_ngcontent-%COMP%] {\n  width: 18rem;\n  min-width: 18rem;\n  height: 16rem;\n  flex-shrink: 0;\n  border-top-left-radius: 0.7rem;\n  border-bottom-left-radius: 0.7rem;\n}\n.produtos-grid--lista[_ngcontent-%COMP%]   .card-info[_ngcontent-%COMP%] {\n  padding: 1.2rem 1.4rem;\n  justify-content: center;\n  gap: 0.3rem;\n}\n.produtos-grid--lista[_ngcontent-%COMP%]   .card-overlay[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  grid-template-rows: repeat(3, auto);\n  grid-auto-flow: column;\n  align-content: center;\n  justify-content: center;\n  align-items: center;\n  gap: 0.4rem 1.6rem;\n  padding: 1rem 1.4rem;\n}\n.produtos-grid--lista[_ngcontent-%COMP%]   .overlay-btn[_ngcontent-%COMP%] {\n  flex-direction: row;\n  align-items: center;\n  justify-content: flex-start;\n  gap: 0.6rem;\n  width: 100%;\n}\n.produtos-grid--lista[_ngcontent-%COMP%]   .overlay-btn__icon-wrap[_ngcontent-%COMP%] {\n  padding: 0.4rem;\n  flex-shrink: 0;\n}\n.produtos-grid--lista[_ngcontent-%COMP%]   .overlay-btn__icon-wrap[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n}\n.produtos-grid--lista[_ngcontent-%COMP%]   .overlay-btn__label[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  font-weight: 600;\n  white-space: nowrap;\n}\n@media (max-width: 600px) {\n  .produtos-grid--lista[_ngcontent-%COMP%]   .produto-card[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .produtos-grid--lista[_ngcontent-%COMP%]   .card-thumbnail[_ngcontent-%COMP%] {\n    width: 100%;\n    min-width: 0;\n    border-radius: 0;\n  }\n}\n\n.pagination-wrapper[_ngcontent-%COMP%] {\n  width: 100%;\n  margin: 3rem 0 2rem 0;\n}\n\n.pagination[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 0.8rem;\n}\n\n.pg-btn[_ngcontent-%COMP%] {\n  width: 4rem;\n  height: 4rem;\n  border: 1px solid #d1d5db;\n  background: #ffffff;\n  border-radius: 0.6rem;\n  cursor: pointer;\n  font-size: 1.6rem;\n  color: #374151;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: all 0.2s ease;\n}\n.pg-btn[_ngcontent-%COMP%]:hover:not([disabled]) {\n  background: #f9fafb;\n  border-color: #9ca3af;\n}\n.pg-btn[disabled][_ngcontent-%COMP%] {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n\n.pg-page[_ngcontent-%COMP%] {\n  width: 4rem;\n  height: 4rem;\n  border: 1px solid #d1d5db;\n  background: #ffffff;\n  border-radius: 0.6rem;\n  font-size: 1.6rem;\n  font-weight: 600;\n  cursor: pointer;\n  color: #374151;\n  transition: all 0.2s ease;\n}\n.pg-page[_ngcontent-%COMP%]:hover {\n  background: #f9fafb;\n  border-color: #9ca3af;\n}\n.pg-page.is-active[_ngcontent-%COMP%] {\n  background: #038e57;\n  border-color: #038e57;\n  color: #ffffff;\n}\n\n.pg-ellipsis[_ngcontent-%COMP%] {\n  color: #9ca3af;\n  font-size: 1.6rem;\n  padding: 0 0.4rem;\n}\n\n.estado-vazio[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 3.5rem;\n  padding: 4.8rem 1.6rem;\n}\n.estado-vazio__texto[_ngcontent-%COMP%] {\n  font-size: 2.125rem;\n  color: #666;\n  font-weight: 100;\n  margin: 0;\n  text-align: center;\n}\n.estado-vazio__imagem[_ngcontent-%COMP%] {\n  width: 17rem;\n  max-width: 100%;\n  height: auto;\n  display: block;\n}\n.estado-vazio--filtro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  color: #757575;\n  margin: 0;\n}\n\n.inserir-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  margin-top: -1.6rem;\n  margin-bottom: 4.8rem;\n}\n\n.estado-erro[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 1.6rem;\n  margin: 4rem 0;\n  font-size: 1.4rem;\n  color: #757575;\n}\n.estado-erro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n}\n\n@keyframes _ngcontent-%COMP%_shimmer {\n  0% {\n    background-position: -80rem 0;\n  }\n  100% {\n    background-position: 80rem 0;\n  }\n}\n.sk[_ngcontent-%COMP%] {\n  background: linear-gradient(90deg, #e4e9ef 25%, #f0f4f7 50%, #e4e9ef 75%);\n  background-size: 160rem 100%;\n  animation: _ngcontent-%COMP%_shimmer 1.6s ease-in-out infinite;\n  border-radius: 0.4rem;\n}\n\n.sk--title[_ngcontent-%COMP%] {\n  width: 16rem;\n  height: 2rem;\n}\n\n.sk--divider[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 0.15rem;\n  border-radius: 0;\n}\n\n.sk--thumb[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 16rem;\n  border-radius: 0;\n  display: block;\n}\n\n.sk--badge[_ngcontent-%COMP%] {\n  width: 7rem;\n  height: 2rem;\n  border-radius: 10rem;\n}\n\n.sk--meta-left[_ngcontent-%COMP%] {\n  width: 9rem;\n  height: 1.4rem;\n}\n\n.sk--line[_ngcontent-%COMP%] {\n  height: 1.6rem;\n}\n\n.sk--line-sm[_ngcontent-%COMP%] {\n  height: 1.1rem;\n}\n\n.sk--w75[_ngcontent-%COMP%] {\n  width: 75%;\n}\n\n.sk--w55[_ngcontent-%COMP%] {\n  width: 55%;\n}\n\n.sk--w65[_ngcontent-%COMP%] {\n  width: 65%;\n}\n\n.skeleton-secao[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 4rem;\n  width: 100%;\n}\n\n.skeleton-secao__header[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.8rem;\n  margin-bottom: 2rem;\n}\n\n.skeleton-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 2rem;\n}\n@media (max-width: 1024px) {\n  .skeleton-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 600px) {\n  .skeleton-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n\n.skeleton-card[_ngcontent-%COMP%] {\n  border: 0.1rem solid #d8e1e9;\n  border-radius: 0.7rem;\n  overflow: hidden;\n  background: #fff;\n  display: flex;\n  flex-direction: column;\n}\n\n.skeleton-thumbnail[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  height: 16rem;\n  overflow: hidden;\n}\n\n.skeleton-badges[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0.8rem;\n  right: 0.8rem;\n  display: flex;\n  gap: 0.4rem;\n  align-items: center;\n}\n\n.skeleton-meta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0.8rem 1.4rem 0.4rem;\n}\n\n.skeleton-info[_ngcontent-%COMP%] {\n  padding: 0.6rem 1.4rem 1.4rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.8rem;\n  flex: 1;\n}\n\n@media (max-width: 768px) {\n  .filtros[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .filtros__esquerda[_ngcontent-%COMP%], \n   .filtros__direita[_ngcontent-%COMP%] {\n    width: 100%;\n    flex-wrap: wrap;\n  }\n  .filtro-pesquisa[_ngcontent-%COMP%] {\n    flex: 1;\n    min-width: unset;\n  }\n  .btn-inserir[_ngcontent-%COMP%] {\n    flex: 1;\n    justify-content: center;\n  }\n}\n  .p-toast .p-toast-message {\n  font-size: 1.4rem;\n}\n  .p-toast .p-toast-message .p-toast-message-content .p-toast-message-text .p-toast-summary {\n  font-size: 1.6rem;\n  font-weight: 700;\n}\n  .p-toast .p-toast-message .p-toast-message-content .p-toast-message-text .p-toast-detail {\n  font-size: 1.4rem;\n  font-weight: 400;\n  margin-top: 0.4rem;\n}\n  .p-toast .p-toast-message .p-toast-message-content .p-toast-message-icon {\n  font-size: 2rem;\n}\n  .p-toast .p-toast-message .p-toast-icon-close {\n  font-size: 1.6rem;\n}"]
    });
  }
}

/***/ },

/***/ 88137
/*!***********************************************************!*\
  !*** ./src/app/pages/produtos/produtos-routing.module.ts ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ProdutosRoutingModule: () => (/* binding */ ProdutosRoutingModule)
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/router */ 49870);
/* harmony import */ var _components_buscar_produtos_buscar_produtos_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./components/buscar-produtos/buscar-produtos.component */ 6975);
/* harmony import */ var _components_inserir_produto_inserir_produto_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/inserir-produto/inserir-produto.component */ 15331);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 17705);





const routes = [{
  path: 'inserir',
  component: _components_inserir_produto_inserir_produto_component__WEBPACK_IMPORTED_MODULE_2__.InserirProdutoComponent
}, {
  path: 'editar/:id',
  component: _components_inserir_produto_inserir_produto_component__WEBPACK_IMPORTED_MODULE_2__.InserirProdutoComponent
}, {
  // Edição de produto publicado: carrega de produto/detalhar e grava via PUT produto/{id}
  path: 'editar-publicado/:id',
  component: _components_inserir_produto_inserir_produto_component__WEBPACK_IMPORTED_MODULE_2__.InserirProdutoComponent,
  data: {
    edicaoPublicado: true
  }
}, {
  path: '',
  component: _components_buscar_produtos_buscar_produtos_component__WEBPACK_IMPORTED_MODULE_1__.BuscarProdutosComponent
}];
class ProdutosRoutingModule {
  static {
    this.ɵfac = function ProdutosRoutingModule_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ProdutosRoutingModule)();
    };
  }
  static {
    this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineNgModule"]({
      type: ProdutosRoutingModule
    });
  }
  static {
    this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjector"]({
      imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule.forChild(routes), _angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
    });
  }
}
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsetNgModuleScope"](ProdutosRoutingModule, {
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule],
    exports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  });
})();

/***/ },

/***/ 15968
/*!**********************************************************!*\
  !*** ./src/app/pages/produtos/produtos-shared.module.ts ***!
  \**********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ProdutosSharedModule: () => (/* binding */ ProdutosSharedModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var primeng_toast__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! primeng/toast */ 69998);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! primeng/button */ 81141);
/* harmony import */ var primeng_tag__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! primeng/tag */ 20935);
/* harmony import */ var primeng_dropdown__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! primeng/dropdown */ 88150);
/* harmony import */ var primeng_progressspinner__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! primeng/progressspinner */ 7515);
/* harmony import */ var primeng_dynamicdialog__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! primeng/dynamicdialog */ 32100);
/* harmony import */ var primeng_inputswitch__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! primeng/inputswitch */ 41631);
/* harmony import */ var primeng_inputtext__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! primeng/inputtext */ 22242);
/* harmony import */ var primeng_dialog__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! primeng/dialog */ 86781);
/* harmony import */ var primeng_editor__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! primeng/editor */ 21142);
/* harmony import */ var primeng_radiobutton__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! primeng/radiobutton */ 494);
/* harmony import */ var _angular_cdk_drag_drop__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/cdk/drag-drop */ 81391);
/* harmony import */ var src_app_pages_conjunto_de_dados_components_inserir_conj_dados_imagem_capa_imagem_capa_module__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! src/app/pages/conjunto-de-dados/components/inserir-conj-dados/imagem-capa/imagem-capa.module */ 79362);
/* harmony import */ var primeng_api__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! primeng/api */ 5779);
/* harmony import */ var src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! src/app/shared/shared.module */ 93887);
/* harmony import */ var _components_produtos_produtos_component__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./components/produtos/produtos.component */ 18557);
/* harmony import */ var _components_produtos_modal_detalhe_produto_modal_detalhe_produto_modal_component__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ./components/produtos/modal/detalhe-produto-modal/detalhe-produto-modal.component */ 62892);
/* harmony import */ var _components_produtos_modal_confirmar_exclusao_produto_confirmar_exclusao_produto_component__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ./components/produtos/modal/confirmar-exclusao-produto/confirmar-exclusao-produto.component */ 19998);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @angular/core */ 17705);





















class ProdutosSharedModule {
  static {
    this.ɵfac = function ProdutosSharedModule_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ProdutosSharedModule)();
    };
  }
  static {
    this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵdefineNgModule"]({
      type: ProdutosSharedModule
    });
  }
  static {
    this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵdefineInjector"]({
      providers: [primeng_api__WEBPACK_IMPORTED_MODULE_15__.MessageService, primeng_dynamicdialog__WEBPACK_IMPORTED_MODULE_7__.DialogService],
      imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_16__.SharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.ReactiveFormsModule, primeng_dropdown__WEBPACK_IMPORTED_MODULE_5__.DropdownModule, primeng_toast__WEBPACK_IMPORTED_MODULE_2__.ToastModule, primeng_button__WEBPACK_IMPORTED_MODULE_3__.ButtonModule, primeng_tag__WEBPACK_IMPORTED_MODULE_4__.TagModule, primeng_progressspinner__WEBPACK_IMPORTED_MODULE_6__.ProgressSpinnerModule, primeng_dynamicdialog__WEBPACK_IMPORTED_MODULE_7__.DynamicDialogModule, primeng_inputswitch__WEBPACK_IMPORTED_MODULE_8__.InputSwitchModule, primeng_inputtext__WEBPACK_IMPORTED_MODULE_9__.InputTextModule, primeng_dialog__WEBPACK_IMPORTED_MODULE_10__.DialogModule, primeng_editor__WEBPACK_IMPORTED_MODULE_11__.EditorModule, primeng_radiobutton__WEBPACK_IMPORTED_MODULE_12__.RadioButtonModule, _angular_cdk_drag_drop__WEBPACK_IMPORTED_MODULE_13__.DragDropModule, src_app_pages_conjunto_de_dados_components_inserir_conj_dados_imagem_capa_imagem_capa_module__WEBPACK_IMPORTED_MODULE_14__.ImagemCapaModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.ReactiveFormsModule, primeng_dropdown__WEBPACK_IMPORTED_MODULE_5__.DropdownModule, primeng_toast__WEBPACK_IMPORTED_MODULE_2__.ToastModule, primeng_button__WEBPACK_IMPORTED_MODULE_3__.ButtonModule, primeng_progressspinner__WEBPACK_IMPORTED_MODULE_6__.ProgressSpinnerModule, primeng_dynamicdialog__WEBPACK_IMPORTED_MODULE_7__.DynamicDialogModule, primeng_inputswitch__WEBPACK_IMPORTED_MODULE_8__.InputSwitchModule, primeng_inputtext__WEBPACK_IMPORTED_MODULE_9__.InputTextModule, primeng_editor__WEBPACK_IMPORTED_MODULE_11__.EditorModule, primeng_radiobutton__WEBPACK_IMPORTED_MODULE_12__.RadioButtonModule, _angular_cdk_drag_drop__WEBPACK_IMPORTED_MODULE_13__.DragDropModule, src_app_pages_conjunto_de_dados_components_inserir_conj_dados_imagem_capa_imagem_capa_module__WEBPACK_IMPORTED_MODULE_14__.ImagemCapaModule]
    });
  }
}
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵsetNgModuleScope"](ProdutosSharedModule, {
    declarations: [_components_produtos_produtos_component__WEBPACK_IMPORTED_MODULE_17__.ProdutosComponent, _components_produtos_modal_detalhe_produto_modal_detalhe_produto_modal_component__WEBPACK_IMPORTED_MODULE_18__.DetalheProdutoModalComponent, _components_produtos_modal_confirmar_exclusao_produto_confirmar_exclusao_produto_component__WEBPACK_IMPORTED_MODULE_19__.ConfirmarExclusaoProdutoComponent],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_16__.SharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.ReactiveFormsModule, primeng_dropdown__WEBPACK_IMPORTED_MODULE_5__.DropdownModule, primeng_toast__WEBPACK_IMPORTED_MODULE_2__.ToastModule, primeng_button__WEBPACK_IMPORTED_MODULE_3__.ButtonModule, primeng_tag__WEBPACK_IMPORTED_MODULE_4__.TagModule, primeng_progressspinner__WEBPACK_IMPORTED_MODULE_6__.ProgressSpinnerModule, primeng_dynamicdialog__WEBPACK_IMPORTED_MODULE_7__.DynamicDialogModule, primeng_inputswitch__WEBPACK_IMPORTED_MODULE_8__.InputSwitchModule, primeng_inputtext__WEBPACK_IMPORTED_MODULE_9__.InputTextModule, primeng_dialog__WEBPACK_IMPORTED_MODULE_10__.DialogModule, primeng_editor__WEBPACK_IMPORTED_MODULE_11__.EditorModule, primeng_radiobutton__WEBPACK_IMPORTED_MODULE_12__.RadioButtonModule, _angular_cdk_drag_drop__WEBPACK_IMPORTED_MODULE_13__.DragDropModule, src_app_pages_conjunto_de_dados_components_inserir_conj_dados_imagem_capa_imagem_capa_module__WEBPACK_IMPORTED_MODULE_14__.ImagemCapaModule],
    exports: [_components_produtos_produtos_component__WEBPACK_IMPORTED_MODULE_17__.ProdutosComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.ReactiveFormsModule, primeng_dropdown__WEBPACK_IMPORTED_MODULE_5__.DropdownModule, primeng_toast__WEBPACK_IMPORTED_MODULE_2__.ToastModule, primeng_button__WEBPACK_IMPORTED_MODULE_3__.ButtonModule, primeng_progressspinner__WEBPACK_IMPORTED_MODULE_6__.ProgressSpinnerModule, primeng_dynamicdialog__WEBPACK_IMPORTED_MODULE_7__.DynamicDialogModule, primeng_inputswitch__WEBPACK_IMPORTED_MODULE_8__.InputSwitchModule, primeng_inputtext__WEBPACK_IMPORTED_MODULE_9__.InputTextModule, primeng_editor__WEBPACK_IMPORTED_MODULE_11__.EditorModule, primeng_radiobutton__WEBPACK_IMPORTED_MODULE_12__.RadioButtonModule, _angular_cdk_drag_drop__WEBPACK_IMPORTED_MODULE_13__.DragDropModule, src_app_pages_conjunto_de_dados_components_inserir_conj_dados_imagem_capa_imagem_capa_module__WEBPACK_IMPORTED_MODULE_14__.ImagemCapaModule]
  });
})();

/***/ },

/***/ 7680
/*!***************************************************!*\
  !*** ./src/app/pages/produtos/produtos.module.ts ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ProdutosModule: () => (/* binding */ ProdutosModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var _produtos_routing_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./produtos-routing.module */ 88137);
/* harmony import */ var _produtos_shared_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./produtos-shared.module */ 15968);
/* harmony import */ var _components_buscar_produtos_buscar_produtos_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./components/buscar-produtos/buscar-produtos.component */ 6975);
/* harmony import */ var _components_inserir_produto_inserir_produto_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./components/inserir-produto/inserir-produto.component */ 15331);
/* harmony import */ var src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/shared/shared.module */ 93887);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 17705);







class ProdutosModule {
  static {
    this.ɵfac = function ProdutosModule_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ProdutosModule)();
    };
  }
  static {
    this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineNgModule"]({
      type: ProdutosModule
    });
  }
  static {
    this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineInjector"]({
      imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_5__.SharedModule, _produtos_routing_module__WEBPACK_IMPORTED_MODULE_1__.ProdutosRoutingModule, _produtos_shared_module__WEBPACK_IMPORTED_MODULE_2__.ProdutosSharedModule]
    });
  }
}
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵsetNgModuleScope"](ProdutosModule, {
    declarations: [_components_buscar_produtos_buscar_produtos_component__WEBPACK_IMPORTED_MODULE_3__.BuscarProdutosComponent, _components_inserir_produto_inserir_produto_component__WEBPACK_IMPORTED_MODULE_4__.InserirProdutoComponent],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_5__.SharedModule, _produtos_routing_module__WEBPACK_IMPORTED_MODULE_1__.ProdutosRoutingModule, _produtos_shared_module__WEBPACK_IMPORTED_MODULE_2__.ProdutosSharedModule]
  });
})();

/***/ },

/***/ 54435
/*!*********************************************************!*\
  !*** ./src/app/shared/utils/icone-tipo-recurso.util.ts ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   IMAGEM_PAINEL: () => (/* binding */ IMAGEM_PAINEL),
/* harmony export */   IMAGEM_SEM_RECURSO_PRINCIPAL: () => (/* binding */ IMAGEM_SEM_RECURSO_PRINCIPAL),
/* harmony export */   IMAGEM_TIPO_PADRAO: () => (/* binding */ IMAGEM_TIPO_PADRAO),
/* harmony export */   obterImagemTipoRecurso: () => (/* binding */ obterImagemTipoRecurso)
/* harmony export */ });
/**
 * Imagem do conjunto de dados conforme o tipo do recurso principal (tabela 'Relação do Tipo com ícone').
 * Aceita tanto o nome do tipo ('Relacional', 'Cubo Multidimensional') quanto o formato ('PostgreSQL', 'CSV').
 */
const PASTA_ICONES = 'assets/images/tipoDadoRecurso';
/** Painel/Dashboard usa a imagem padrão de conjunto de dados. */
const IMAGEM_PAINEL = 'assets/images/imagem-padrao.png';
/** Usada quando o conjunto não tem recurso principal (formato nulo). */
const IMAGEM_SEM_RECURSO_PRINCIPAL = 'assets/images/logo-padrao.svg';
/** Usada quando o formato não está na tabela. */
const IMAGEM_TIPO_PADRAO = `${PASTA_ICONES}/icone-nosql.png`;
/** Tipo → imagem. Streaming ainda não tem ícone exportado do Figma e usa a imagem padrão. */
const IMAGEM_POR_TIPO = {
  relacional: `${PASTA_ICONES}/icone-relacional.png`,
  nosql: `${PASTA_ICONES}/icone-nosql.png`,
  colunar: `${PASTA_ICONES}/icone-colunar.png`,
  painel: IMAGEM_PAINEL,
  dw: `${PASTA_ICONES}/icone-dw.png`,
  bi: `${PASTA_ICONES}/icone-bi.png`,
  vetorial: `${PASTA_ICONES}/icone-vetorial.png`,
  cubomultidimensional: `${PASTA_ICONES}/icone-cubodimencional.png`,
  buscatextual: `${PASTA_ICONES}/icone-buscatextual.png`,
  arquivoestruturado: `${PASTA_ICONES}/icone-arquivoestruturado.png`,
  documento: `${PASTA_ICONES}/icone-documento.png`,
  api: `${PASTA_ICONES}/icone-api.png`,
  streaming: IMAGEM_TIPO_PADRAO,
  datalakestorage: `${PASTA_ICONES}/icone-datalakestorage.png`,
  modeloia: `${PASTA_ICONES}/icone-modeloia.png`
};
/**
 * Formato → tipo. Power BI, Qlik e Tableau aparecem em Painel e em BI na tabela;
 * ficam como Painel (primeira linha em que aparecem).
 */
const FORMATOS_POR_TIPO = {
  relacional: ['oracle', 'sqlserver', 'mysql', 'postgresql', 'postgres'],
  nosql: ['hbase', 'mongodb', 'mongo', 'cassandra'],
  colunar: ['ssastabular', 'kudu', 'redshift', 'snowflake'],
  painel: ['powerbi', 'qlik', 'tableau', 'python', 'dashboard', 'paineldashboard'],
  dw: ['oracledw', 'sqlserverdw', 'teradata', 'bigquery', 'redshiftdw', 'snowflakedw'],
  vetorial: ['pgvector', 'milvus'],
  cubomultidimensional: ['ssasmultidimensional', 'cubo', 'multidimensional'],
  buscatextual: ['solr', 'elasticsearch'],
  arquivoestruturado: ['csv', 'parquet', 'avro', 'orc', 'json', 'xml', 'xlx', 'xlsx'],
  documento: ['pdf', 'doc', 'docx', 'txt'],
  api: ['restapi', 'soapapi', 'graphql', 'rest', 'soap'],
  streaming: ['kafka', 'flink', 'sparkstreaming'],
  datalakestorage: ['ozone', 'hdfs', 's3', 'datalake', 'storage'],
  modeloia: ['gpt', 'llama', 'deepseek', 'gemini', 'whisper']
};
const TIPO_POR_FORMATO = Object.entries(FORMATOS_POR_TIPO).reduce((acc, [tipo, formatos]) => {
  formatos.forEach(formato => acc[formato] = tipo);
  return acc;
}, {});
/** 'Cubo Multidimensional' → 'cubomultidimensional'; 'SQL Server' → 'sqlserver'. */
function normalizar(valor) {
  return valor.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
}
function obterImagemTipoRecurso(formatoOuTipo) {
  if (!formatoOuTipo) {
    return IMAGEM_SEM_RECURSO_PRINCIPAL;
  }
  const chave = normalizar(formatoOuTipo);
  const tipo = IMAGEM_POR_TIPO[chave] ? chave : TIPO_POR_FORMATO[chave];
  return tipo && IMAGEM_POR_TIPO[tipo] || IMAGEM_TIPO_PADRAO;
}

/***/ },

/***/ 56173
/*!**********************************************************************!*\
  !*** ./node_modules/rxjs/dist/esm/internal/operators/bufferCount.js ***!
  \**********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   bufferCount: () => (/* binding */ bufferCount)
/* harmony export */ });
/* harmony import */ var _util_lift__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../util/lift */ 39974);
/* harmony import */ var _OperatorSubscriber__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./OperatorSubscriber */ 54360);
/* harmony import */ var _util_arrRemove__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../util/arrRemove */ 57908);



function bufferCount(bufferSize, startBufferEvery = null) {
  startBufferEvery = startBufferEvery !== null && startBufferEvery !== void 0 ? startBufferEvery : bufferSize;
  return (0,_util_lift__WEBPACK_IMPORTED_MODULE_0__.operate)((source, subscriber) => {
    let buffers = [];
    let count = 0;
    source.subscribe((0,_OperatorSubscriber__WEBPACK_IMPORTED_MODULE_1__.createOperatorSubscriber)(subscriber, value => {
      let toEmit = null;
      if (count++ % startBufferEvery === 0) {
        buffers.push([]);
      }
      for (const buffer of buffers) {
        buffer.push(value);
        if (bufferSize <= buffer.length) {
          toEmit = toEmit !== null && toEmit !== void 0 ? toEmit : [];
          toEmit.push(buffer);
        }
      }
      if (toEmit) {
        for (const buffer of toEmit) {
          (0,_util_arrRemove__WEBPACK_IMPORTED_MODULE_2__.arrRemove)(buffers, buffer);
          subscriber.next(buffer);
        }
      }
    }, () => {
      for (const buffer of buffers) {
        subscriber.next(buffer);
      }
      subscriber.complete();
    }, undefined, () => {
      buffers = null;
    }));
  });
}
//# sourceMappingURL=bufferCount.js.map

/***/ },

/***/ 19852
/*!*****************************************************************!*\
  !*** ./node_modules/rxjs/dist/esm/internal/operators/reduce.js ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   reduce: () => (/* binding */ reduce)
/* harmony export */ });
/* harmony import */ var _scanInternals__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./scanInternals */ 46649);
/* harmony import */ var _util_lift__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../util/lift */ 39974);


function reduce(accumulator, seed) {
  return (0,_util_lift__WEBPACK_IMPORTED_MODULE_1__.operate)((0,_scanInternals__WEBPACK_IMPORTED_MODULE_0__.scanInternals)(accumulator, seed, arguments.length >= 2, false, true));
}
//# sourceMappingURL=reduce.js.map

/***/ },

/***/ 56594
/*!******************************************************************!*\
  !*** ./node_modules/rxjs/dist/esm/internal/operators/toArray.js ***!
  \******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   toArray: () => (/* binding */ toArray)
/* harmony export */ });
/* harmony import */ var _reduce__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./reduce */ 19852);
/* harmony import */ var _util_lift__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../util/lift */ 39974);


const arrReducer = (arr, value) => (arr.push(value), arr);
function toArray() {
  return (0,_util_lift__WEBPACK_IMPORTED_MODULE_1__.operate)((source, subscriber) => {
    (0,_reduce__WEBPACK_IMPORTED_MODULE_0__.reduce)(arrReducer, [])(source).subscribe(subscriber);
  });
}
//# sourceMappingURL=toArray.js.map

/***/ }

}]);