"use strict";
(self["webpackChunkultima_cli"] = self["webpackChunkultima_cli"] || []).push([["src_app_pages_portal_portal_module_ts"],{

/***/ 22662
/*!********************************************************************************************!*\
  !*** ./src/app/modules/core/services/buscar-solicitacao-dados/buscar-solicitacao-dados.ts ***!
  \********************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BuscarSolicitacaoDadosService: () => (/* binding */ BuscarSolicitacaoDadosService)
/* harmony export */ });
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common/http */ 58989);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../environments/environment */ 45312);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 17705);




class BuscarSolicitacaoDadosService {
  constructor(http) {
    this.http = http;
    this.apiUrl = _environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.apiBuscarSolcitacoes;
  }
  obterSolicitacoes() {
    return this.http.get(this.apiUrl);
  }
  obterSolicitacoesPorStatus(status) {
    if (status === 'all') {
      return this.obterSolicitacoes();
    }
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_0__.HttpParams().set('status', status);
    return this.http.get(this.apiUrl, {
      params
    });
  }
  /**
   * Retorna todas as solicitações que atendem aos filtros informados.
   * O backend não pagina esse endpoint — a paginação é feita no frontend.
   */
  obterSolicitacoesFiltradas(status, orgao, gestorDado) {
    let params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_0__.HttpParams();
    if (status && status !== 'all') {
      params = params.set('status', status);
    }
    if (orgao != null) {
      params = params.set('orgao', orgao.toString());
    }
    if (gestorDado != null) {
      params = params.set('gestorDado', gestorDado.toString());
    }
    return this.http.get(this.apiUrl, {
      params
    });
  }
  static {
    this.ɵfac = function BuscarSolicitacaoDadosService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || BuscarSolicitacaoDadosService)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_0__.HttpClient));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
      token: BuscarSolicitacaoDadosService,
      factory: BuscarSolicitacaoDadosService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ },

/***/ 5279
/*!********************************************************************!*\
  !*** ./src/app/modules/core/services/etiqueta/etiqueta.service.ts ***!
  \********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EtiquetaService: () => (/* binding */ EtiquetaService)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 96354);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../environments/environment */ 45312);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common/http */ 58989);




class EtiquetaService {
  constructor(http) {
    this.http = http;
  }
  listar() {
    return this.http.get(`${_environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.apiEquiteta}/listar-filtro`).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_0__.map)(response => response.map(item => ({
      code: item.id,
      name: item.nome,
      sigla: item.sigla,
      quantity: item.quantidadeConjuntosDados
    }))));
  }
  static {
    this.ɵfac = function EtiquetaService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || EtiquetaService)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpClient));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
      token: EtiquetaService,
      factory: EtiquetaService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ },

/***/ 7782
/*!*********************************************************************!*\
  !*** ./src/app/modules/core/services/power-bi/paineisbi.service.ts ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PaineisBIService: () => (/* binding */ PaineisBIService)
/* harmony export */ });
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common/http */ 58989);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 96354);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../environments/environment */ 45312);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 17705);





class PaineisBIService {
  constructor(http) {
    this.http = http;
  }
  buscarPaneis(idConjuntoDado) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_0__.HttpParams().set('idConjuntoDado', String(idConjuntoDado));
    return this.http.get(_environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.apiPaineisBI, {
      params
    }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_1__.map)(res => {
      const lista = Array.isArray(res) ? res : res?.paineis ?? [];
      return lista.map(p => ({
        ...p,
        embedUrl: this.toEmbedUrl(p.embedUrl, p.id)
      }));
    }));
  }
  toEmbedUrl(embedUrl, reportId) {
    if (!embedUrl) {
      return embedUrl;
    }
    if (embedUrl.includes('reportEmbed')) {
      return embedUrl;
    }
    const match = embedUrl.match(/\/groups\/([^/]+)\/reports\/([^/?]+)/);
    if (!match) {
      return embedUrl;
    }
    const groupId = match[1];
    const rId = match[2] || reportId;
    return `https://app.powerbi.com/reportEmbed?reportId=${rId}&groupId=${groupId}`;
  }
  static {
    this.ɵfac = function PaineisBIService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || PaineisBIService)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_0__.HttpClient));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjectable"]({
      token: PaineisBIService,
      factory: PaineisBIService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ },

/***/ 1557
/*!**************************************************************************!*\
  !*** ./src/app/modules/core/services/tipo-acesso/tipo-acesso.service.ts ***!
  \**************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TipoAcessoService: () => (/* binding */ TipoAcessoService)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 7673);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 99437);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 96354);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../environments/environment */ 45312);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common/http */ 58989);




class TipoAcessoService {
  constructor(http) {
    this.http = http;
  }
  listar() {
    return this.http.get(`${_environments_environment__WEBPACK_IMPORTED_MODULE_3__.environment.apiConjuntoDados}/opcoes-tipo-acesso`).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.map)(items => (items ?? []).map(item => ({
      code: item.id ?? item.code,
      name: item.nome ?? '',
      descricao: item.descricao ?? item.nome ?? ''
    }))), (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.of)([])));
  }
  static {
    this.ɵfac = function TipoAcessoService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || TipoAcessoService)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_5__.HttpClient));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineInjectable"]({
      token: TipoAcessoService,
      factory: TipoAcessoService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ },

/***/ 68747
/*!************************************************************!*\
  !*** ./src/app/modules/core/services/tipo/tipo.service.ts ***!
  \************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TipoService: () => (/* binding */ TipoService)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 96354);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../environments/environment */ 45312);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common/http */ 58989);




class TipoService {
  constructor(http) {
    this.http = http;
  }
  listar() {
    return this.http.get(`${_environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.apiTipo}/listar-filtro`).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_0__.map)(response => response.map(item => ({
      code: item.id,
      name: item.nome,
      sigla: item.sigla,
      quantity: item.quantidadeConjuntosDados
    }))));
  }
  static {
    this.ɵfac = function TipoService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || TipoService)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpClient));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
      token: TipoService,
      factory: TipoService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ },

/***/ 72463
/*!****************************************************************************************!*\
  !*** ./src/app/pages/portal/components/buscar-adicional/buscar-adicional.component.ts ***!
  \****************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BuscarAdicionalComponent: () => (/* binding */ BuscarAdicionalComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 18530);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs/operators */ 12498);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs/operators */ 56977);
/* harmony import */ var _modal_busca_avancada_modal_busca_avancada_modal_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./modal/busca-avancada-modal/busca-avancada-modal.component */ 50033);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var src_app_modules_core_services_orgao_orgao_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/modules/core/services/orgao/orgao.service */ 46277);
/* harmony import */ var primeng_dynamicdialog__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! primeng/dynamicdialog */ 32100);
/* harmony import */ var _shared_components_options_button_options_button_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../shared/components/options-button/options-button.component */ 30629);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! primeng/button */ 81141);
/* harmony import */ var primeng_dropdown__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! primeng/dropdown */ 88150);











class BuscarAdicionalComponent {
  constructor(fb, orgaoService, dialogService) {
    this.fb = fb;
    this.orgaoService = orgaoService;
    this.dialogService = dialogService;
    this.ordenacao = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
    this.filtroOrgaos = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
    this.filtroAvancado = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
    this.orgaoAtivo = null;
    this.showModalFiltros = false;
    this.options = [{
      name: 'Mais recentes',
      value: 'recentes'
    }, {
      name: 'Mais acessados',
      value: 'acessados'
    }];
    this.orgaos = [{
      name: 'TODOS',
      code: -1,
      selected: true
    }];
    // Reinicializado em ngOnInit para suportar reuso de instância pelo Angular router
    this.destroy$ = new rxjs__WEBPACK_IMPORTED_MODULE_1__.Subject();
  }
  ngOnInit() {
    // Garante Subject limpo a cada ciclo de vida (evita Subject já completado)
    this.destroy$ = new rxjs__WEBPACK_IMPORTED_MODULE_1__.Subject();
    // Reset de estado ao (re)entrar na tela
    this.filtrosAvancados = undefined;
    this.orgaos = [{
      name: 'TODOS',
      code: -1,
      selected: true
    }];
    this.form = this.fb.group({
      ordenacao: ['recentes']
    });
    this.fetchFiltroOrgaos();
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
    // Fecha dialog aberto para não deixar overlay órfão após navegação
    if (this.ref) {
      this.ref.close();
    }
  }
  fetchFiltroOrgaos() {
    this.orgaos = [{
      name: 'TODOS',
      code: -1,
      selected: true
    }];
    this.orgaoService.listar().pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.takeUntil)(this.destroy$), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.retry)(2)).subscribe({
      next: data => {
        const top = data.filter(o => o.quantity != null && o.quantity > 0).sort((a, b) => (b.quantity ?? 0) - (a.quantity ?? 0)).slice(0, 4).map(({
          quantity,
          ...rest
        }) => ({
          ...rest,
          name: rest.sigla || rest.name
        }));
        this.orgaos = [{
          name: 'TODOS',
          code: -1,
          selected: true
        }, ...top];
      },
      error: error => {
        console.error('Error fetching órgãos', error);
      }
    });
  }
  redefinir() {
    this.filtrosAvancados = undefined;
    this.form?.patchValue({
      ordenacao: 'recentes'
    }, {
      emitEvent: false
    });
  }
  onChange(event) {
    this.ordenacao.emit(event.value);
  }
  onChangeFiltroOrgaos(event) {
    this.filtroOrgaos.emit(event);
  }
  openFiltrosAvancados() {
    this.ref = this.dialogService.open(_modal_busca_avancada_modal_busca_avancada_modal_component__WEBPACK_IMPORTED_MODULE_4__.BuscaAvancadaModalComponent, {
      header: 'Filtro Avançado de Conjuntos de Dados',
      styleClass: 'custom-modal',
      data: {
        filtros: this.filtrosAvancados,
        onClear: () => {
          this.filtrosAvancados = undefined;
          this.filtroAvancado.emit(null);
        }
      }
    });
    this.ref.onClose.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.takeUntil)(this.destroy$)).subscribe(filtrosSelecionados => {
      if (!filtrosSelecionados) {
        return;
      }
      this.filtrosAvancados = filtrosSelecionados;
      this.filtroAvancado.emit(filtrosSelecionados);
    });
  }
  static {
    this.ɵfac = function BuscarAdicionalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || BuscarAdicionalComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_modules_core_services_orgao_orgao_service__WEBPACK_IMPORTED_MODULE_6__.OrgaoService), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](primeng_dynamicdialog__WEBPACK_IMPORTED_MODULE_7__.DialogService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: BuscarAdicionalComponent,
      selectors: [["app-buscar-adicional"]],
      inputs: {
        orgaoAtivo: "orgaoAtivo"
      },
      outputs: {
        ordenacao: "ordenacao",
        filtroOrgaos: "filtroOrgaos",
        filtroAvancado: "filtroAvancado"
      },
      standalone: false,
      decls: 10,
      vars: 4,
      consts: [[3, "formGroup"], [1, "container"], [1, "orgaos"], [3, "changeFiltroOrgaos", "options", "selecionado"], [1, "avancado"], ["label", "Filtros Avan\u00E7ados", 1, "outline-custom-button", 3, "click"], [1, "ordenar"], ["id", "rotulo-ordenar", 1, "ordenar-rotulo"], ["optionLabel", "name", "optionValue", "value", "formControlName", "ordenacao", "ariaLabelledBy", "rotulo-ordenar", 3, "onChange", "options"]],
      template: function BuscarAdicionalComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "form", 0)(1, "div", 1)(2, "div", 2)(3, "app-options-button", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("changeFiltroOrgaos", function BuscarAdicionalComponent_Template_app_options_button_changeFiltroOrgaos_3_listener($event) {
            return ctx.onChangeFiltroOrgaos($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "div", 4)(5, "p-button", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function BuscarAdicionalComponent_Template_p_button_click_5_listener() {
            return ctx.openFiltrosAvancados();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "div", 6)(7, "span", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8, "Ordenar por:");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "p-dropdown", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("onChange", function BuscarAdicionalComponent_Template_p_dropdown_onChange_9_listener($event) {
            return ctx.onChange($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()();
        }
        if (rf & 2) {
          let tmp_2_0;
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("formGroup", ctx.form);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("options", ctx.orgaos)("selecionado", (tmp_2_0 = ctx.orgaoAtivo) !== null && tmp_2_0 !== undefined ? tmp_2_0 : -1);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("options", ctx.options);
        }
      },
      dependencies: [_shared_components_options_button_options_button_component__WEBPACK_IMPORTED_MODULE_8__.OptionsButtonComponent, primeng_button__WEBPACK_IMPORTED_MODULE_9__.Button, _angular_forms__WEBPACK_IMPORTED_MODULE_5__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControlName, primeng_dropdown__WEBPACK_IMPORTED_MODULE_10__.Dropdown],
      styles: [".container[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 124.8rem;\n  min-height: 7rem;\n  margin-left: auto;\n  margin-right: auto;\n  display: flex;\n  align-items: center;\n  justify-content: flex-start;\n  gap: 1.6rem;\n  flex-wrap: wrap;\n}\n\n.ordenar[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  gap: 0.8rem;\n  margin-left: 1.6rem;\n}\n\n.ordenar-rotulo[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n  font-weight: 600;\n  color: #646464;\n  white-space: nowrap;\n}\n\n.ordenar[_ngcontent-%COMP%]     .p-select {\n  width: 17.8rem;\n}\n\n.orgaos[_ngcontent-%COMP%] {\n  flex: 1 1 0%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.8rem;\n  overflow-x: auto;\n}\n\n.avancado[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  display: flex;\n  margin-left: auto;\n}\n\n  .p-input-filled .p-dropdown {\n  background-color: #fff !important;\n  width: 17.8rem;\n  height: 4rem;\n  border-radius: 0.7rem !important;\n  border: 0.2rem solid #d9d9d9 !important;\n}\n\n  .p-dropdown :hover {\n  background-color: #fff !important;\n}\n\n  .p-input-filled .p-dropdown .p-inputtext {\n  border-radius: 0.7rem;\n  font-size: 1.4rem;\n  color: #646464;\n}\n\n  .p-select-overlay .p-select-list .p-select-option {\n  font-size: 1.6rem;\n  font-weight: 600;\n  line-height: 100%;\n  color: #646464;\n}\n\n  app-buscar-adicional p-button.outline-custom-button .p-button {\n  background: transparent !important;\n  border: 2px solid #d9d9d9 !important;\n  color: #646464 !important;\n  width: 17rem;\n  height: 4rem;\n  border-radius: 0.7rem;\n  padding: 0.8rem;\n  font-weight: 600;\n  font-size: 1.6rem;\n  text-align: center;\n  line-height: 100%;\n}\n\n  .custom-modal.p-dialog {\n  width: 124.8rem !important;\n  max-height: 96% !important;\n}\n  .custom-modal.p-dialog .p-dialog-header {\n  height: 6rem !important;\n  border-bottom: 0.1rem solid #e7e7e7;\n}\n  .custom-modal.p-dialog .p-dialog-header .p-dialog-title {\n  font-size: 2.4rem;\n  font-weight: 700;\n  color: #18181b;\n}\n  .custom-modal.p-dialog .p-dialog-footer {\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  height: 6rem !important;\n  border-top: 0.1rem solid #c5d3de;\n}\n\n@media (max-width: 767px) {\n  [_nghost-%COMP%]   .container[_ngcontent-%COMP%] {\n    max-width: 39rem;\n    width: 100%;\n    margin-inline: auto;\n    padding-block: 1.2rem;\n    height: auto;\n    display: flex;\n    flex-direction: column;\n    align-items: stretch;\n    justify-content: flex-start;\n    gap: 0.8rem;\n  }\n  [_nghost-%COMP%]   .ordenar[_ngcontent-%COMP%], \n   [_nghost-%COMP%]   .orgaos[_ngcontent-%COMP%], \n   [_nghost-%COMP%]   .avancado[_ngcontent-%COMP%] {\n    width: 90% !important;\n    margin-left: 0;\n  }\n  [_nghost-%COMP%]     .p-input-filled .p-dropdown {\n    width: 100% !important;\n    height: 4.8rem;\n  }\n  [_nghost-%COMP%]   .orgaos[_ngcontent-%COMP%] {\n    justify-content: flex-start;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: 0.8rem 0.6rem;\n    overflow-x: auto;\n  }\n  [_nghost-%COMP%]   .orgaos[_ngcontent-%COMP%] {\n    min-width: 0;\n    max-width: 100%;\n  }\n  [_nghost-%COMP%]     app-options-button {\n    display: block;\n    width: 100%;\n  }\n  [_nghost-%COMP%]     app-options-button .container, \n   [_nghost-%COMP%]     app-options-button .options, \n   [_nghost-%COMP%]     app-options-button .wrapper, \n   [_nghost-%COMP%]     app-options-button .grid {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 0.8rem 0.6rem;\n    width: 100%;\n  }\n  [_nghost-%COMP%]     app-buscar-adicional p-button.outline-custom-button .p-button {\n    width: 100% !important;\n    height: 4.8rem;\n  }\n  [_nghost-%COMP%]     .custom-modal.p-dialog {\n    width: 90vw !important;\n    max-width: 39rem !important;\n  }\n}\n@media (min-width: 1400px) and (max-width: 1800px) {\n    .custom-modal.p-dialog {\n    width: 95vw !important;\n  }\n}\n  .custom-modal.p-dialog {\n  width: 104rem !important;\n  max-width: 95vw !important;\n}"]
    });
  }
}

/***/ },

/***/ 50033
/*!***********************************************************************************************************************!*\
  !*** ./src/app/pages/portal/components/buscar-adicional/modal/busca-avancada-modal/busca-avancada-modal.component.ts ***!
  \***********************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BuscaAvancadaModalComponent: () => (/* binding */ BuscaAvancadaModalComponent),
/* harmony export */   lerTotalConjuntos: () => (/* binding */ lerTotalConjuntos),
/* harmony export */   ocultarContagensZeradas: () => (/* binding */ ocultarContagensZeradas)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 7673);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 99437);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var primeng_dynamicdialog__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! primeng/dynamicdialog */ 32100);
/* harmony import */ var src_app_modules_core_services_orgao_orgao_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/modules/core/services/orgao/orgao.service */ 46277);
/* harmony import */ var src_app_modules_core_services_produto_produto_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/modules/core/services/produto/produto.service */ 20601);
/* harmony import */ var src_app_modules_core_services_area_tematica_area_tematica_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/modules/core/services/area-tematica/area-tematica.service */ 46289);
/* harmony import */ var src_app_modules_core_services_etiqueta_etiqueta_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/modules/core/services/etiqueta/etiqueta.service */ 5279);
/* harmony import */ var src_app_modules_core_services_tipo_tipo_service__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! src/app/modules/core/services/tipo/tipo.service */ 68747);
/* harmony import */ var src_app_modules_core_services_conjunto_dados_conjunto_dados_service__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! src/app/modules/core/services/conjunto-dados/conjunto-dados.service */ 34083);
/* harmony import */ var primeng_api__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! primeng/api */ 5779);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var _shared_components_selected_tags_selected_tags_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../../../shared/components/selected-tags/selected-tags.component */ 7597);
/* harmony import */ var _shared_components_search_select_search_select_component__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../../../shared/components/search-select/search-select.component */ 8613);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! primeng/button */ 81141);














function BuscaAvancadaModalComponent_app_selected_tags_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "app-selected-tags", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("tagRemoved", function BuscaAvancadaModalComponent_app_selected_tags_5_Template_app_selected_tags_tagRemoved_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.removerOrgao($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("label", "\u00D3rg\u00E3os:")("selectedTags", ctx_r1.orgaosSelecionados);
  }
}
function BuscaAvancadaModalComponent_app_selected_tags_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "app-selected-tags", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("tagRemoved", function BuscaAvancadaModalComponent_app_selected_tags_6_Template_app_selected_tags_tagRemoved_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.removerProduto($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("label", "Produtos:")("selectedTags", ctx_r1.produtosSelecionados);
  }
}
function BuscaAvancadaModalComponent_app_selected_tags_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "app-selected-tags", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("tagRemoved", function BuscaAvancadaModalComponent_app_selected_tags_7_Template_app_selected_tags_tagRemoved_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r4);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.removerArea($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("label", "\u00C1reas Tem\u00E1ticas:")("selectedTags", ctx_r1.areasSelecionados);
  }
}
function BuscaAvancadaModalComponent_app_selected_tags_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "app-selected-tags", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("tagRemoved", function BuscaAvancadaModalComponent_app_selected_tags_8_Template_app_selected_tags_tagRemoved_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r5);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.removerEtiqueta($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("label", "Tags:")("selectedTags", ctx_r1.etiquetasSelecionados);
  }
}
function BuscaAvancadaModalComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r1.orgaosSelecionados.length);
  }
}
function BuscaAvancadaModalComponent_div_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "i", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2, " Carregando \u00F3rg\u00E3os... ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function BuscaAvancadaModalComponent_div_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "i", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "button", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BuscaAvancadaModalComponent_div_17_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r6);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.retryFetchOrgaos());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](4, "i", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, " Tentar novamente ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", ctx_r1.orgaosError, " ");
  }
}
function BuscaAvancadaModalComponent_app_search_select_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "app-search-select", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("changeOption", function BuscaAvancadaModalComponent_app_search_select_18_Template_app_search_select_changeOption_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r7);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.changeOrgaosFilter($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("options", ctx_r1.orgaosFilter);
  }
}
function BuscaAvancadaModalComponent_div_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "i", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2, " Nenhum \u00F3rg\u00E3o dispon\u00EDvel ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function BuscaAvancadaModalComponent_div_24_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r1.produtosSelecionados.length);
  }
}
function BuscaAvancadaModalComponent_div_31_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r1.areasSelecionados.length);
  }
}
function BuscaAvancadaModalComponent_div_38_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r1.etiquetasSelecionados.length);
  }
}
function BuscaAvancadaModalComponent_div_42_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r1.textoTotalEncontrado);
  }
}
const ocultarContagensZeradas = opcoes => opcoes.length > 0 && opcoes.every(opcao => !opcao.quantity) ? opcoes.map(opcao => ({
  ...opcao,
  quantity: undefined
})) : opcoes;
const lerTotalConjuntos = resposta => {
  const total = resposta?.quantidadeConjuntosDados;
  return typeof total === 'number' && Number.isFinite(total) && total >= 0 ? total : null;
};
const possuiFiltros = filtros => Object.values(filtros).some(ids => ids.length > 0);
const mapearTipo = item => ({
  code: item.id ?? item.tipoId ?? item.code,
  name: item.nome ?? item.descricao ?? item.name ?? '',
  sigla: item.sigla,
  quantity: item.quantidadeConjuntosDados ?? item.quantity
});
class BuscaAvancadaModalComponent {
  constructor(config, ref, orgaoService, produtoService, areaTematicaService, etiquetaService, tipoService, conjuntoDadosService, messageService) {
    this.config = config;
    this.ref = ref;
    this.orgaoService = orgaoService;
    this.produtoService = produtoService;
    this.areaTematicaService = areaTematicaService;
    this.etiquetaService = etiquetaService;
    this.tipoService = tipoService;
    this.conjuntoDadosService = conjuntoDadosService;
    this.messageService = messageService;
    this.orgaosSelecionados = [];
    this.produtosSelecionados = [];
    this.areasSelecionados = [];
    this.etiquetasSelecionados = [];
    this.tiposSelecionados = [];
    this.orgaosFilter = [];
    this.produtosFilter = [];
    this.areasFilter = [];
    this.etiquetasFilter = [];
    this.tiposFilter = [];
    this.isLoadingOrgaos = false;
    this.orgaosError = null;
    this.totalConjuntosEncontrados = null;
    this.requisicaoTotal = 0;
  }
  ngOnInit() {
    const data = this.config.data;
    this.filtrosIniciais = data?.filtros;
    this.getFilters();
    this.consultarTotalInicial();
  }
  getFilters() {
    this.fetchOrgaos();
    this.fetchProdutos();
    this.fetchAreas();
    this.fetchEtiquetas();
    this.fetchTipos();
  }
  formatDisplayName(sigla, nome) {
    if (sigla && nome) {
      return `${sigla} - ${nome}`;
    }
    return sigla || nome || '';
  }
  pesquisar() {
    if (this.orgaosSelecionados.length === 0 && this.produtosSelecionados.length === 0 && this.areasSelecionados.length === 0 && this.etiquetasSelecionados.length === 0 && this.tiposSelecionados.length === 0) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Atenção',
        detail: 'Nenhum filtro foi selecionado. Escolha ao menos um item para aplicar o filtro.',
        life: 5000
      });
      return;
    }
    const departamentoIds = this.orgaosSelecionados.map(item => item.id);
    const produtoIds = this.produtosSelecionados.map(item => item.id);
    const areaTematicaIds = this.areasSelecionados.map(item => item.id);
    const tipoIds = this.tiposSelecionados.map(item => item.id);
    const etiquetaIds = this.etiquetasSelecionados.map(item => item.id);
    this.ref.close({
      departamentoIds,
      areaTematicaIds,
      produtoIds,
      tipoIds,
      etiquetaIds,
      totalConjuntos: this.getTotal()
    });
  }
  limparFiltros() {
    this.orgaosSelecionados = [];
    this.produtosSelecionados = [];
    this.areasSelecionados = [];
    this.etiquetasSelecionados = [];
    this.tiposSelecionados = [];
    this.orgaosFilter.forEach(item => item.selected = false);
    this.produtosFilter.forEach(item => item.selected = false);
    this.areasFilter.forEach(item => item.selected = false);
    this.etiquetasFilter.forEach(item => item.selected = false);
    this.tiposFilter.forEach(item => item.selected = false);
    const filtrosVazios = {
      departamentoIds: [],
      produtoIds: [],
      areaTematicaIds: [],
      tipoIds: [],
      etiquetaIds: []
    };
    this.filtrosIniciais = undefined;
    this.descartarTotal();
    this.getFilters();
    const data = this.config.data;
    if (data && typeof data.onClear === 'function') {
      data.onClear();
    }
  }
  temFiltrosSelecionados() {
    return this.orgaosSelecionados.length > 0 || this.produtosSelecionados.length > 0 || this.areasSelecionados.length > 0 || this.etiquetasSelecionados.length > 0 || this.tiposSelecionados.length > 0;
  }
  fecharSemSalvar() {
    this.ref.close();
  }
  removerOrgao(tag) {
    this.orgaosSelecionados = this.orgaosSelecionados.filter(o => o.id !== tag.id);
    const item = this.orgaosFilter.find(o => o.code === tag.id);
    if (item) {
      item.selected = false;
    }
    this.atualizarFiltros();
  }
  removerProduto(tag) {
    this.produtosSelecionados = this.produtosSelecionados.filter(o => o.id !== tag.id);
    const item = this.produtosFilter.find(o => o.code === tag.id);
    if (item) {
      item.selected = false;
    }
    this.atualizarFiltros();
  }
  removerArea(tag) {
    this.areasSelecionados = this.areasSelecionados.filter(o => o.id !== tag.id);
    const item = this.areasFilter.find(o => o.code === tag.id);
    if (item) {
      item.selected = false;
    }
    this.atualizarFiltros();
  }
  removerEtiqueta(tag) {
    this.etiquetasSelecionados = this.etiquetasSelecionados.filter(o => o.id !== tag.id);
    const item = this.etiquetasFilter.find(o => o.code === tag.id);
    if (item) {
      item.selected = false;
    }
    this.atualizarFiltros();
  }
  removerTipo(tag) {
    this.tiposSelecionados = this.tiposSelecionados.filter(o => o.id !== tag.id);
    const item = this.tiposFilter.find(o => o.code === tag.id);
    if (item) {
      item.selected = false;
    }
    this.atualizarFiltros();
  }
  changeOrgaosFilter(item) {
    if (item.selected) {
      this.orgaosSelecionados.push({
        id: item.code,
        label: item.name
      });
    } else {
      this.orgaosSelecionados = this.orgaosSelecionados.filter(o => o.id !== item.code);
    }
    this.atualizarFiltros();
  }
  changeProdutosFilter(item) {
    if (item.selected) {
      this.produtosSelecionados.push({
        id: item.code,
        label: item.sigla ?? item.name
      });
    } else {
      this.produtosSelecionados = this.produtosSelecionados.filter(o => o.id !== item.code);
    }
    this.atualizarFiltros();
  }
  changeAreasFilter(item) {
    if (item.selected) {
      this.areasSelecionados.push({
        id: item.code,
        label: item.sigla ?? item.name
      });
    } else {
      this.areasSelecionados = this.areasSelecionados.filter(o => o.id !== item.code);
    }
    this.atualizarFiltros();
  }
  changeEtiquetasFilter(item) {
    if (item.selected) {
      this.etiquetasSelecionados.push({
        id: item.code,
        label: item.sigla ?? item.name
      });
    } else {
      this.etiquetasSelecionados = this.etiquetasSelecionados.filter(o => o.id !== item.code);
    }
    this.atualizarFiltros();
  }
  changeTiposFilter(item) {
    if (item.selected) {
      this.tiposSelecionados = [...this.tiposSelecionados, {
        id: item.code,
        label: item.sigla || item.name
      }];
    } else {
      this.tiposSelecionados = this.tiposSelecionados.filter(o => o.id !== item.code);
    }
    this.atualizarFiltros();
  }
  fetchOrgaos() {
    this.isLoadingOrgaos = true;
    this.orgaosError = null;
    this.orgaoService.listar().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_1__.catchError)(error => {
      this.isLoadingOrgaos = false;
      if (error.status === 404) {
        console.warn('[BuscaAvancadaModal.fetchOrgaos] Nenhum órgão encontrado (404)');
        this.orgaosError = 'Nenhum órgão encontrado';
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.of)([]);
      } else {
        console.error('[BuscaAvancadaModal.fetchOrgaos] Erro ao carregar órgãos:', {
          status: error.status,
          message: error.message,
          url: error.url
        });
        this.orgaosError = 'Erro ao carregar órgãos. Tente novamente.';
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.of)([]);
      }
    })).subscribe(data => {
      this.isLoadingOrgaos = false;
      if (data && data.length > 0) {
        const selecionados = this.filtrosIniciais?.departamentoIds ?? [];
        this.orgaosFilter = data.map(item => ({
          ...item,
          name: this.formatDisplayName(item.sigla, item.name),
          selected: selecionados.includes(item.code)
        }));
        this.orgaosSelecionados = this.orgaosFilter.filter(o => o.selected).map(o => ({
          id: o.code,
          label: o.name
        }));
        this.orgaosError = null;
      } else {
        this.orgaosFilter = [];
        this.orgaosError = 'Nenhum órgão disponível';
      }
    });
  }
  fetchProdutos() {
    this.produtoService.listar().subscribe(data => {
      const selecionados = this.filtrosIniciais?.produtoIds ?? [];
      this.produtosFilter = data.map(item => ({
        ...item,
        selected: selecionados.includes(item.code)
      }));
      this.produtosSelecionados = this.produtosFilter.filter(o => o.selected).map(o => ({
        id: o.code,
        label: o.sigla ?? o.name
      }));
    }, error => {
      console.error('Error fetching produtos', error);
    });
  }
  fetchAreas() {
    this.areaTematicaService.buscar().subscribe(data => {
      const selecionados = this.filtrosIniciais?.areaTematicaIds ?? [];
      this.areasFilter = data.map(item => ({
        ...item,
        selected: selecionados.includes(item.code)
      }));
      this.areasSelecionados = this.areasFilter.filter(o => o.selected).map(o => ({
        id: o.code,
        label: o.sigla ?? o.name
      }));
    }, error => {
      console.error('Error fetching areas', error);
    });
  }
  fetchEtiquetas() {
    this.etiquetaService.listar().subscribe(data => {
      const selecionados = this.filtrosIniciais?.etiquetaIds ?? [];
      this.etiquetasFilter = data.map(item => ({
        ...item,
        selected: selecionados.includes(item.code)
      }));
      this.etiquetasSelecionados = this.etiquetasFilter.filter(o => o.selected).map(o => ({
        id: o.code,
        label: o.sigla ?? o.name
      }));
    }, error => {
      console.error('Error fetching areas', error);
    });
  }
  fetchTipos() {
    this.tipoService.listar().subscribe(data => {
      const selecionados = this.filtrosIniciais?.tipoIds ?? [];
      this.tiposFilter = ocultarContagensZeradas(data).map(item => ({
        ...item,
        selected: selecionados.includes(item.code)
      }));
      this.tiposSelecionados = this.tiposFilter.filter(o => o.selected).map(o => ({
        id: o.code,
        label: o.sigla ?? o.name
      }));
    }, error => {
      console.error('Error fetching areas', error);
    });
  }
  retryFetchOrgaos() {
    this.fetchOrgaos();
  }
  atualizarFiltros() {
    const request = this.filtrosSelecionados();
    if (!possuiFiltros(request)) {
      this.descartarTotal();
      this.getFilters();
      return;
    }
    const requisicao = this.iniciarConsultaTotal();
    this.conjuntoDadosService.atualizarFiltros(request).subscribe(data => {
      if (requisicao !== this.requisicaoTotal) {
        return;
      }
      this.totalConjuntosEncontrados = lerTotalConjuntos(data);
      if (this.produtosSelecionados.length === 0) {
        this.produtosFilter = data.produtos.map(item => ({
          code: item.id,
          name: item.nome,
          sigla: item.sigla,
          quantity: item.quantidadeConjuntosDados
        }));
      }
      if (this.areasSelecionados.length === 0) {
        this.areasFilter = data.areasTematicas.map(item => ({
          code: item.id,
          name: item.nome,
          sigla: item.sigla,
          quantity: item.quantidadeConjuntosDados
        }));
      }
      if (this.etiquetasSelecionados.length === 0) {
        this.etiquetasFilter = data.etiquetas.map(item => ({
          code: item.id,
          name: item.nome,
          sigla: item.sigla,
          quantity: item.quantidadeConjuntosDados
        }));
      }
      if (this.tiposSelecionados.length === 0) {
        this.tiposFilter = ocultarContagensZeradas((data.tipos ?? []).map(mapearTipo));
      }
      if (this.orgaosSelecionados.length === 0) {
        this.orgaosFilter = data.departamentos.map(item => ({
          code: item.departamentoId,
          name: this.formatDisplayName(item.sigla, item.nome),
          sigla: item.sigla,
          quantity: item.quantidadeConjuntosDados
        }));
      }
    }, error => {
      if (requisicao === this.requisicaoTotal) {
        this.totalConjuntosEncontrados = null;
      }
      console.error('Error fetching areas', error);
    });
  }
  filtrosSelecionados() {
    const ids = itens => itens.map(item => Number(item.id));
    return {
      departamentoIds: ids(this.orgaosSelecionados),
      produtoIds: ids(this.produtosSelecionados),
      areaTematicaIds: ids(this.areasSelecionados),
      tipoIds: ids(this.tiposSelecionados),
      etiquetaIds: ids(this.etiquetasSelecionados)
    };
  }
  consultarTotalInicial() {
    const filtros = {
      departamentoIds: this.filtrosIniciais?.departamentoIds ?? [],
      produtoIds: this.filtrosIniciais?.produtoIds ?? [],
      areaTematicaIds: this.filtrosIniciais?.areaTematicaIds ?? [],
      tipoIds: this.filtrosIniciais?.tipoIds ?? [],
      etiquetaIds: this.filtrosIniciais?.etiquetaIds ?? []
    };
    if (!possuiFiltros(filtros)) {
      return;
    }
    const requisicao = this.iniciarConsultaTotal();
    this.conjuntoDadosService.atualizarFiltros(filtros).subscribe({
      next: data => {
        if (requisicao === this.requisicaoTotal) {
          this.totalConjuntosEncontrados = lerTotalConjuntos(data);
        }
      },
      error: () => {
        if (requisicao === this.requisicaoTotal) {
          this.totalConjuntosEncontrados = null;
        }
      }
    });
  }
  iniciarConsultaTotal() {
    this.totalConjuntosEncontrados = null;
    this.requisicaoTotal += 1;
    return this.requisicaoTotal;
  }
  descartarTotal() {
    this.totalConjuntosEncontrados = null;
    this.requisicaoTotal += 1;
  }
  getTotal() {
    if (!this.temFiltrosSelecionados() || this.totalConjuntosEncontrados === null) {
      return -1;
    }
    return this.totalConjuntosEncontrados;
  }
  get textoTotalEncontrado() {
    const total = this.getTotal();
    return total === 1 ? '1 conjunto de dados encontrado.' : `${total} conjuntos de dados encontrados.`;
  }
  static {
    this.ɵfac = function BuscaAvancadaModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || BuscaAvancadaModalComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](primeng_dynamicdialog__WEBPACK_IMPORTED_MODULE_3__.DynamicDialogConfig), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](primeng_dynamicdialog__WEBPACK_IMPORTED_MODULE_3__.DynamicDialogRef), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](src_app_modules_core_services_orgao_orgao_service__WEBPACK_IMPORTED_MODULE_4__.OrgaoService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](src_app_modules_core_services_produto_produto_service__WEBPACK_IMPORTED_MODULE_5__.ProdutoService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](src_app_modules_core_services_area_tematica_area_tematica_service__WEBPACK_IMPORTED_MODULE_6__.AreaTematicaService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](src_app_modules_core_services_etiqueta_etiqueta_service__WEBPACK_IMPORTED_MODULE_7__.EtiquetaService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](src_app_modules_core_services_tipo_tipo_service__WEBPACK_IMPORTED_MODULE_8__.TipoService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](src_app_modules_core_services_conjunto_dados_conjunto_dados_service__WEBPACK_IMPORTED_MODULE_9__.ConjuntoDadosService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](primeng_api__WEBPACK_IMPORTED_MODULE_10__.MessageService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
      type: BuscaAvancadaModalComponent,
      selectors: [["app-busca-avancada-modal"]],
      standalone: false,
      decls: 46,
      vars: 18,
      consts: [[1, "modal-layout"], [1, "scrollable-content"], [1, "selecionados"], [1, "label"], [3, "label", "selectedTags", "tagRemoved", 4, "ngIf"], [1, "filters"], [1, "filter-container"], [1, "title"], ["class", "quantity", 4, "ngIf"], [1, "filter"], ["class", "loading-message", 4, "ngIf"], ["class", "error-message", 4, "ngIf"], ["customClass", "search-select-custom", 3, "options", "changeOption", 4, "ngIf"], ["class", "no-data-message", 4, "ngIf"], ["customClass", "search-select-custom", 3, "changeOption", "options"], [1, "dialog-footer"], ["class", "resultado", "role", "status", "aria-live", "polite", 4, "ngIf"], [1, "button-group"], ["label", "Limpar Filtros", 1, "custom-button-secondary", 3, "click", "disabled"], ["label", "Aplicar Filtro", 1, "custom-button-primary", 3, "click", "disabled"], [3, "tagRemoved", "label", "selectedTags"], [1, "quantity"], [1, "loading-message"], [1, "pi", "pi-spin", "pi-spinner"], [1, "error-message"], [1, "pi", "pi-exclamation-triangle"], ["type", "button", 1, "retry-button", 3, "click"], [1, "pi", "pi-refresh"], [1, "no-data-message"], [1, "pi", "pi-info-circle"], ["role", "status", "aria-live", "polite", 1, "resultado"]],
      template: function BuscaAvancadaModalComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4, "Voc\u00EA selecionou:");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](5, BuscaAvancadaModalComponent_app_selected_tags_5_Template, 1, 2, "app-selected-tags", 4)(6, BuscaAvancadaModalComponent_app_selected_tags_6_Template, 1, 2, "app-selected-tags", 4)(7, BuscaAvancadaModalComponent_app_selected_tags_7_Template, 1, 2, "app-selected-tags", 4)(8, BuscaAvancadaModalComponent_app_selected_tags_8_Template, 1, 2, "app-selected-tags", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](9, "div", 5)(10, "div", 6)(11, "div", 7)(12, "div", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](13, "\u00D3rg\u00E3os");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](14, BuscaAvancadaModalComponent_div_14_Template, 2, 1, "div", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](15, "div", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](16, BuscaAvancadaModalComponent_div_16_Template, 3, 0, "div", 10)(17, BuscaAvancadaModalComponent_div_17_Template, 6, 1, "div", 11)(18, BuscaAvancadaModalComponent_app_search_select_18_Template, 1, 1, "app-search-select", 12)(19, BuscaAvancadaModalComponent_div_19_Template, 3, 0, "div", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](20, "div", 6)(21, "div", 7)(22, "div", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](23, "Produtos");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](24, BuscaAvancadaModalComponent_div_24_Template, 2, 1, "div", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](25, "div", 9)(26, "app-search-select", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("changeOption", function BuscaAvancadaModalComponent_Template_app_search_select_changeOption_26_listener($event) {
            return ctx.changeProdutosFilter($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](27, "div", 6)(28, "div", 7)(29, "div", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](30, "\u00C1reas Tem\u00E1ticas");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](31, BuscaAvancadaModalComponent_div_31_Template, 2, 1, "div", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](32, "div", 9)(33, "app-search-select", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("changeOption", function BuscaAvancadaModalComponent_Template_app_search_select_changeOption_33_listener($event) {
            return ctx.changeAreasFilter($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](34, "div", 6)(35, "div", 7)(36, "div", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](37, "Tags");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](38, BuscaAvancadaModalComponent_div_38_Template, 2, 1, "div", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](39, "div", 9)(40, "app-search-select", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("changeOption", function BuscaAvancadaModalComponent_Template_app_search_select_changeOption_40_listener($event) {
            return ctx.changeEtiquetasFilter($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](41, "div", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](42, BuscaAvancadaModalComponent_div_42_Template, 2, 1, "div", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](43, "div", 17)(44, "p-button", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BuscaAvancadaModalComponent_Template_p_button_click_44_listener() {
            return ctx.limparFiltros();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](45, "p-button", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BuscaAvancadaModalComponent_Template_p_button_click_45_listener() {
            return ctx.pesquisar();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.orgaosSelecionados.length > 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.produtosSelecionados.length > 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.areasSelecionados.length > 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.etiquetasSelecionados.length > 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.orgaosSelecionados.length > 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.isLoadingOrgaos);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.orgaosError && !ctx.isLoadingOrgaos);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx.isLoadingOrgaos && !ctx.orgaosError && ctx.orgaosFilter.length > 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx.isLoadingOrgaos && !ctx.orgaosError && ctx.orgaosFilter.length === 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.produtosSelecionados.length > 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("options", ctx.produtosFilter);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.areasSelecionados.length > 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("options", ctx.areasFilter);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.etiquetasSelecionados.length > 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("options", ctx.etiquetasFilter);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.getTotal() !== -1);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("disabled", !ctx.temFiltrosSelecionados());
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("disabled", ctx.isLoadingOrgaos);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_11__.NgIf, _shared_components_selected_tags_selected_tags_component__WEBPACK_IMPORTED_MODULE_12__.SelectedTagsComponent, _shared_components_search_select_search_select_component__WEBPACK_IMPORTED_MODULE_13__.SearchSelectComponent, primeng_button__WEBPACK_IMPORTED_MODULE_14__.Button],
      styles: ["app-busca-avancada-modal p-button.custom-button-primary .p-button {\n  background: #038E57 !important;\n  width: auto;\n  height: 4.8rem;\n  border-radius: 0.4rem;\n  padding: 0.8rem;\n  font-weight: 500 !important;\n  font-size: 1.6rem !important;\n  text-align: center !important;\n  line-height: 100% !important;\n}\n\n  app-busca-avancada-modal p-button.custom-button-secondary .p-button {\n  background: transparent !important;\n  border: 2px solid #d9d9d9 !important;\n  color: #646464 !important;\n  width: auto;\n  height: 4.8rem;\n  border-radius: 0.4rem;\n  padding: 0.8rem;\n  font-weight: 500 !important;\n  font-size: 1.6rem !important;\n  text-align: center !important;\n  line-height: 100% !important;\n}\n\n  app-busca-avancada-modal p-button.custom-button-secondary .p-button:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n\n.selecionados[_ngcontent-%COMP%] {\n  height: 7rem;\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n}\n.selecionados[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 700;\n  color: #18181B;\n}\n\n.filters[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-start;\n  align-items: center;\n}\n\n.filter-container[_ngcontent-%COMP%] {\n  width: 33rem;\n  display: flex;\n  flex-direction: column;\n}\n.filter-container[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  width: 33rem;\n  height: 4.6rem;\n  background-color: #E7E7E7;\n  padding: 1.6rem 2.4rem;\n  font-size: 1.8rem;\n  font-weight: 700;\n  color: #000000;\n  gap: 1rem;\n}\n.filter-container[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%]   .quantity[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  width: 3rem;\n  height: 3rem;\n  border-radius: 10rem;\n  background-color: #F2F5F8;\n  font-size: 1.5rem;\n  font-weight: 600;\n  color: #02653E;\n}\n.filter-container[_ngcontent-%COMP%]   .filter[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding: 1rem;\n}\n\n.modal-layout[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n\n.scrollable-content[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow-x: auto;\n  overflow-y: hidden;\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n\n.dialog-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  gap: 1.5rem;\n  padding: 2rem 0.5rem 1rem 0.5rem;\n  background-color: white;\n  border-top: 1px solid #ccc;\n}\n.dialog-footer[_ngcontent-%COMP%]   .resultado[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  color: #18181B;\n  margin-right: auto;\n}\n.dialog-footer[_ngcontent-%COMP%]   .button-group[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n  align-items: center;\n}\n\n@media (max-width: 1700px) {\n  .filter-container[_ngcontent-%COMP%] {\n    width: 30rem;\n  }\n  .filter-container[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n    width: 30rem;\n    padding: 1.6rem 2rem;\n  }\n}\n@media (max-width: 1500px) {\n  .filter-container[_ngcontent-%COMP%] {\n    width: 26rem;\n  }\n  .filter-container[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n    width: 26rem;\n    padding: 1.6rem 1.5rem;\n    font-size: 1.6rem;\n  }\n}\n@media (max-width: 1300px) {\n  .filters[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n    gap: 1rem;\n    align-items: flex-start;\n  }\n  .filter-container[_ngcontent-%COMP%] {\n    width: calc(50% - 0.5rem);\n    min-width: 25rem;\n  }\n  .filter-container[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n@media (max-width: 768px) {\n  .filters[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n    gap: 1rem;\n  }\n  .filter-container[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .filter-container[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n    width: 100%;\n    height: 4rem;\n    font-size: 1.6rem;\n    padding: 1.2rem 1.6rem;\n  }\n  .dialog-footer[_ngcontent-%COMP%] {\n    flex-direction: column;\n    gap: 1rem;\n  }\n  .dialog-footer[_ngcontent-%COMP%]   .resultado[_ngcontent-%COMP%] {\n    text-align: center;\n    margin-right: 0;\n  }\n  .dialog-footer[_ngcontent-%COMP%]   .button-group[_ngcontent-%COMP%] {\n    width: 100%;\n    justify-content: center;\n  }\n  .selecionados[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n    height: auto;\n    gap: 0.5rem;\n  }\n}\n\n\n.scrollable-content[_ngcontent-%COMP%] {\n  overflow-x: hidden;\n  overflow-y: auto;\n}\n\n.selecionados[_ngcontent-%COMP%] {\n  height: auto;\n  min-height: 5rem;\n  flex-wrap: wrap;\n}\n\n.filters[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 1rem;\n  align-items: start;\n}\n\n.filters[_ngcontent-%COMP%]   .filter-container[_ngcontent-%COMP%] {\n  width: auto;\n  min-width: 0;\n}\n\n.filters[_ngcontent-%COMP%]   .filter-container[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 1.2rem 1.6rem;\n  font-size: 1.6rem;\n}\n\n.filters[_ngcontent-%COMP%]   .filter-container[_ngcontent-%COMP%]   .filter[_ngcontent-%COMP%] {\n  padding: 0.8rem 0;\n}\n\n.filters[_ngcontent-%COMP%]     app-search-select {\n  width: 100%;\n}\n\n.filters[_ngcontent-%COMP%]     .search-select {\n  width: 100%;\n}\n\n@media (max-width: 900px) {\n  .filters[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (max-width: 600px) {\n  .filters[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}"]
    });
  }
}

/***/ },

/***/ 52765
/*!********************************************************************!*\
  !*** ./src/app/pages/portal/components/buscar/buscar.component.ts ***!
  \********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BuscarComponent: () => (/* binding */ BuscarComponent)
/* harmony export */ });
/* harmony import */ var _angular_animations__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/animations */ 60969);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var src_app_modules_core_services_valitation_form_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/modules/core/services/valitation-form.service */ 43406);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var _shared_components_input_text_input_text_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../shared/components/input-text/input-text.component */ 17595);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! primeng/button */ 81141);
/* harmony import */ var _filter_filter_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../filter/filter.component */ 20233);









function BuscarComponent_div_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 15)(1, "app-filter", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("cancelar", function BuscarComponent_div_18_Template_app_filter_cancelar_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r1.cancelar());
    })("aplicar", function BuscarComponent_div_18_Template_app_filter_aplicar_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r1.aplicar($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("@toggleFiltro", "visible");
  }
}
class BuscarComponent {
  constructor(formBuilder, validationFormService) {
    this.formBuilder = formBuilder;
    this.validationFormService = validationFormService;
    this.visivel = false;
    this.submitted = false;
    this.aplicarFiltro = new _angular_core__WEBPACK_IMPORTED_MODULE_1__.EventEmitter();
    this.aplicarPesquisar = new _angular_core__WEBPACK_IMPORTED_MODULE_1__.EventEmitter();
  }
  ngOnInit() {
    this.form = this.formBuilder.group({
      buscar: [null]
    });
  }
  showFilter() {
    this.visivel = !this.visivel;
  }
  invalidControl(control) {
    return this.validationFormService.isControlInvalid(control, this.submitted);
  }
  hasValidatorRequired(control) {
    return this.validationFormService.hasValidatorRequired(control);
  }
  get buscar() {
    return this.form.controls.buscar;
  }
  cancelar() {
    this.showFilter();
  }
  aplicar(filtro) {
    this.form.patchValue({
      buscar: null
    });
    this.aplicarFiltro.emit(filtro);
  }
  limpar() {
    this.form.patchValue({
      buscar: null
    });
  }
  pesquisarComEnter(evento) {
    evento.preventDefault();
    this.pesquisar();
  }
  pesquisar() {
    this.aplicarPesquisar.emit(this.form.controls.buscar.value);
  }
  static {
    this.ɵfac = function BuscarComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || BuscarComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_2__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](src_app_modules_core_services_valitation_form_service__WEBPACK_IMPORTED_MODULE_3__.ValidationFormService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
      type: BuscarComponent,
      selectors: [["app-buscar"]],
      outputs: {
        aplicarFiltro: "aplicarFiltro",
        aplicarPesquisar: "aplicarPesquisar"
      },
      standalone: false,
      decls: 19,
      vars: 11,
      consts: [[3, "formGroup"], [1, "container"], [1, "container-buscar"], [1, "section-buscar"], [1, "row"], [1, "titulo-buscar", 3, "keydown.enter"], ["formControlName", "buscar", "placeholder", "O que voc\u00EA est\u00E1 procurando?", "customClass", "input-buscar-custom", 1, "input-buscar", 3, "control", "disabled", "submitted"], ["type", "button", "aria-controls", "painel-filtragem", 1, "filtro", 3, "click"], [1, "titulo"], [1, "icone"], ["alt", "", 3, "src"], [1, "icone", "seta"], [1, "action"], ["label", "Pesquisar", 1, "custom-button", 3, "click"], ["class", "container-filtragem", "id", "painel-filtragem", 4, "ngIf"], ["id", "painel-filtragem", 1, "container-filtragem"], [3, "cancelar", "aplicar"]],
      template: function BuscarComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "form", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("keydown.enter", function BuscarComponent_Template_div_keydown_enter_5_listener($event) {
            return ctx.pesquisarComEnter($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](6, "app-input-text", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](7, "button", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function BuscarComponent_Template_button_click_7_listener() {
            return ctx.showFilter();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](8, "span", 8)(9, "span", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](10, "img", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](11, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](12, "Filtrar");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](13, "span", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](14, "img", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](15, "div", 12)(16, "p-button", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function BuscarComponent_Template_p_button_click_16_listener() {
            return ctx.pesquisar();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](17, "img", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](18, BuscarComponent_div_18_Template, 2, 1, "div", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("formGroup", ctx.form);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("control", ctx.buscar)("disabled", false)("submitted", ctx.submitted);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵattribute"]("aria-expanded", ctx.visivel);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("src", "assets/images/filtro.svg", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsanitizeUrl"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵclassProp"]("aberta", ctx.visivel);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("src", "assets/images/arrow-donw.svg", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsanitizeUrl"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("src", "assets/images/search.svg", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsanitizeUrl"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.visivel);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_4__.NgIf, _shared_components_input_text_input_text_component__WEBPACK_IMPORTED_MODULE_5__.InputTextComponent, primeng_button__WEBPACK_IMPORTED_MODULE_6__.Button, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_2__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.FormControlName, _filter_filter_component__WEBPACK_IMPORTED_MODULE_7__.FilterComponent],
      styles: ["@charset \"UTF-8\";\n.container[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  gap: 1rem;\n}\n\n.container-filtragem[_ngcontent-%COMP%] {\n  width: 82rem;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n}\n\n.container-buscar[_ngcontent-%COMP%] {\n  width: 82rem;\n  height: 6rem;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  border-radius: 0.4rem;\n  border: 0.4rem solid #d7d7d7;\n  background-color: #f5f5f5;\n}\n.container-buscar[_ngcontent-%COMP%]   .section-buscar[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  justify-content: space-evenly;\n  width: 79rem;\n  height: 5rem;\n  margin-left: 2rem;\n}\n.container-buscar[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  justify-content: space-between;\n  align-items: center;\n}\n.container-buscar[_ngcontent-%COMP%]   .row.center[_ngcontent-%COMP%] {\n  justify-content: center;\n}\n.container-buscar[_ngcontent-%COMP%]   .titulo-buscar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  width: 42rem;\n  height: 4rem;\n  font-size: 1.4rem;\n  font-weight: 400;\n  line-height: 120%;\n  color: #232323;\n}\n.container-buscar[_ngcontent-%COMP%]   .filtro[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  border-top: none;\n  border-right: none;\n  border-bottom: none;\n  background: transparent;\n  font-family: inherit;\n  cursor: pointer;\n  text-align: left;\n  height: 4rem;\n  font-size: 1.4rem;\n  font-weight: 400;\n  line-height: 120%;\n  color: #232323;\n  border-left: 0.3rem solid #e4e4e7;\n}\n.container-buscar[_ngcontent-%COMP%]   .filtro[_ngcontent-%COMP%]   .titulo[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  width: 10rem;\n}\n.container-buscar[_ngcontent-%COMP%]   .filtro[_ngcontent-%COMP%]   .icone[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  cursor: pointer;\n}\n.container-buscar[_ngcontent-%COMP%]   .action[_ngcontent-%COMP%] {\n  align-items: center;\n  justify-content: flex-end;\n}\n\n  app-buscar p-button.custom-button .p-button {\n  background: #f7b719 !important;\n  width: 14.5rem;\n  height: 4.8rem;\n  border-radius: 0.4rem;\n  padding: 0.8rem;\n  font-weight: 500 !important;\n  font-size: 1.6rem !important;\n  color: #232323 !important;\n  text-align: center !important;\n  line-height: 100% !important;\n}\n\n  app-buscar p-button.outline-custom-button .p-button {\n  background: transparent !important;\n  border: 2px solid #70707b !important;\n  color: #26272b !important;\n  width: 10.9rem;\n  height: 4.8rem;\n  border-radius: 0.4rem;\n  padding: 0.8rem;\n  font-weight: 500;\n  font-size: 1.6rem;\n  text-align: center;\n  line-height: 100%;\n}\n\n.icone.seta[_ngcontent-%COMP%] {\n  cursor: pointer;\n  transition: transform 0.3s ease;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 1.2rem;\n  margin: -1.2rem;\n}\n.icone.seta.aberta[_ngcontent-%COMP%] {\n  transform: rotate(180deg);\n}\n\n@media (max-width: 767px) {\n  .container[_ngcontent-%COMP%] {\n    max-width: 39rem;\n    width: 100%;\n    margin: 0 auto;\n    padding: 6rem 1.6rem;\n    gap: 0.5rem;\n  }\n  .container-buscar[_ngcontent-%COMP%], \n   .container-filtragem[_ngcontent-%COMP%] {\n    max-width: 35.8rem;\n    width: 100%;\n    margin-inline: auto;\n    padding-inline: 0;\n  }\n  .container-buscar[_ngcontent-%COMP%] {\n    height: auto;\n    border-radius: 8px;\n    border: 1px solid #d7d7d7;\n    background: #e9f6f1;\n    padding: 1.6rem;\n  }\n  .container-buscar[_ngcontent-%COMP%]   .section-buscar[_ngcontent-%COMP%] {\n    width: 100%;\n    height: auto;\n    margin-left: 0;\n  }\n  .container-buscar[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n    gap: 0.5rem;\n  }\n  .titulo-buscar[_ngcontent-%COMP%], \n   .container-buscar[_ngcontent-%COMP%]   .titulo-buscar[_ngcontent-%COMP%] {\n    width: 100%;\n    min-width: 0;\n    height: 5.6rem;\n  }\n  .container-buscar[_ngcontent-%COMP%]   .filtro[_ngcontent-%COMP%] {\n    width: 100%;\n    min-width: 0;\n  }\n  .container-buscar[_ngcontent-%COMP%]   .action[_ngcontent-%COMP%], \n   .container-buscar[_ngcontent-%COMP%]   .action[_ngcontent-%COMP%]     p-button, \n   .container-buscar[_ngcontent-%COMP%]   .action[_ngcontent-%COMP%]     .p-button {\n    width: 100%;\n  }\n  .filtro[_ngcontent-%COMP%] {\n    width: 100%;\n    height: 5.6rem;\n    border: 1px solid #d7d7d7;\n    border-left: 0;\n    background: #fff;\n    border-radius: 0.8rem;\n    padding: 0 1.2rem;\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n  }\n  .filtro[_ngcontent-%COMP%]   .titulo[_ngcontent-%COMP%] {\n    width: auto;\n    display: flex;\n    align-items: center;\n    gap: 0.8rem;\n  }\n  .filtro[_ngcontent-%COMP%]   .icone[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n    width: 2rem;\n    height: 2rem;\n  }\n  .icone.seta[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n    width: 24px;\n    height: 24px;\n  }\n  .action[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n    app-buscar p-button.custom-button .p-button {\n    width: 100% !important;\n    border-radius: 8px !important;\n    font-size: 1.6rem !important;\n  }\n  \n\n  .container-filtragem[_ngcontent-%COMP%] {\n    margin-top: 24px;\n  }\n}"],
      data: {
        animation: [(0,_angular_animations__WEBPACK_IMPORTED_MODULE_0__.trigger)('toggleFiltro', [(0,_angular_animations__WEBPACK_IMPORTED_MODULE_0__.state)('void', (0,_angular_animations__WEBPACK_IMPORTED_MODULE_0__.style)({
          height: '0px',
          opacity: 0,
          overflow: 'hidden'
        })), (0,_angular_animations__WEBPACK_IMPORTED_MODULE_0__.state)('visible', (0,_angular_animations__WEBPACK_IMPORTED_MODULE_0__.style)({
          height: '*',
          opacity: 1,
          overflow: 'hidden'
        })), (0,_angular_animations__WEBPACK_IMPORTED_MODULE_0__.transition)('void <=> visible', (0,_angular_animations__WEBPACK_IMPORTED_MODULE_0__.animate)('300ms ease-in-out'))])]
      }
    });
  }
}

/***/ },

/***/ 51719
/*!********************************************************************************************!*\
  !*** ./src/app/pages/portal/components/conjunto-sugestoes/conjunto-sugestoes.component.ts ***!
  \********************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ConjuntoSugestoesComponent: () => (/* binding */ ConjuntoSugestoesComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var src_app_modules_core_services_conjunto_dados_conjunto_dados_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/modules/core/services/conjunto-dados/conjunto-dados.service */ 34083);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 83087);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var _shared_components_grid_grid_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../shared/components/grid/grid.component */ 52239);
/* harmony import */ var _shared_components_card_departamento_card_departamento_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../shared/components/card-departamento/card-departamento.component */ 4437);
/* harmony import */ var _shared_pipes_abreviar_numero_pipe__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../shared/pipes/abreviar-numero.pipe */ 32881);







function ConjuntoSugestoesComponent_div_0_div_9_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "app-card-departamento", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipe"](1, "abreviarNumero");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipe"](2, "abreviarNumero");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("liked", function ConjuntoSugestoesComponent_div_0_div_9_ng_template_2_Template_app_card_departamento_liked_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r1.liked($event));
    })("showDetail", function ConjuntoSugestoesComponent_div_0_div_9_ng_template_2_Template_app_card_departamento_showDetail_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r1.showDetail($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    let tmp_9_0;
    const item_r4 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("id", item_r4.id)("tags", item_r4.recursos)("recursos", item_r4.recursos)("title", item_r4.infoTitulo)("subtitle", item_r4.descCompletaConjunto)("classificacao", (tmp_9_0 = item_r4 == null ? null : item_r4.statClassificacao == null ? null : item_r4.statClassificacao.id) !== null && tmp_9_0 !== undefined ? tmp_9_0 : 0)("like", item_r4.favoritadoPorUsuario)("likes", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipeBind1"](1, 13, item_r4.curtidas))("views", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipeBind1"](2, 15, item_r4.visualizacoes))("date", item_r4.dataAtualizacao)("dataCriacao", item_r4.dataCriacao)("user", item_r4.nomeCriador)("urlLogo", item_r4.infoUrl);
  }
}
function ConjuntoSugestoesComponent_div_0_div_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 10)(1, "app-grid", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("showMore", function ConjuntoSugestoesComponent_div_0_div_9_Template_app_grid_showMore_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r1.showMore($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](2, ConjuntoSugestoesComponent_div_0_div_9_ng_template_2_Template, 3, 17, "ng-template");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("columns", ctx_r1.columnsDep)("rows", ctx_r1.rowsDep)("items", ctx_r1.listaConjuntosView)("total", ctx_r1.total);
  }
}
function ConjuntoSugestoesComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 1)(1, "div", 2)(2, "div", 3)(3, "div", 4)(4, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5, "Voc\u00EA tamb\u00E9m pode gostar");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](7, "div", 7)(8, "div", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](9, ConjuntoSugestoesComponent_div_0_div_9_Template, 3, 4, "div", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx_r1.listaConjuntosView);
  }
}
class ConjuntoSugestoesComponent {
  constructor(conjuntoDadosService, router) {
    this.conjuntoDadosService = conjuntoDadosService;
    this.router = router;
    this.columnsDep = 3;
    this.rowsDep = 2;
  }
  ngOnInit() {
    this.buscarSugestoes();
  }
  buscarSugestoes() {
    if (!this.departamento?.id) {
      return;
    }
    this.listaConjuntos = [];
    this.listaConjuntosView = [];
    this.total = 0;
    this.conjuntoDadosService.buscarVisualizadosDepartamento(this.departamento.id, this.conjuntoDadoId).subscribe(data => {
      this.listaConjuntos = data;
      this.total = this.listaConjuntos.length;
      this.listaConjuntosView = this.listaConjuntos.slice(0, this.rowsDep * this.columnsDep);
    }, error => {
      console.error('Error fetching for viewed ', error);
    });
  }
  showDetail(id) {
    this.router.navigate(['portal/dado', id]);
  }
  static {
    this.ɵfac = function ConjuntoSugestoesComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ConjuntoSugestoesComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_modules_core_services_conjunto_dados_conjunto_dados_service__WEBPACK_IMPORTED_MODULE_1__.ConjuntoDadosService), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_2__.Router));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: ConjuntoSugestoesComponent,
      selectors: [["app-conjunto-sugestoes"]],
      inputs: {
        conjuntoDadoId: "conjuntoDadoId",
        departamento: "departamento"
      },
      standalone: false,
      decls: 1,
      vars: 1,
      consts: [["class", "container", 4, "ngIf"], [1, "container"], [1, "container-sugestoes"], [1, "header"], [1, "section-title"], [1, "title"], [1, "border-bottom"], [1, "subline"], [1, "line"], ["class", "resultado", 4, "ngIf"], [1, "resultado"], [3, "showMore", "columns", "rows", "items", "total"], [3, "liked", "showDetail", "id", "tags", "recursos", "title", "subtitle", "classificacao", "like", "likes", "views", "date", "dataCriacao", "user", "urlLogo"]],
      template: function ConjuntoSugestoesComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](0, ConjuntoSugestoesComponent_div_0_Template, 10, 1, "div", 0);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.listaConjuntosView == null ? null : ctx.listaConjuntosView.length);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.NgIf, _shared_components_grid_grid_component__WEBPACK_IMPORTED_MODULE_4__.GridComponent, _shared_components_card_departamento_card_departamento_component__WEBPACK_IMPORTED_MODULE_5__.CardDepartamentoComponent, _shared_pipes_abreviar_numero_pipe__WEBPACK_IMPORTED_MODULE_6__.AbreviarNumeroPipe],
      styles: [".container[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  gap: 1rem;\n}\n\n.container-sugestoes[_ngcontent-%COMP%] {\n  width: 124.8rem;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  margin-top: 2rem;\n}\n.container-sugestoes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  width: 124.8rem;\n  height: 4.9rem;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n}\n.container-sugestoes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%] {\n  height: 4.9rem;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.container-sugestoes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  font-size: 2.4rem;\n  font-weight: 700;\n  color: #36434d;\n  line-height: 120%;\n}\n.container-sugestoes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  font-size: 1.6rem;\n  font-weight: 400;\n  color: #36434d;\n  line-height: 120%;\n  cursor: pointer;\n}\n.container-sugestoes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .border-bottom[_ngcontent-%COMP%] {\n  width: 124.8rem;\n  height: 0.4rem;\n  display: flex;\n  flex-direction: column;\n}\n.container-sugestoes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .border-bottom[_ngcontent-%COMP%]   .subline[_ngcontent-%COMP%] {\n  width: 4.4rem;\n  height: 0.3rem;\n  background-color: #038e57;\n}\n.container-sugestoes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .border-bottom[_ngcontent-%COMP%]   .line[_ngcontent-%COMP%] {\n  width: 124.8rem;\n  height: 0.1rem;\n  background-color: #d8e1e9;\n}\n\n.resultado[_ngcontent-%COMP%] {\n  width: 124.8rem;\n  margin-top: 4rem;\n}\n\n@media (max-width: 767px) {\n  .container-sugestoes[_ngcontent-%COMP%] {\n    width: 100%;\n    max-width: 39rem; \n\n    padding: 0 1.6rem; \n\n    box-sizing: border-box;\n  }\n  .container-sugestoes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n    width: 100%;\n    height: auto;\n  }\n  .container-sugestoes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%] {\n    height: auto;\n    gap: 0.8rem;\n  }\n  .container-sugestoes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .border-bottom[_ngcontent-%COMP%] {\n    width: 100% !important;\n    height: 0.4rem;\n  }\n  .container-sugestoes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .border-bottom[_ngcontent-%COMP%]   .line[_ngcontent-%COMP%] {\n    width: 100% !important;\n  }\n  \n\n  .container-sugestoes[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .border-bottom[_ngcontent-%COMP%]   .subline[_ngcontent-%COMP%] {\n    width: 4.4rem;\n  }\n  .resultado[_ngcontent-%COMP%] {\n    width: 100%;\n    margin-top: 2rem;\n    margin-bottom: 3rem;\n  }\n}"]
    });
  }
}

/***/ },

/***/ 67199
/*!**********************************************************************************!*\
  !*** ./src/app/pages/portal/components/dados-detalhe/dados-detalhe.component.ts ***!
  \**********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DadosDetalheComponent: () => (/* binding */ DadosDetalheComponent)
/* harmony export */ });
/* harmony import */ var src_app_shared_validators_texto_obrigatorio_validator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/shared/validators/texto-obrigatorio.validator */ 88588);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 18530);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs/operators */ 99437);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs/operators */ 96354);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs/operators */ 56977);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs */ 7673);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs */ 96697);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/router */ 83087);
/* harmony import */ var src_app_modules_core_services_conjunto_dados_conjunto_dados_service__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! src/app/modules/core/services/conjunto-dados/conjunto-dados.service */ 34083);
/* harmony import */ var src_app_modules_core_services_power_bi_paineisbi_service__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! src/app/modules/core/services/power-bi/paineisbi.service */ 7782);
/* harmony import */ var src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! src/app/modules/core/services/usuario/usuario.service */ 885);
/* harmony import */ var src_app_modules_core_auth_auth_service__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! src/app/modules/core/auth/auth.service */ 12694);
/* harmony import */ var src_app_modules_core_services_buscar_solicitacao_dados_buscar_solicitacao_dados__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! src/app/modules/core/services/buscar-solicitacao-dados/buscar-solicitacao-dados */ 22662);
/* harmony import */ var primeng_api__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! primeng/api */ 5779);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/platform-browser */ 345);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var _shared_components_card_detalhe_usuario_card_detalhe_usuario_component__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../shared/components/card-detalhe-usuario/card-detalhe-usuario.component */ 64045);
/* harmony import */ var _shared_components_card_detalhe_orgao_card_detalhe_orgao_component__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../shared/components/card-detalhe-orgao/card-detalhe-orgao.component */ 4181);
/* harmony import */ var _shared_components_card_recurso_card_recurso_component__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../shared/components/card-recurso/card-recurso.component */ 35095);
/* harmony import */ var _shared_components_breadcrumbs_breadcrumbs_component__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../shared/components/breadcrumbs/breadcrumbs.component */ 14125);
/* harmony import */ var _shared_components_accordion_accordion_component__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../shared/components/accordion/accordion.component */ 12957);
/* harmony import */ var _shared_components_embed_powerbi_embed_powerbi_component__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../shared/components/embed-powerbi/embed-powerbi.component */ 10577);
/* harmony import */ var _shared_components_slider_slider_component__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../shared/components/slider/slider.component */ 61537);
/* harmony import */ var _shared_components_badges_badges_component__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../../../shared/components/badges/badges.component */ 12607);
/* harmony import */ var _shared_components_recurso_meta_recurso_meta_component__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../../../shared/components/recurso-meta/recurso-meta.component */ 62789);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! primeng/button */ 81141);
/* harmony import */ var primeng_dialog__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! primeng/dialog */ 86781);
/* harmony import */ var primeng_inputtext__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! primeng/inputtext */ 22242);
/* harmony import */ var primeng_textarea__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! primeng/textarea */ 70063);
/* harmony import */ var primeng_progressspinner__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! primeng/progressspinner */ 7515);
/* harmony import */ var _noticias_noticias_component__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ../noticias/noticias.component */ 59925);
/* harmony import */ var _conjunto_sugestoes_conjunto_sugestoes_component__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ../conjunto-sugestoes/conjunto-sugestoes.component */ 51719);
































const _c0 = () => ({
  width: "400px"
});
const _c1 = () => ({
  width: "100px"
});
const _c2 = () => ({
  width: "42rem",
  maxWidth: "95vw"
});
function DadosDetalheComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](1, "p-progressSpinner", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "span", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, "Carregando conjunto de dados...");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
  }
}
function DadosDetalheComponent_ng_container_1_div_1_3_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](0, "app-embed-powerbi", 62);
  }
  if (rf & 2) {
    const item_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("data", item_r4);
  }
}
function DadosDetalheComponent_ng_container_1_div_1_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](0, DadosDetalheComponent_ng_container_1_div_1_3_ng_template_0_Template, 1, 1, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplateRefExtractor"]);
  }
}
function DadosDetalheComponent_ng_container_1_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 32)(1, "div", 59)(2, "app-slider", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("expandSlide", function DadosDetalheComponent_ng_container_1_div_1_Template_app_slider_expandSlide_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r2);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r2.toggleFullscreen($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](3, DadosDetalheComponent_ng_container_1_div_1_3_Template, 2, 0, null, 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("showFullScreen", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx_r2.paineisBI);
  }
}
function DadosDetalheComponent_ng_container_1_div_2_ng_template_3_img_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "img", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function DadosDetalheComponent_ng_container_1_div_2_ng_template_3_img_1_Template_img_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r6);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r2.onShowDetail());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("src", "assets/images/padrao-catalogo.svg", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵsanitizeUrl"]);
  }
}
function DadosDetalheComponent_ng_container_1_div_2_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](1, DadosDetalheComponent_ng_container_1_div_2_ng_template_3_img_1_Template, 1, 1, "img", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", !ctx_r2.urlLogo);
  }
}
function DadosDetalheComponent_ng_container_1_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 32)(1, "div", 59)(2, "app-slider", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("expandSlide", function DadosDetalheComponent_ng_container_1_div_2_Template_app_slider_expandSlide_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r5);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r2.toggleFullscreen($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](3, DadosDetalheComponent_ng_container_1_div_2_ng_template_3_Template, 2, 1, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("showFullScreen", true);
  }
}
function DadosDetalheComponent_ng_container_1_app_breadcrumbs_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](0, "app-breadcrumbs", 66);
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("items", ctx_r2.breadcrumbItems);
  }
}
function DadosDetalheComponent_ng_container_1_a_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "a", 67);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function DadosDetalheComponent_ng_container_1_a_23_Template_a_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r7);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r2.abrirSolicitacaoEmail());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "Problemas para acessar os dados?");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
function DadosDetalheComponent_ng_container_1_app_card_recurso_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "app-card-recurso", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("explorarPainel", function DadosDetalheComponent_ng_container_1_app_card_recurso_25_Template_app_card_recurso_explorarPainel_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r8);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r2.abrirPainelFullscreen($event));
    })("solicitarDownload", function DadosDetalheComponent_ng_container_1_app_card_recurso_25_Template_app_card_recurso_solicitarDownload_0_listener() {
      const item_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r8).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r2.onSolicitarDownload(item_r9));
    })("solicitarAcesso", function DadosDetalheComponent_ng_container_1_app_card_recurso_25_Template_app_card_recurso_solicitarAcesso_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r8);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r2.abrirSolicitacaoEmail());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r9 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("titulo", item_r9.nomeRecurso)("subtitulo", item_r9.descRecurso)("tags", item_r9.infoFormato)("infoFormato", item_r9.infoFormato)("tipoTecnologiaNome", item_r9.tipoTecnologia == null ? null : item_r9.tipoTecnologia.nome)("infoUrl", item_r9.infoUrl)("indCoporativo", item_r9.indCoporativo)("classificacaoId", ctx_r2.classificacaoId)("usuarioTemAcesso", ctx_r2.usuarioTemAcesso);
  }
}
function DadosDetalheComponent_ng_container_1_ng_template_28_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r2.condicoesUso, " ");
  }
}
function DadosDetalheComponent_ng_container_1_ng_template_28_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, " Os dados disponibilizados neste cat\u00E1logo destinam-se exclusivamente ao uso no \u00E2mbito das atribui\u00E7\u00F5es institucionais dos \u00F3rg\u00E3os e entidades da Administra\u00E7\u00E3o P\u00FAblica do Estado de Goi\u00E1s e/ou por servidores p\u00FAblicos no exerc\u00EDcio de suas fun\u00E7\u00F5es. A utiliza\u00E7\u00E3o deve observar as finalidades p\u00FAblicas previstas, respeitar a integridade e a finalidade original das informa\u00E7\u00F5es, e seguir rigorosamente as normas de seguran\u00E7a, privacidade e governan\u00E7a de dados vigentes. \u00C9 vedado o uso dos dados para fins pessoais, comerciais, il\u00EDcitos ou que contrariem o interesse p\u00FAblico e a legisla\u00E7\u00E3o aplic\u00E1vel. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](2, DadosDetalheComponent_ng_container_1_ng_template_28_ng_container_2_Template, 3, 1, "ng-container", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r2.condicoesUso);
  }
}
function DadosDetalheComponent_ng_container_1_ng_template_29_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, " O acesso e o uso dos dados devem estar em conformidade com a legisla\u00E7\u00E3o vigente, em especial: ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "ul")(3, "li")(4, "b");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](5, "Lei Federal n\u00BA 13.709/2018");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](6, " \u2013 Lei Geral de Prote\u00E7\u00E3o de Dados Pessoais (LGPD); ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](7, "li")(8, "b");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](9, "Lei Federal n\u00BA 12.527/2011");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](10, " \u2013 Lei de Acesso \u00E0 Informa\u00E7\u00E3o (LAI); ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](11, "li")(12, "b");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](13, "Lei Federal n\u00BA 14.129/2021");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](14, " \u2013 Lei do Governo Digital; ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](15, "li")(16, "b");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](17, "Decreto Estadual n\u00BA 10.609/2024");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](18, " \u2013 Governan\u00E7a no Compartilhamento de Dados na Administra\u00E7\u00E3o P\u00FAblica Estadual; ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](19, "li")(20, "b");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](21, "Resolu\u00E7\u00E3o n\u00BA 002/2025 do CGDE");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](22, " \u2013 Orienta\u00E7\u00F5es e Diretrizes para Categoriza\u00E7\u00E3o e Compartilhamento de Dados no Estado de Goi\u00E1s; ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](23, "li")(24, "b");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](25, "Resolu\u00E7\u00E3o n\u00BA 1/2022 do CETIC");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](26, " \u2013 Pol\u00EDtica Estadual de Ciberseguran\u00E7a; ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](27, "li");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](28, " Demais normativas estaduais e federais aplic\u00E1veis. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](29, " O usu\u00E1rio \u00E9 respons\u00E1vel por garantir que o tratamento das informa\u00E7\u00F5es esteja de acordo com essas normas. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
function DadosDetalheComponent_ng_container_1_ng_template_30_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, " Os dados publicados neste cat\u00E1logo s\u00E3o de responsabilidade direta do Gestor de Dados formalmente designado pelo \u00F3rg\u00E3o ou entidade que os custodia, nos termos do Decreto Estadual n\u00BA 10.609/2024 e da Resolu\u00E7\u00E3o n\u00BA 002/2025 do CGDE. Compete ao gestor assegurar a atualiza\u00E7\u00E3o cont\u00EDnua, a integridade, a consist\u00EAncia e a confiabilidade das informa\u00E7\u00F5es, bem como registrar e manter atualizadas as descri\u00E7\u00F5es no Cat\u00E1logo de Dados. Recomenda-se que o usu\u00E1rio sempre que necess\u00E1rio entre em contato com o gestor respons\u00E1vel indicado no cat\u00E1logo. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
function DadosDetalheComponent_ng_container_1_div_33_app_embed_powerbi_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](0, "app-embed-powerbi", 62);
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("data", ctx_r2.paineisBI[ctx_r2.indexPaineiFullScreen]);
  }
}
function DadosDetalheComponent_ng_container_1_div_33_iframe_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](0, "iframe", 74);
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("src", ctx_r2.safeUrlPainelDireto, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵsanitizeResourceUrl"]);
  }
}
function DadosDetalheComponent_ng_container_1_div_33_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 71);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](1, DadosDetalheComponent_ng_container_1_div_33_app_embed_powerbi_1_Template, 1, 1, "app-embed-powerbi", 72)(2, DadosDetalheComponent_ng_container_1_div_33_iframe_2_Template, 1, 1, "iframe", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r2.indexPaineiFullScreen >= 0 && ctx_r2.paineisBI[ctx_r2.indexPaineiFullScreen]);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r2.indexPaineiFullScreen === -1 && ctx_r2.safeUrlPainelDireto);
  }
}
function DadosDetalheComponent_ng_container_1_ng_template_35_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 75)(1, "div", 76);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](2, "i", 77);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "div", 78)(4, "span", 79);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](5, "Acesso ao painel restrito");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "span", 80);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, "Visualiza\u00E7\u00E3o do Power BI n\u00E3o autorizada");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
  }
}
function DadosDetalheComponent_ng_container_1_div_39_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 81);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](1, "i", 82);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "p", 83);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx_r2.paineisBIDialogMensagem);
  }
}
function DadosDetalheComponent_ng_container_1_ng_template_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 84)(1, "div", 85)(2, "span", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, "Precisa de acesso?");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](4, "span", 87);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](5, " Solicite acesso ao Gestor de Dados respons\u00E1vel. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "div", 88)(7, "button", 89);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function DadosDetalheComponent_ng_container_1_ng_template_40_Template_button_click_7_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r10);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r2.paineisBIDialogVisible = false);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
  }
}
function DadosDetalheComponent_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](1, DadosDetalheComponent_ng_container_1_div_1_Template, 4, 2, "div", 30)(2, DadosDetalheComponent_ng_container_1_div_2_Template, 5, 1, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "div", 31)(4, "div", 32)(5, "div", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](6, DadosDetalheComponent_ng_container_1_app_breadcrumbs_6_Template, 1, 1, "app-breadcrumbs", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](7, "div", 35)(8, "div", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](9, "app-card-detalhe-usuario", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](10, "app-card-detalhe-orgao", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("solicitarAcesso", function DadosDetalheComponent_ng_container_1_Template_app_card_detalhe_orgao_solicitarAcesso_10_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r1);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r2.onSolicitacaoDeAcesso($event));
    })("solicitacaoEnviada", function DadosDetalheComponent_ng_container_1_Template_app_card_detalhe_orgao_solicitacaoEnviada_10_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r1);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r2.marcarSolicitacaoEmAnalise());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](11, "div", 39)(12, "div", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](13, "app-recurso-meta", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](14, "div", 42)(15, "div", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](17, "div", 44)(18, "app-badges", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](19, "div", 42)(20, "div", 46)(21, "div", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](22, "Dados e Recursos Dispon\u00EDveis");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](23, DadosDetalheComponent_ng_container_1_a_23_Template, 2, 0, "a", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](24, "div", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](25, DadosDetalheComponent_ng_container_1_app_card_recurso_25_Template, 1, 9, "app-card-recurso", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](26, "div", 42)(27, "app-accordion", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](28, DadosDetalheComponent_ng_container_1_ng_template_28_Template, 3, 1, "ng-template")(29, DadosDetalheComponent_ng_container_1_ng_template_29_Template, 30, 0, "ng-template")(30, DadosDetalheComponent_ng_container_1_ng_template_30_Template, 2, 0, "ng-template");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](31, "app-conjunto-sugestoes", 51)(32, "app-noticias");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](33, DadosDetalheComponent_ng_container_1_div_33_Template, 3, 2, "div", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](34, "p-dialog", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtwoWayListener"]("visibleChange", function DadosDetalheComponent_ng_container_1_Template_p_dialog_visibleChange_34_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r1);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtwoWayBindingSet"](ctx_r2.paineisBIDialogVisible, $event) || (ctx_r2.paineisBIDialogVisible = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](35, DadosDetalheComponent_ng_container_1_ng_template_35_Template, 8, 0, "ng-template", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](36, "div", 55)(37, "p", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](38, " O painel solicitado n\u00E3o p\u00F4de ser carregado. Isso pode ocorrer por falta de permiss\u00E3o na configura\u00E7\u00E3o do Power BI ou por credenciais inv\u00E1lidas. Solicite acesso ao Gestor de Dados respons\u00E1vel para liberar a visualiza\u00E7\u00E3o. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](39, DadosDetalheComponent_ng_container_1_div_39_Template, 4, 1, "div", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](40, DadosDetalheComponent_ng_container_1_ng_template_40_Template, 8, 0, "ng-template", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r2.isPainel && ctx_r2.hasPermission && (ctx_r2.paineisBI == null ? null : ctx_r2.paineisBI.length) > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r2.isPainel && ctx_r2.hasPermission && (!ctx_r2.paineisBI || ctx_r2.paineisBI.length === 0) && ctx_r2.hasRecursosCorporativo());
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r2.showBreadcrumb);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("info", "Gestor do Dado")("titulo", (ctx_r2.usuario == null ? null : ctx_r2.usuario.nome) || "\u2014")("descricaoCargo", (ctx_r2.usuario == null ? null : ctx_r2.usuario.descricaoCargo) || null)("urlLogo", (ctx_r2.usuario == null ? null : ctx_r2.usuario.caminhoFoto) || "");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("info", "Disponibilizado por")("forceEncarregado", ctx_r2.requiresEncarregado)("titulo", (ctx_r2.orgao == null ? null : ctx_r2.orgao.nome) || "\u2014")("items", ctx_r2.itemsOrgao)("datasetForDialog", ctx_r2.datasetForDialog)("orgaoForDialog", ctx_r2.orgaoForDialog)("camposFormulario", ctx_r2.camposFormularioForDialog)("solicitanteNomeForDialog", ctx_r2.solicitanteNomeForDialog)("solicitanteSobrenomeForDialog", ctx_r2.solicitanteSobrenomeForDialog)("permission", ctx_r2.hasPermission)("isGestor", ctx_r2.isFromGestor)("isAdmin", ctx_r2.isAdminLogado)("classificacaoId", ctx_r2.classificacaoId)("idConjuntoDado", ctx_r2.idConjuntoDadoForDialog)("idOrgao", ctx_r2.idOrgaoForDialog)("idResponsavelTecnico", ctx_r2.idResponsavelTecnicoForDialog)("encarregadoNomePrefill", ctx_r2.encarregadoNomePrefill)("encarregadoCpfPrefill", ctx_r2.encarregadoCpfPrefill)("encarregadoEmailPrefill", ctx_r2.encarregadoEmailPrefill)("solicitacaoEmAnalise", ctx_r2.temSolicitacaoEmAnalise);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("tag", ctx_r2.metaTag)("publishedAt", ctx_r2.metaDate)("privacyText", ctx_r2.metaPrivacyText)("privacyClass", ctx_r2.metaPrivacyClass);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r2.titulo, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("innerHTML", ctx_r2.descricao, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵsanitizeHtml"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("tags", ctx_r2.etiquetas);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r2.permissaoVerificada && ctx_r2.hasPermission && (ctx_r2.recursos == null ? null : ctx_r2.recursos.length) > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx_r2.recursos)("ngForTrackBy", ctx_r2.trackByRecurso);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("titles", ctx_r2.itemsInformacao);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("departamento", ctx_r2.departamento)("conjuntoDadoId", ctx_r2.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r2.indexPaineiFullScreen !== null);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵstyleMap"](_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpureFunction0"](50, _c2));
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtwoWayProperty"]("visible", ctx_r2.paineisBIDialogVisible);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("modal", true)("closable", true)("draggable", false)("resizable", false)("baseZIndex", 11000);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r2.paineisBIDialogMensagem);
  }
}
function DadosDetalheComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 90)(1, "div", 91);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](2, "i", 92);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r2.solicitacaoMensagemErro, " ");
  }
}
function DadosDetalheComponent_small_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "small", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ((tmp_1_0 = ctx_r2.solicitacaoForm.get("nomeCompleto")) == null ? null : tmp_1_0.hasError("required")) ? "Nome completo \u00E9 obrigat\u00F3rio" : "Nome deve ter pelo menos 3 caracteres", " ");
  }
}
function DadosDetalheComponent_small_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "small", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ((tmp_1_0 = ctx_r2.solicitacaoForm.get("email")) == null ? null : tmp_1_0.hasError("required")) ? "E-mail \u00E9 obrigat\u00F3rio" : "E-mail deve ter um formato v\u00E1lido", " ");
  }
}
function DadosDetalheComponent_small_23_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "small", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ((tmp_1_0 = ctx_r2.solicitacaoForm.get("mensagem")) == null ? null : tmp_1_0.hasError("required")) ? "Mensagem \u00E9 obrigat\u00F3ria" : ((tmp_1_0 = ctx_r2.solicitacaoForm.get("mensagem")) == null ? null : tmp_1_0.hasError("minlength")) ? "Mensagem deve ter pelo menos 10 caracteres" : "Mensagem n\u00E3o pode exceder 500 caracteres", " ");
  }
}
class DadosDetalheComponent {
  get safeUrlPainelDireto() {
    if (!this.urlPainelDireto) {
      return null;
    }
    return this.sanitizer.bypassSecurityTrustResourceUrl(this.urlPainelDireto);
  }
  hasRecursosCorporativo() {
    return this.recursos?.some(r => r.indCoporativo === 'S') ?? false;
  }
  hasRecursoSemUrl() {
    return this.recursos?.some(r => !r.infoUrl) ?? false;
  }
  constructor(route, conjuntoDadosService, paineisBIService, usuarioService, authService, buscarSolicitacaoDadosService, messageService, sanitizer, fb) {
    this.route = route;
    this.conjuntoDadosService = conjuntoDadosService;
    this.paineisBIService = paineisBIService;
    this.usuarioService = usuarioService;
    this.authService = authService;
    this.buscarSolicitacaoDadosService = buscarSolicitacaoDadosService;
    this.messageService = messageService;
    this.sanitizer = sanitizer;
    this.fb = fb;
    this.destroy$ = new rxjs__WEBPACK_IMPORTED_MODULE_1__.Subject();
    this.CACHE_KEY = 'solicitacao-status-cache';
    this.CACHE_TTL = 5 * 60 * 1000;
    this.DEBUG_KEY = 'debug-solicitacao';
    this.requiresEncarregado = false;
    this.classificacaoId = null;
    this.usuario = {
      id: null,
      infoPerfil: '',
      estadoOnboarding: '',
      caminhoFoto: '',
      codUsuario: '',
      nomeOrgao: '',
      nome: ''
    };
    this.titulo = '';
    this.descricao = '';
    this.condicoesUso = '';
    this.metaPrivacyText = '';
    this.metaPrivacyClass = '';
    this.metaTag = '';
    this.metaDate = null;
    this.etiquetas = [];
    this.encarregadoNomePrefill = '';
    this.encarregadoCpfPrefill = '';
    this.encarregadoEmailPrefill = '';
    this.temSolicitacaoEmAnalise = false;
    this.datasetForDialog = '';
    this.orgaoForDialog = '';
    this.camposFormularioForDialog = [];
    this.solicitanteNomeForDialog = '';
    this.solicitanteSobrenomeForDialog = '';
    this.idResponsavelTecnicoForDialog = null;
    this.paineisBI = [];
    this.paineisBILoading = false;
    this.paineisBIErro = null;
    this.paineisBIDialogVisible = false;
    this.paineisBIDialogMensagem = '';
    this.isPainel = false;
    this.orgao = {
      id: null,
      nome: null,
      sigla: null,
      departamento: null,
      visualizacoes: null,
      seguidores: null
    };
    this.recursos = [];
    this.showBreadcrumb = true;
    this.isLoading = false;
    this.itemsOrgao = [];
    this.itemsInformacao = ['1. Condições para Usar o Dado', '2. Normativas relacionadas à Proteção que devem ser respeitadas', '3. Qualidade e Confiabilidade do Dado'];
    this.breadcrumbItems = [];
    this.indexPaineiFullScreen = null;
    this.isManualFullscreen = false;
    /** URL do painel não-corporativo (PBIX/URL direta) a ser exibido no iframe fullscreen. */
    this.urlPainelDireto = null;
    this.hasPermission = true;
    this.permissaoVerificada = false;
    this.usuarioTemAcesso = false;
    this.isFromGestor = false;
    this.isAdminLogado = false;
    this.idConjuntoDadoForDialog = null;
    this.idOrgaoForDialog = null;
    this.urlLogo = '';
    this.solicitacaoDialogVisible = false;
    this.solicitacaoSuccessVisible = false;
    this.solicitacaoCarregando = false;
    this.solicitacaoMensagemErro = '';
    this.solicitacaoMensagemSucesso = '';
    this.humanize = s => (s ?? '').replace(/\./g, ' ').toLowerCase().split(' ').filter(p => !!p).map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
    this.trackByRecurso = (_, r) => r?.id ?? _;
    this.solicitacaoForm = this.fb.group({
      nomeCompleto: ['', [src_app_shared_validators_texto_obrigatorio_validator__WEBPACK_IMPORTED_MODULE_0__.obrigatorioSemEspacos, (0,src_app_shared_validators_texto_obrigatorio_validator__WEBPACK_IMPORTED_MODULE_0__.minimoSemEspacos)(3)]],
      email: ['', [src_app_shared_validators_texto_obrigatorio_validator__WEBPACK_IMPORTED_MODULE_0__.obrigatorioSemEspacos, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.email]],
      mensagem: ['', [src_app_shared_validators_texto_obrigatorio_validator__WEBPACK_IMPORTED_MODULE_0__.obrigatorioSemEspacos, (0,src_app_shared_validators_texto_obrigatorio_validator__WEBPACK_IMPORTED_MODULE_0__.minimoSemEspacos)(10), _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.maxLength(500)]]
    });
  }
  ngOnInit() {
    this.route.paramMap.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.takeUntil)(this.destroy$)).subscribe(() => {
      this.isFromGestor = this.route.snapshot.queryParamMap.get('from') === 'gestor';
      this.id = this.route.snapshot.paramMap.get('id');
      this.idConjuntoDadoForDialog = parseInt(this.id, 10);
      if (this.isFromGestor) {
        this.hasPermission = true;
      }
      this.debugLog('Iniciando carregamento', {
        id: this.id,
        idConjuntoDado: this.idConjuntoDadoForDialog
      });
      this.carregarPerfilInicial(() => {
        this.verificarSolicitacaoComPersistencia();
        this.fetchDado();
      });
    });
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  carregarPerfilInicial(callback) {
    this.usuarioService.getUsuario().pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.takeUntil)(this.destroy$), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.of)(null))).subscribe(usuario => {
      const perfil = Number(usuario?.infoPerfil ?? 0);
      this.isAdminLogado = perfil === 5;
      if (this.isFromGestor || this.isAdminLogado) {
        this.hasPermission = true;
      }
      callback();
    });
  }
  verificarSolicitacaoComPersistencia() {
    if (!this.idConjuntoDadoForDialog) {
      this.debugLog('ID não disponível, estado = false');
      this.temSolicitacaoEmAnalise = false;
      return;
    }
    const cachedStatus = this.getCachedSolicitacaoStatus(this.idConjuntoDadoForDialog);
    if (cachedStatus !== null) {
      this.temSolicitacaoEmAnalise = cachedStatus;
      this.debugLog('Status do cache', {
        idConjuntoDado: this.idConjuntoDadoForDialog,
        status: cachedStatus
      });
      this.verificarSolicitacaoNoBackend(false);
      return;
    }
    this.debugLog('Cache não disponível, consultando backend');
    this.verificarSolicitacaoNoBackend(true);
  }
  onExpandSlide(slideIndex) {
    if (!this.paineisBI || this.paineisBI.length === 0) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Aviso',
        detail: 'Nenhum painel disponível para expandir',
        life: 3000
      });
      return;
    }
    if (slideIndex < 0 || slideIndex >= this.paineisBI.length) {
      slideIndex = 0;
    }
    this.toggleFullscreen(slideIndex);
  }
  getCachedSolicitacaoStatus(idConjuntoDado) {
    try {
      const cacheStr = localStorage.getItem(this.CACHE_KEY);
      if (!cacheStr) {
        return null;
      }
      const cache = JSON.parse(cacheStr);
      if (!cache.idConjuntoDado || !cache.hasOwnProperty('temSolicitacao') || !cache.timestamp) {
        this.debugLog('Cache com estrutura inválida', cache);
        this.clearCache();
        return null;
      }
      if (cache.idConjuntoDado !== idConjuntoDado) {
        this.debugLog('Cache para ID diferente', {
          esperado: idConjuntoDado,
          encontrado: cache.idConjuntoDado
        });
        return null;
      }
      const age = Date.now() - cache.timestamp;
      if (age > this.CACHE_TTL) {
        this.debugLog('Cache expirado', {
          age: Math.round(age / 60000) + ' min',
          ttl: Math.round(this.CACHE_TTL / 60000) + ' min'
        });
        this.clearCache();
        return null;
      }
      this.debugLog('Cache válido encontrado', {
        idConjuntoDado,
        status: cache.temSolicitacao,
        age: Math.round(age / 1000) + 's'
      });
      return cache.temSolicitacao;
    } catch (error) {
      this.debugLog('Erro ao ler cache', error);
      this.clearCache();
      return null;
    }
  }
  setCachedSolicitacaoStatus(idConjuntoDado, temSolicitacao) {
    try {
      const cache = {
        idConjuntoDado,
        temSolicitacao,
        timestamp: Date.now()
      };
      localStorage.setItem(this.CACHE_KEY, JSON.stringify(cache));
      this.debugLog('Cache salvo', {
        idConjuntoDado,
        temSolicitacao,
        expiraEm: Math.round(this.CACHE_TTL / 60000) + ' min'
      });
    } catch (error) {
      this.debugLog('Erro ao salvar cache', error);
    }
  }
  clearCache() {
    try {
      localStorage.removeItem(this.CACHE_KEY);
      this.debugLog('Cache limpo');
    } catch (error) {
      this.debugLog('Erro ao limpar cache', error);
    }
  }
  verificarSolicitacaoNoBackend(updateUI = true) {
    if (!this.idConjuntoDadoForDialog) {
      this.temSolicitacaoEmAnalise = false;
      return;
    }
    this.buscarSolicitacaoDadosService.obterSolicitacoesPorStatus('EM_ANALISE').subscribe({
      next: resp => {
        const lista = resp?.solicitacoes ?? [];
        const temSolicitacao = lista.some(s => s.idConjuntoDado === this.idConjuntoDadoForDialog);
        this.debugLog('Resposta do backend', {
          idConjuntoDado: this.idConjuntoDadoForDialog,
          temSolicitacao,
          totalSolicitacoes: lista.length
        });
        this.setCachedSolicitacaoStatus(this.idConjuntoDadoForDialog, temSolicitacao);
        if (updateUI) {
          this.temSolicitacaoEmAnalise = temSolicitacao;
        }
      },
      error: error => {
        this.debugLog('Erro na verificação', {
          error
        });
        if (updateUI) {
          this.temSolicitacaoEmAnalise = false;
        }
      }
    });
  }
  verificarSolicitacaoEmAnalise() {
    this.verificarSolicitacaoComPersistencia();
  }
  fetchDado() {
    this.isLoading = true;
    this.conjuntoDadosService.buscarDetalhes(this.id).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.catchError)(err => {
      this.debugLog('Erro ao carregar dados', {
        err
      });
      const mensagem = err?.error?.message ?? '';
      const isCpfNull = mensagem.toLowerCase().includes('cpf: null') || mensagem.toLowerCase().includes('pessoa física não encontrada');
      const isAcessoNegado = !isCpfNull && (Array.isArray(err?.error?.errors) || err?.status === 403 || err?.status === 401 || err?.status === 400);
      if (isAcessoNegado) {
        this.hasPermission = this.isFromGestor || this.isAdminLogado;
      }
      return this.conjuntoDadosService.buscarBasico(this.id).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.map)(item => {
        if (item) {
          this.titulo = item.nombre ?? item.infoTitulo ?? 'Conjunto de Dados';
          this.descricao = item.descricao ?? item.infoDescricao ?? '';
          this.metaDate = this.toLocalDate(item.dataAtualizacao ?? item.dataCriacao);
          const orgaoNome = item.nomeOrganizacao ?? item.siglaOrganizacao ?? 'Órgão';
          this.breadcrumbItems = [{
            label: orgaoNome
          }, {
            label: this.titulo
          }];
          this.orgao = {
            ...this.orgao,
            nome: orgaoNome
          };
          if (item.nomeGestorDado ?? item.nomeCriador ?? item.nomeUsuario) {
            this.usuario = {
              ...this.usuario,
              nome: item.nomeGestorDado ?? item.nomeCriador ?? item.nomeUsuario,
              nomeOrgao: orgaoNome
            };
          }
          if (item.classificacao) {
            const descMap = {
              1: 'Amplo',
              2: 'Institucional',
              3: 'Institucional - Dados Pessoais',
              4: 'Específico'
            };
            const privacidade = this.mapClassificacaoToPrivacy({
              id: item.classificacao,
              descricao: descMap[item.classificacao] ?? ''
            });
            this.metaPrivacyText = privacidade.text;
            this.metaPrivacyClass = privacidade.css;
            this.classificacaoId = item.classificacao;
          }
        } else {
          this.titulo = 'Conjunto de Dados';
          this.breadcrumbItems = [{
            label: 'Órgão'
          }, {
            label: this.titulo
          }];
        }
        this.isLoading = false;
        return null;
      }), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.catchError)(() => {
        this.titulo = 'Conjunto de Dados';
        this.breadcrumbItems = [{
          label: 'Órgão'
        }, {
          label: this.titulo
        }];
        this.isLoading = false;
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.of)(null);
      }));
    })).subscribe(data => {
      if (!data) {
        return;
      }
      this.usuario = {
        ...data.usuario,
        nome: data.nomeGestorDado ?? data.usuario?.nome ?? ''
      };
      this.isPainel = (data.recursos ?? []).some(r => r.tipoTecnologia?.nome?.trim().toLowerCase() === 'painel' || r.tipoTecnologia?.nome?.trim().toLowerCase().includes('dashboard'));
      // fetchPaneis gera token embed via Azure AD e só funciona para
      // recursos BI Corporativo (indCoporativo === 'S' e com usuarioServico).
      // Recursos com arquivo PBIX ou URL direta não passam pela API de token
      // e devem usar infoUrl diretamente — chamar fetchPaneis nesses casos
      // causa erro de token na visualização do usuário.
      const temPainelCorporativo = (data.recursos ?? []).some(r => r.indCoporativo === 'S' && (r.tipoTecnologia?.nome?.trim().toLowerCase() === 'painel' || r.tipoTecnologia?.nome?.trim().toLowerCase().includes('dashboard')));
      if (this.isPainel && temPainelCorporativo) {
        this.fetchPaneis();
      }
      this.datasetForDialog = data.infoTitulo?.trim() || data.infoDescricao?.trim() || '';
      const nomeOrgaoUsuario = data.idOrgaoUsuario != null ? data.nomeOrgaoUsuario?.trim() : null;
      this.orgaoForDialog = nomeOrgaoUsuario || data.usuario?.nomeOrgao?.trim() || '';
      this.camposFormularioForDialog = data.camposFormulario ?? [];
      const formatos = (data.recursos || []).map(r => r.infoFormato).filter(f => !!f).map(f => f.trim()).filter((f, idx, arr) => arr.indexOf(f) === idx);
      const formatoTexto = formatos.length ? formatos.join(', ') : '';
      const tiposTecnologia = Array.from(new Set((data.recursos || []).map(r => r.tipoTecnologia?.nome?.trim()).filter(nome => !!nome)));
      const tipoTexto = tiposTecnologia.length ? tiposTecnologia.join(', ') : 'Conjunto de Dados';
      this.itemsOrgao = [{
        label: 'Tipo:',
        value: tipoTexto
      }, {
        label: 'Atualizado em:',
        value: data.dataAtualizacao ? this.formatarData(data.dataAtualizacao) : 'Sem Atualização'
      },
      // { label: "Licença:", value: "Não especificada" },
      {
        label: 'Formato:',
        value: formatoTexto
      }, {
        label: 'Produto:',
        value: data.produtoColecao?.nome?.trim() || null
      }, {
        label: 'Custodiante:',
        value: data.organizacaoAdministrativa?.nome?.trim() ? data.organizacaoAdministrativa.nome.trim().toLowerCase().replace(/(?:^|\s)\S/g, c => c.toUpperCase()) : null
      }, {
        label: 'Código Externo:',
        value: (data.recursos ?? []).map(r => r.codExterno ?? r.codigoExterno).filter(v => !!v).join(', ') || null
      }].filter(item => item.value !== null && item.value !== '');
      if (!formatoTexto) {
        this.carregarFormatoAPartirDosVisualizadosComFallback();
      }
      this.descricao = data.descCompletaConjunto;
      this.titulo = data.infoTitulo ?? data.infoNome;
      this.condicoesUso = data.condicoesUso ?? '';
      this.etiquetas = data.etiquetas?.map(t => t.name) ?? [];
      this.orgao = {
        ...data.organizacaoAdministrativa,
        nome: data.orgaoMantenedor?.nome?.trim() || (data.idOrgaoUsuario != null ? data.nomeOrgaoUsuario?.trim() : null) || data.usuario?.nomeOrgao?.trim() || data.organizacaoAdministrativa?.nome || ''
      };
      this.recursos = data.recursos;
      this.departamento = data.departamento;
      const orgaoNome = this.orgao?.nome?.trim() || data.departamento?.descUnidadeAdmCompl?.trim() || 'Órgão';
      this.breadcrumbItems = [{
        label: orgaoNome
      }, {
        label: this.titulo
      }];
      this.idConjuntoDadoForDialog = parseInt(this.id, 10) || null;
      this.idOrgaoForDialog = data.departamento?.id ?? null;
      this.idResponsavelTecnicoForDialog = null;
      const privacidade = this.mapClassificacaoToPrivacy(data.statClassificacao);
      this.metaPrivacyText = privacidade.text;
      this.metaPrivacyClass = privacidade.css;
      this.classificacaoId = data.statClassificacao?.id ?? null;
      this.usuarioTemAcesso = data.usuarioTemAcesso ?? false;
      this.requiresEncarregado = this.classificacaoId === 4;
      if (this.requiresEncarregado) {
        const responsaveis = data?.departamento?.responsaveisOrgao ?? [];
        const gestor = responsaveis.find(r => Number(r.indiRespde) === 1) ?? responsaveis[0] ?? null;
        this.encarregadoNomePrefill = gestor?.nomeUsuarioComplemento ? this.humanize(gestor.nomeUsuarioComplemento) : '';
        this.buscarEncarregadoCompleto(parseInt(this.id, 10));
      }
      this.carregarPerfilUsuarioLogado(this.classificacaoId);
      this.metaDate = this.toLocalDate(data.dataCriacao);
      this.metaTag = data.areasTematicas?.[0]?.nome?.trim() ?? '';
      this.isLoading = false;
      this.carregarNomeSolicitante();
    });
  }
  /**
   * Busca o encarregado completo (nome, CPF, e-mail) via endpoint dedicado.
   * GET /responsaveis-orgao/conjunto-dado/{idConjuntoDado}
   * Mais confiável que buscar por nome — retorna o encarregado exato do conjunto.
   */
  buscarEncarregadoCompleto(idConjuntoDado) {
    if (!idConjuntoDado) {
      return;
    }
    this.conjuntoDadosService.buscarEncarregadoPorConjunto(idConjuntoDado).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_6__.take)(1), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.of)([]))).subscribe(responsaveis => {
      const encarregado = responsaveis?.[0] ?? null;
      if (!encarregado) {
        return;
      }
      this.encarregadoNomePrefill = encarregado.nome ? this.humanize(encarregado.nome) : this.encarregadoNomePrefill;
      this.encarregadoCpfPrefill = encarregado.cpf ?? '';
      this.encarregadoEmailPrefill = encarregado.email ?? '';
    });
  }
  /**
   * Busca o nome do usuário exclusivamente via API.
   * JWT claims não são usados pois neste ambiente given_name contém o CPF.
   * Valida que o retorno contém letras para evitar exibir CPF como nome.
   */
  carregarNomeSolicitante() {
    this.usuarioService.getUsuario().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_6__.take)(1), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.of)(null))).subscribe(u => {
      const nome = (u?.nome ?? '').trim();
      const temLetras = /[a-zA-ZÀ-ÿ]/.test(nome);
      if (nome && temLetras) {
        const {
          first: fn,
          last: ln
        } = this.splitNome(nome);
        this.solicitanteNomeForDialog = fn;
        this.solicitanteSobrenomeForDialog = ln;
      }
    });
  }
  fetchPaneis() {
    this.paineisBI = [];
    this.paineisBIErro = null;
    this.paineisBILoading = true;
    this.paineisBIService.buscarPaneis(this.id).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.takeUntil)(this.destroy$), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.catchError)(err => {
      const erros = err?.error?.errors ?? err?.error?.messages ?? [];
      const mensagem = erros.length > 0 ? erros[0] : err?.message ?? 'Não foi possível carregar o painel Power BI.';
      this.paineisBIErro = mensagem;
      this.paineisBILoading = false;
      const isErroPermissao = err?.status === 401 || err?.status === 403 || mensagem.toLowerCase().includes('permiss') || mensagem.toLowerCase().includes('acesso') || mensagem.toLowerCase().includes('autoriza') || mensagem.toLowerCase().includes('token') || mensagem.toLowerCase().includes('azure') || mensagem.toLowerCase().includes('aadsts');
      if (isErroPermissao) {
        this.paineisBIDialogMensagem = mensagem;
        this.paineisBIDialogVisible = true;
      } else {
        this.messageService.add({
          severity: 'error',
          summary: 'Erro ao carregar painel',
          detail: mensagem,
          life: 8000
        });
      }
      this.debugLog('[PAINEL BI] Erro ao buscar paineis', {
        status: err?.status,
        isErroPermissao,
        mensagem
      });
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.of)([]);
    })).subscribe(data => {
      this.paineisBI = data ?? [];
      this.paineisBILoading = false;
    });
  }
  carregarPerfilUsuarioLogado(classificacaoId) {
    this.usuarioService.getUsuario().pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.takeUntil)(this.destroy$), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.of)(null))).subscribe(usuario => {
      const perfil = Number(usuario?.infoPerfil ?? 0);
      this.isAdminLogado = perfil === 5;
      this.debugLog('[PERMISSÃO] Perfil do usuário logado', {
        infoPerfil: perfil,
        isAdminLogado: this.isAdminLogado,
        isFromGestor: this.isFromGestor,
        classificacaoId,
        conjuntoDadosId: this.id
      });
      if (this.isFromGestor || this.isAdminLogado) {
        this.hasPermission = true;
        this.permissaoVerificada = true;
        this.debugLog('[PERMISSÃO] Acesso liberado — Gestor ou Administrador', {
          motivo: this.isAdminLogado ? 'ADMINISTRADOR (perfil 5)' : 'GESTOR (from=gestor)',
          hasPermission: true
        });
        return;
      }
      if (classificacaoId === 1) {
        this.hasPermission = true;
        this.permissaoVerificada = true;
        this.debugLog('[PERMISSÃO] Acesso liberado — Amplo (classificacaoId=1)', {
          hasPermission: true
        });
        return;
      }
      this.debugLog('[PERMISSÃO] Consultando backend para verificar permissão', {
        classificacaoId,
        endpoint: `/possui-permissao-conjuntodado/${this.id}`
      });
      this.getHasPermission();
    });
  }
  getHasPermission() {
    if (this.isFromGestor || this.isAdminLogado) {
      this.hasPermission = true;
      return;
    }
    this.usuarioService.hasPermission(this.id).subscribe({
      next: temPermissao => {
        this.hasPermission = temPermissao;
        this.permissaoVerificada = true;
        this.debugLog('[PERMISSÃO] Resposta do backend', {
          hasPermission: temPermissao,
          exibirBotaoSolicitar: !temPermissao
        });
      },
      error: () => {
        this.hasPermission = false;
        this.permissaoVerificada = true;
        this.debugLog('[PERMISSÃO] Erro ao verificar permissão — negando acesso por segurança', {
          hasPermission: false
        });
      }
    });
  }
  setFormatoValue(value) {
    const idx = this.itemsOrgao.findIndex(i => i.label === 'Formato');
    const finalValue = (value || '').trim();
    if (idx >= 0) {
      this.itemsOrgao[idx] = {
        ...this.itemsOrgao[idx],
        value: finalValue
      };
    } else {
      this.itemsOrgao.push({
        label: 'Formato',
        value: finalValue
      });
    }
  }
  carregarFormatoAPartirDosVisualizadosComFallback() {
    this.conjuntoDadosService.buscarVisualizados().subscribe({
      next: lista => {
        const atual = lista.find(c => c.id === Number(this.id));
        const formatosUnicos = Array.from(new Set((atual?.recursos || []).map(r => (r.infoFormato || '').trim()).filter(f => !!f)));
        const formatoTexto = formatosUnicos.join(', ');
        this.setFormatoValue(formatoTexto || 'Sem informação');
      },
      error: err => {
        this.debugLog('Erro ao buscar visualizados', {
          err
        });
        this.setFormatoValue('Sem informação');
      }
    });
  }
  marcarSolicitacaoEmAnalise() {
    if (!this.idConjuntoDadoForDialog) {
      return;
    }
    this.temSolicitacaoEmAnalise = true;
    this.setCachedSolicitacaoStatus(this.idConjuntoDadoForDialog, true);
  }
  onSolicitacaoDeAcesso(evt) {
    this.idResponsavelTecnicoForDialog = evt.idResponsavelTecnico ?? null;
  }
  onShowDetail() {
    this.messageService.add({
      severity: 'info',
      summary: 'Detalhes',
      detail: 'Exibir detalhes do conjunto.',
      life: 3000
    });
  }
  splitNome(full) {
    const nome = (full ?? '').trim();
    if (!nome) {
      return {
        first: '',
        last: ''
      };
    }
    const [first, ...rest] = nome.split(/\s+/);
    return {
      first,
      last: rest.join(' ')
    };
  }
  mapClassificacaoToPrivacy(stat) {
    if (!stat) {
      return {
        text: '',
        css: ''
      };
    }
    if (stat.id === 1) {
      return {
        text: stat.descricao ?? '',
        css: 'privacy--publico'
      };
    }
    return {
      text: stat.descricao ?? '',
      css: 'privacy--default'
    };
  }
  formatarData(dateStr) {
    if (!dateStr) {
      return '';
    }
    const partes = dateStr.split('-');
    if (partes.length !== 3) {
      return dateStr;
    }
    if (partes[2].length === 4) {
      const [dia, mes, ano] = partes;
      return `${dia}/${mes}/${ano}`;
    }
    if (partes[0].length === 4) {
      const [ano, mes, dia] = partes;
      return `${dia}/${mes}/${ano}`;
    }
    return dateStr;
  }
  toLocalDate(dateStr) {
    if (!dateStr) {
      return null;
    }
    const partes = dateStr.split('-');
    if (partes.length === 3) {
      if (partes[2].length === 4) {
        const [dia, mes, ano] = partes;
        const dataConvertida = new Date(Number(ano), Number(mes) - 1, Number(dia));
        return isNaN(dataConvertida.getTime()) ? null : dataConvertida;
      }
      if (partes[0].length === 4) {
        const [ano, mes, dia] = partes;
        const dataConvertida = new Date(Number(ano), Number(mes) - 1, Number(dia));
        return isNaN(dataConvertida.getTime()) ? null : dataConvertida;
      }
    }
    const dt = new Date(dateStr);
    return isNaN(dt.getTime()) ? null : dt;
  }
  onSolicitarDownload(item) {
    if (item?.infoUrl) {
      window.open(item.infoUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    this.messageService.add({
      severity: 'warn',
      summary: 'Atenção',
      detail: 'O recurso não possui link direto para download configurado. Solicite o acesso ao Gestor de Dados ou ao responsável técnico.',
      life: 5000
    });
  }
  toggleFullscreen(index) {
    if (this.indexPaineiFullScreen === index) {
      this.exitFullscreen();
      return;
    }
    this.indexPaineiFullScreen = index;
    setTimeout(() => {
      const elem = document.getElementById('conteudoFullscreen');
      if (!elem) {
        this.activateManualFullscreen();
        return;
      }
      elem.style.display = 'block';
      this.attemptNativeFullscreen(elem);
    }, 100);
  }
  attemptNativeFullscreen(elem) {
    if (elem.requestFullscreen) {
      elem.requestFullscreen().then(() => {
        this.isManualFullscreen = false;
      }).catch(() => {
        this.activateManualFullscreen();
      });
    } else if (elem.webkitRequestFullscreen) {
      try {
        elem.webkitRequestFullscreen();
        this.isManualFullscreen = false;
      } catch (error) {
        this.activateManualFullscreen();
      }
    } else if (elem.msRequestFullscreen) {
      try {
        elem.msRequestFullscreen();
        this.isManualFullscreen = false;
      } catch (error) {
        this.activateManualFullscreen();
      }
    } else {
      this.activateManualFullscreen();
    }
  }
  activateManualFullscreen() {
    const elem = document.getElementById('conteudoFullscreen');
    if (!elem) {
      return;
    }
    elem.style.position = 'fixed';
    elem.style.top = '0';
    elem.style.left = '0';
    elem.style.width = '100vw';
    elem.style.height = '100vh';
    elem.style.zIndex = '9999';
    elem.style.backgroundColor = '#000';
    elem.style.display = 'flex';
    elem.style.alignItems = 'center';
    elem.style.justifyContent = 'center';
    this.addCloseButton(elem);
    document.body.style.overflow = 'hidden';
    this.isManualFullscreen = true;
    this.messageService.add({
      severity: 'success',
      summary: 'Painel Expandido',
      detail: 'Painel aberto em tela cheia. Pressione ESC ou clique no X para sair.',
      life: 3000
    });
  }
  addCloseButton(elem) {
    const existingBtn = elem.querySelector('.manual-close-btn');
    if (existingBtn) {
      existingBtn.remove();
    }
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '✕';
    closeBtn.className = 'manual-close-btn';
    closeBtn.style.cssText = `
            position: absolute;
            top: 20px;
            right: 20px;
            background: rgba(255,255,255,0.9);
            border: none;
            border-radius: 50%;
            width: 40px;
            height: 40px;
            font-size: 20px;
            font-weight: bold;
            cursor: pointer;
            z-index: 10001;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: background-color 0.2s;
        `;
    closeBtn.addEventListener('mouseenter', () => {
      closeBtn.style.backgroundColor = 'rgba(255,255,255,1)';
    });
    closeBtn.addEventListener('mouseleave', () => {
      closeBtn.style.backgroundColor = 'rgba(255,255,255,0.9)';
    });
    closeBtn.addEventListener('click', e => {
      e.stopPropagation();
      this.exitFullscreen();
    });
    elem.appendChild(closeBtn);
  }
  abrirPainelFullscreen(evento) {
    // Recurso com URL direta ou arquivo PBIX (não BI Corporativo):
    // renderiza dentro de um iframe no mesmo container de fullscreen da página,
    // permitindo chamar requestFullscreen() sem bloqueio do browser.
    if (evento && evento.indCoporativo !== 'S') {
      const url = evento.infoUrl ?? null;
      if (!url) {
        this.messageService.add({
          severity: 'warn',
          summary: 'Aviso',
          detail: 'O recurso não possui link ou arquivo configurado para visualização.',
          life: 4000
        });
        return;
      }
      this.urlPainelDireto = url;
      this.indexPaineiFullScreen = -1; // sentinela: ativa o container sem usar paineisBI
      setTimeout(() => {
        const elem = document.getElementById('conteudoFullscreen');
        if (!elem) {
          // fallback: abre em nova aba se o container não existir
          window.open(url, '_blank', 'noopener,noreferrer');
          this.urlPainelDireto = null;
          this.indexPaineiFullScreen = null;
          return;
        }
        elem.style.display = 'block';
        this.attemptNativeFullscreen(elem);
      }, 100);
      return;
    }
    // BI Corporativo (indCoporativo === 'S'): usa embed com token gerado pela API.
    this.urlPainelDireto = null;
    if (this.paineisBI?.length) {
      this.toggleFullscreen(0);
    } else {
      this.messageService.add({
        severity: 'warn',
        summary: 'Aviso',
        detail: 'Nenhum painel disponível para expandir',
        life: 3000
      });
    }
  }
  exitFullscreen() {
    if (this.isManualFullscreen) {
      this.cleanupManualFullscreen();
    }
    this.attemptExitNativeFullscreen();
    this.indexPaineiFullScreen = null;
    this.isManualFullscreen = false;
    this.urlPainelDireto = null;
  }
  cleanupManualFullscreen() {
    document.body.style.overflow = '';
    const closeBtn = document.querySelector('.manual-close-btn');
    if (closeBtn) {
      closeBtn.remove();
    }
    const elem = document.getElementById('conteudoFullscreen');
    if (elem) {
      elem.style.position = '';
      elem.style.top = '';
      elem.style.left = '';
      elem.style.width = '';
      elem.style.height = '';
      elem.style.zIndex = '';
      elem.style.backgroundColor = '';
      elem.style.display = '';
      elem.style.alignItems = '';
      elem.style.justifyContent = '';
    }
  }
  attemptExitNativeFullscreen() {
    if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    } else if (document.webkitExitFullscreen) {
      try {
        document.webkitExitFullscreen();
      } catch (err) {}
    } else if (document.msExitFullscreen) {
      try {
        document.msExitFullscreen();
      } catch (err) {}
    }
  }
  onFullScreenChange() {
    const isInFullscreen = !!document.fullscreenElement;
    if (!isInFullscreen && this.indexPaineiFullScreen !== null && !this.isManualFullscreen) {
      this.indexPaineiFullScreen = null;
    }
  }
  onEscapeKey() {
    if (this.indexPaineiFullScreen !== null) {
      this.exitFullscreen();
    }
  }
  abrirSolicitacaoEmail() {
    this.solicitacaoDialogVisible = true;
    this.solicitacaoMensagemErro = '';
    this.usuarioService.getUsuario().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_6__.take)(1), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.of)(null))).subscribe(usuario => {
      const nome = this.solicitacaoForm.get('nomeCompleto');
      const email = this.solicitacaoForm.get('email');
      if (usuario?.nome && !nome?.value) {
        nome?.setValue(String(usuario.nome).trim());
      }
      if (usuario?.email && !email?.value) {
        email?.setValue(String(usuario.email).trim());
      }
    });
  }
  fecharSolicitacaoDialog() {
    this.solicitacaoDialogVisible = false;
    this.solicitacaoForm.reset();
    this.solicitacaoMensagemErro = '';
  }
  fecharSolicitacaoSuccessDialog() {
    this.solicitacaoSuccessVisible = false;
    this.solicitacaoMensagemSucesso = '';
  }
  enviarSolicitacaoEmail() {
    if (this.solicitacaoForm.invalid) {
      Object.keys(this.solicitacaoForm.controls).forEach(key => {
        this.solicitacaoForm.get(key)?.markAsTouched();
      });
      return;
    }
    this.solicitacaoCarregando = true;
    this.solicitacaoMensagemErro = '';
    const dados = (0,src_app_shared_validators_texto_obrigatorio_validator__WEBPACK_IMPORTED_MODULE_0__.valoresAparados)(this.solicitacaoForm);
    const payload = {
      idConjuntoDado: this.idConjuntoDadoForDialog,
      idOrgao: this.idOrgaoForDialog,
      mensagem: dados.mensagem,
      nome: dados.nomeCompleto,
      email: dados.email
    };
    this.conjuntoDadosService.solicitarRecurso(payload).subscribe({
      next: () => {
        this.solicitacaoCarregando = false;
        this.solicitacaoMensagemSucesso = 'Solicitação enviada com sucesso! Sua requisição foi encaminhada para o gestor de dados responsável.';
        this.fecharSolicitacaoDialog();
        this.solicitacaoSuccessVisible = true;
      },
      error: err => {
        this.solicitacaoCarregando = false;
        const body = err?.error;
        const errors = Array.isArray(body?.errors) ? body.errors : [];
        this.solicitacaoMensagemErro = errors.filter(Boolean).join('. ') || body?.userMessage || body?.message || body?.detail || err?.message || 'Erro no envio. Tente novamente.';
      }
    });
  }
  get solicitacaoContadorCaracteres() {
    return `${this.solicitacaoForm.get('mensagem')?.value?.length || 0}/500`;
  }
  debugLog(message, data) {
    const isDebugMode = localStorage.getItem(this.DEBUG_KEY) === 'true' || !this.isProduction();
    if (isDebugMode) {
      console.log(`[DadosDetalhe] ${message}`, data || '');
    }
  }
  isProduction() {
    try {
      const env = window?.ng?.getContext?.(document.body)?.injector?.get?.('environment') ?? window.__env ?? null;
      if (env && typeof env.production === 'boolean') {
        return env.production;
      }
      return !window.location.hostname.includes('localhost') && !window.location.hostname.includes('127.0.0.1') && !window.location.hostname.includes('desenv');
    } catch {
      return false;
    }
  }
  clearSolicitacaoCache() {
    this.clearCache();
    this.debugLog('Cache limpo manualmente');
  }
  forceRefreshStatus() {
    this.debugLog('Forçando verificação no backend');
    this.verificarSolicitacaoNoBackend(true);
  }
  static {
    this.ɵfac = function DadosDetalheComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || DadosDetalheComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_9__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](src_app_modules_core_services_conjunto_dados_conjunto_dados_service__WEBPACK_IMPORTED_MODULE_10__.ConjuntoDadosService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](src_app_modules_core_services_power_bi_paineisbi_service__WEBPACK_IMPORTED_MODULE_11__.PaineisBIService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_12__.UsuarioService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](src_app_modules_core_auth_auth_service__WEBPACK_IMPORTED_MODULE_13__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](src_app_modules_core_services_buscar_solicitacao_dados_buscar_solicitacao_dados__WEBPACK_IMPORTED_MODULE_14__.BuscarSolicitacaoDadosService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](primeng_api__WEBPACK_IMPORTED_MODULE_15__.MessageService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_platform_browser__WEBPACK_IMPORTED_MODULE_16__.DomSanitizer), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_7__.FormBuilder));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineComponent"]({
      type: DadosDetalheComponent,
      selectors: [["app-dados-detalhe"]],
      hostBindings: function DadosDetalheComponent_HostBindings(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("fullscreenchange", function DadosDetalheComponent_fullscreenchange_HostBindingHandler() {
            return ctx.onFullScreenChange();
          }, false, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresolveDocument"])("webkitfullscreenchange", function DadosDetalheComponent_webkitfullscreenchange_HostBindingHandler() {
            return ctx.onFullScreenChange();
          }, false, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresolveDocument"])("mozfullscreenchange", function DadosDetalheComponent_mozfullscreenchange_HostBindingHandler() {
            return ctx.onFullScreenChange();
          }, false, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresolveDocument"])("MSFullscreenChange", function DadosDetalheComponent_MSFullscreenChange_HostBindingHandler() {
            return ctx.onFullScreenChange();
          }, false, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresolveDocument"])("keydown.escape", function DadosDetalheComponent_keydown_escape_HostBindingHandler() {
            return ctx.onEscapeKey();
          }, false, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresolveDocument"]);
        }
      },
      inputs: {
        embedUrl: "embedUrl"
      },
      standalone: false,
      decls: 38,
      vars: 33,
      consts: [["slide", ""], ["style", "\n        display: flex;\n        flex-direction: column;\n        align-items: center;\n        justify-content: center;\n        min-height: 40rem;\n        gap: 2rem;\n    ", 4, "ngIf"], [4, "ngIf"], ["closeAriaLabel", "Fechar", "header", "Solicitar Dados", 1, "solicitacao-dialog", 3, "visibleChange", "onHide", "visible", "modal", "closable", "draggable", "resizable", "responsive"], [1, "dialog-content"], ["class", "messages-container", 4, "ngIf"], [1, "solicitacao-form", 3, "formGroup"], [1, "field"], ["for", "solNome", 1, "field-label"], ["type", "text", "pInputText", "", "id", "solNome", "required", "", "formControlName", "nomeCompleto", "placeholder", "Digite seu nome completo", 1, "w-full"], ["class", "error-text", 4, "ngIf"], ["for", "solEmail", 1, "field-label"], ["type", "email", "pInputText", "", "id", "solEmail", "required", "", "formControlName", "email", "placeholder", "Digite seu e-mail", 1, "w-full"], ["for", "solMensagem", 1, "field-label"], ["pInputTextarea", "", "id", "solMensagem", "required", "", "formControlName", "mensagem", "placeholder", "Descreva o problema que voc\u00EA encontrou para acessar os dados deste conjunto...", "rows", "6", 1, "w-full"], [1, "message-footer"], [1, "character-counter"], [1, "dialog-footer"], ["label", "Cancelar", "icon", "pi pi-times", 1, "p-button-text", 3, "click", "disabled"], ["label", "Enviar Solicita\u00E7\u00E3o", "icon", "pi pi-send", "type", "button", 3, "click", "loading", "disabled"], ["header", "Solicita\u00E7\u00E3o Enviada", 1, "success-dialog", 3, "visibleChange", "visible", "modal", "closable", "draggable", "resizable", "responsive"], [1, "success-content"], [1, "success-icon"], [1, "pi", "pi-check-circle", 2, "font-size", "4rem", "color", "#03814f"], [1, "success-message"], [1, "success-footer"], ["label", "OK", "icon", "pi pi-check", 1, "success-ok-button", 3, "click"], [2, "display", "flex", "flex-direction", "column", "align-items", "center", "justify-content", "center", "min-height", "40rem", "gap", "2rem"], ["strokeWidth", "4", "styleClass", "w-6rem h-6rem", "animationDuration", ".8s"], [2, "font-size", "1.4rem", "color", "#6b7280"], ["class", "section", 4, "ngIf"], [1, "content"], [1, "section"], [1, "breadcrumb-row"], [3, "items", 4, "ngIf"], [1, "main-content"], [1, "left-column"], [3, "info", "titulo", "descricaoCargo", "urlLogo"], [3, "solicitarAcesso", "solicitacaoEnviada", "info", "forceEncarregado", "titulo", "items", "datasetForDialog", "orgaoForDialog", "camposFormulario", "solicitanteNomeForDialog", "solicitanteSobrenomeForDialog", "permission", "isGestor", "isAdmin", "classificacaoId", "idConjuntoDado", "idOrgao", "idResponsavelTecnico", "encarregadoNomePrefill", "encarregadoCpfPrefill", "encarregadoEmailPrefill", "solicitacaoEmAnalise"], [1, "right-column"], [1, "meta"], [3, "tag", "publishedAt", "privacyText", "privacyClass"], [1, "informacao", "texto-quebra"], [1, "titulo"], [1, "descricao", "texto-quebra", 3, "innerHTML"], [3, "tags"], [1, "titulo-recursos-header"], ["class", "link-problemas", 3, "click", 4, "ngIf"], [1, "recursos"], [3, "titulo", "subtitulo", "tags", "infoFormato", "tipoTecnologiaNome", "infoUrl", "indCoporativo", "classificacaoId", "usuarioTemAcesso", "explorarPainel", "solicitarDownload", "solicitarAcesso", 4, "ngFor", "ngForOf", "ngForTrackBy"], [3, "titles"], [3, "departamento", "conjuntoDadoId"], ["id", "conteudoFullscreen", "class", "conteudo-container", 4, "ngIf"], ["closeAriaLabel", "Fechar", "styleClass", "painel-bi-permissao-dialog", 3, "visibleChange", "visible", "modal", "closable", "draggable", "resizable", "baseZIndex"], ["pTemplate", "header"], [1, "pbi-body"], [1, "pbi-message"], ["class", "pbi-detalhe-tecnico", 4, "ngIf"], ["pTemplate", "footer"], [1, "header-slider"], [3, "expandSlide", "showFullScreen"], [4, "ngFor", "ngForOf"], [3, "data"], [1, "padrao"], ["aria-label", "logo", "class", "image-padrao", 3, "src", "click", 4, "ngIf"], ["aria-label", "logo", 1, "image-padrao", 3, "click", "src"], [3, "items"], [1, "link-problemas", 3, "click"], [3, "explorarPainel", "solicitarDownload", "solicitarAcesso", "titulo", "subtitulo", "tags", "infoFormato", "tipoTecnologiaNome", "infoUrl", "indCoporativo", "classificacaoId", "usuarioTemAcesso"], [1, "accordion-content", "texto-quebra"], [1, "accordion-condicoes", "texto-quebra"], ["id", "conteudoFullscreen", 1, "conteudo-container"], [3, "data", 4, "ngIf"], ["class", "iframe-painel-direto", "frameborder", "0", "allowfullscreen", "", "allow", "fullscreen", "title", "Visualiza\u00E7\u00E3o do painel", 3, "src", 4, "ngIf"], ["frameborder", "0", "allowfullscreen", "", "allow", "fullscreen", "title", "Visualiza\u00E7\u00E3o do painel", 1, "iframe-painel-direto", 3, "src"], [1, "pbi-header"], [1, "pbi-icon-wrap"], ["aria-hidden", "true", 1, "pi", "pi-lock"], [1, "pbi-header-text"], [1, "pbi-title"], [1, "pbi-subtitle"], [1, "pbi-detalhe-tecnico"], ["aria-hidden", "true", 1, "pi", "pi-exclamation-triangle", "pbi-detalhe-icon"], [1, "pbi-detalhe-texto"], [1, "pbi-footer"], [1, "pbi-footer-hint"], [1, "pbi-footer-hint-title"], [1, "pbi-footer-hint-sub"], [1, "pbi-footer-actions"], ["pButton", "", "aria-label", "Fechar", "type", "button", "label", "Fechar", 1, "p-button", "pbi-btn-fechar", 3, "click"], [1, "messages-container"], [1, "error-message"], [1, "pi", "pi-exclamation-triangle"], [1, "error-text"]],
      template: function DadosDetalheComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](0, DadosDetalheComponent_div_0_Template, 4, 0, "div", 1)(1, DadosDetalheComponent_ng_container_1_Template, 41, 51, "ng-container", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "p-dialog", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtwoWayListener"]("visibleChange", function DadosDetalheComponent_Template_p_dialog_visibleChange_2_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtwoWayBindingSet"](ctx.solicitacaoDialogVisible, $event) || (ctx.solicitacaoDialogVisible = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("onHide", function DadosDetalheComponent_Template_p_dialog_onHide_2_listener() {
            return ctx.fecharSolicitacaoDialog();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, DadosDetalheComponent_div_4_Template, 4, 1, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "div", 6)(6, "div", 7)(7, "label", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](8, "Nome Completo *");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](9, "input", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](10, DadosDetalheComponent_small_10_Template, 2, 1, "small", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](11, "div", 7)(12, "label", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](13, "E-mail *");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](14, "input", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](15, DadosDetalheComponent_small_15_Template, 2, 1, "small", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](16, "div", 7)(17, "label", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](18, "Mensagem *");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](19, "textarea", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](20, "div", 15)(21, "small", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](22);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](23, DadosDetalheComponent_small_23_Template, 2, 1, "small", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](24, "div", 17)(25, "p-button", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function DadosDetalheComponent_Template_p_button_click_25_listener() {
            return ctx.fecharSolicitacaoDialog();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](26, "p-button", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function DadosDetalheComponent_Template_p_button_click_26_listener() {
            return ctx.enviarSolicitacaoEmail();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](27, "p-dialog", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtwoWayListener"]("visibleChange", function DadosDetalheComponent_Template_p_dialog_visibleChange_27_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtwoWayBindingSet"](ctx.solicitacaoSuccessVisible, $event) || (ctx.solicitacaoSuccessVisible = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](28, "div", 21)(29, "div", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](30, "i", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](31, "div", 24)(32, "h4");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](33, "Sucesso!");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](34, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](35);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](36, "div", 25)(37, "p-button", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function DadosDetalheComponent_Template_p_button_click_37_listener() {
            return ctx.fecharSolicitacaoSuccessDialog();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()()();
        }
        if (rf & 2) {
          let tmp_10_0;
          let tmp_11_0;
          let tmp_12_0;
          let tmp_13_0;
          let tmp_14_0;
          let tmp_16_0;
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.isLoading);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", !ctx.isLoading);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtwoWayProperty"]("visible", ctx.solicitacaoDialogVisible);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("modal", true)("closable", true)("draggable", false)("resizable", false)("responsive", true);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.solicitacaoMensagemErro);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("formGroup", ctx.solicitacaoForm);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵattribute"]("aria-invalid", ((tmp_10_0 = ctx.solicitacaoForm.get("nomeCompleto")) == null ? null : tmp_10_0.invalid) && ((tmp_10_0 = ctx.solicitacaoForm.get("nomeCompleto")) == null ? null : tmp_10_0.touched));
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ((tmp_11_0 = ctx.solicitacaoForm.get("nomeCompleto")) == null ? null : tmp_11_0.invalid) && ((tmp_11_0 = ctx.solicitacaoForm.get("nomeCompleto")) == null ? null : tmp_11_0.touched));
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵattribute"]("aria-invalid", ((tmp_12_0 = ctx.solicitacaoForm.get("email")) == null ? null : tmp_12_0.invalid) && ((tmp_12_0 = ctx.solicitacaoForm.get("email")) == null ? null : tmp_12_0.touched));
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ((tmp_13_0 = ctx.solicitacaoForm.get("email")) == null ? null : tmp_13_0.invalid) && ((tmp_13_0 = ctx.solicitacaoForm.get("email")) == null ? null : tmp_13_0.touched));
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵattribute"]("aria-invalid", ((tmp_14_0 = ctx.solicitacaoForm.get("mensagem")) == null ? null : tmp_14_0.invalid) && ((tmp_14_0 = ctx.solicitacaoForm.get("mensagem")) == null ? null : tmp_14_0.touched));
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx.solicitacaoContadorCaracteres);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ((tmp_16_0 = ctx.solicitacaoForm.get("mensagem")) == null ? null : tmp_16_0.invalid) && ((tmp_16_0 = ctx.solicitacaoForm.get("mensagem")) == null ? null : tmp_16_0.touched));
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", ctx.solicitacaoCarregando);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("loading", ctx.solicitacaoCarregando)("disabled", ctx.solicitacaoForm.invalid);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵstyleMap"](_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpureFunction0"](31, _c0));
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtwoWayProperty"]("visible", ctx.solicitacaoSuccessVisible);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("modal", true)("closable", false)("draggable", false)("resizable", false)("responsive", true);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx.solicitacaoMensagemSucesso);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵstyleMap"](_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpureFunction0"](32, _c1));
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_17__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_17__.NgIf, _shared_components_card_detalhe_usuario_card_detalhe_usuario_component__WEBPACK_IMPORTED_MODULE_18__.CardDetalheUsuarioComponent, _shared_components_card_detalhe_orgao_card_detalhe_orgao_component__WEBPACK_IMPORTED_MODULE_19__.CardDetalheOrgaoComponent, _shared_components_card_recurso_card_recurso_component__WEBPACK_IMPORTED_MODULE_20__.CardRecursoComponent, _shared_components_breadcrumbs_breadcrumbs_component__WEBPACK_IMPORTED_MODULE_21__.BreadcrumbsComponent, _shared_components_accordion_accordion_component__WEBPACK_IMPORTED_MODULE_22__.AccordionComponent, _shared_components_embed_powerbi_embed_powerbi_component__WEBPACK_IMPORTED_MODULE_23__.EmbedPowerbiComponent, _shared_components_slider_slider_component__WEBPACK_IMPORTED_MODULE_24__.SliderComponent, _shared_components_badges_badges_component__WEBPACK_IMPORTED_MODULE_25__.BadgesComponent, _shared_components_recurso_meta_recurso_meta_component__WEBPACK_IMPORTED_MODULE_26__.RecursoMetaComponent, primeng_button__WEBPACK_IMPORTED_MODULE_27__.ButtonDirective, primeng_button__WEBPACK_IMPORTED_MODULE_27__.Button, primeng_api__WEBPACK_IMPORTED_MODULE_15__.PrimeTemplate, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.RequiredValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.FormControlName, primeng_dialog__WEBPACK_IMPORTED_MODULE_28__.Dialog, primeng_inputtext__WEBPACK_IMPORTED_MODULE_29__.InputText, primeng_textarea__WEBPACK_IMPORTED_MODULE_30__.Textarea, primeng_progressspinner__WEBPACK_IMPORTED_MODULE_31__.ProgressSpinner, _noticias_noticias_component__WEBPACK_IMPORTED_MODULE_32__.NoticiasComponent, _conjunto_sugestoes_conjunto_sugestoes_component__WEBPACK_IMPORTED_MODULE_33__.ConjuntoSugestoesComponent],
      styles: [".content[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n}\n\n.titulo-recursos-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: baseline;\n  gap: 1.6rem;\n  margin-bottom: 1rem;\n}\n.titulo-recursos-header[_ngcontent-%COMP%]   .titulo[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n\n.link-problemas[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 600;\n  color: #03814f;\n  cursor: pointer;\n  white-space: nowrap;\n}\n.link-problemas[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n\n.breadcrumb-row[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 2.5rem;\n  padding: 0.5rem 0;\n  display: flex;\n  align-items: center;\n  box-sizing: content-box;\n  margin-bottom: 0.5rem;\n}\n\n.content[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%] {\n  width: 125rem;\n  margin: 5rem 5rem;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  gap: 3rem;\n}\n\n.header-slider[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 88rem;\n}\n\n.main-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  gap: 2rem;\n  width: 100%;\n  margin-top: 20px;\n}\n\n.left-column[_ngcontent-%COMP%] {\n  width: 39.5rem;\n  display: flex;\n  flex-direction: column;\n  gap: 2.4rem;\n}\n\n.right-column[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  width: 82.1rem;\n  padding: 1rem;\n  gap: 2rem;\n  min-width: 0;\n  max-width: 100%;\n  overflow: hidden;\n}\n\n.texto-quebra[_ngcontent-%COMP%], \n.informacao[_ngcontent-%COMP%], \n.informacao[_ngcontent-%COMP%]   .titulo[_ngcontent-%COMP%], \n.informacao[_ngcontent-%COMP%]   .descricao[_ngcontent-%COMP%], \n.accordion-content[_ngcontent-%COMP%], \n.accordion-condicoes[_ngcontent-%COMP%], \n[_nghost-%COMP%]     .accordion-content *, \n[_nghost-%COMP%]     .accordion-condicoes * {\n  max-width: 100%;\n  white-space: normal;\n  overflow-wrap: anywhere;\n  word-break: break-word;\n  box-sizing: border-box;\n}\n\n.informacao[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  width: 100%;\n  max-width: 100%;\n  min-width: 0;\n  overflow: hidden;\n}\n.informacao[_ngcontent-%COMP%]   .titulo[_ngcontent-%COMP%] {\n  font-size: 2.8rem;\n  font-weight: 700;\n  line-height: 120%;\n  color: #18181b;\n}\n.informacao[_ngcontent-%COMP%]   .descricao[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n  line-height: 150%;\n  color: #26272b;\n  text-align: justify;\n  max-width: 100%;\n  white-space: normal;\n  overflow-wrap: anywhere;\n  word-break: break-word;\n}\n.informacao[_ngcontent-%COMP%]   .recursos[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n\n.accordion-content[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 400;\n  line-height: 150%;\n  color: #26272b;\n  text-align: justify;\n  width: 100%;\n  max-width: 100%;\n  min-width: 0;\n  overflow: hidden;\n  white-space: normal;\n  overflow-wrap: anywhere;\n  word-break: break-word;\n}\n\napp-slider[_ngcontent-%COMP%]   app-embed-powerbi[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 100%;\n}\napp-slider[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 100%;\n}\n\n.option[_ngcontent-%COMP%] {\n  padding: 0.8rem 1.6rem;\n  border: 1px solid #006b56;\n  border-radius: 0.6rem;\n  color: #006b56;\n  font-weight: 600;\n  cursor: pointer;\n  text-align: center;\n  transition: all 0.2s ease;\n}\n.option[_ngcontent-%COMP%]:hover {\n  background: #006b56;\n  color: #fff;\n}\n.option.disabled[_ngcontent-%COMP%] {\n  cursor: default;\n  opacity: 0.6;\n  pointer-events: none;\n}\n\n[_nghost-%COMP%]     app-breadcumps .bc {\n  width: 100%;\n  height: 100%;\n  overflow-x: auto;\n}\n\n[_nghost-%COMP%]     app-breadcumps .bc__list {\n  white-space: nowrap;\n}\n\n[_nghost-%COMP%]     app-breadcumps .bc__link, \n[_nghost-%COMP%]     app-breadcumps .bc__label {\n  max-width: none;\n  overflow: visible;\n  text-overflow: clip;\n}\n\n.conteudo-container[_ngcontent-%COMP%] {\n  padding: 1rem;\n  transition: all 0.3s ease;\n}\n\n[_ngcontent-%COMP%]:fullscreen   .conteudo-container[_ngcontent-%COMP%], \n[_ngcontent-%COMP%]:-webkit-full-screen   .conteudo-container[_ngcontent-%COMP%], \n[_ngcontent-%COMP%]:-moz-full-screen   .conteudo-container[_ngcontent-%COMP%] {\n  width: 100vw;\n  height: 100vh;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  overflow-y: auto;\n  box-sizing: border-box;\n  padding: 0;\n}\n\n.iframe-painel-direto[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  border: none;\n  display: block;\n}\n\n[_ngcontent-%COMP%]:fullscreen   .iframe-painel-direto[_ngcontent-%COMP%], \n[_ngcontent-%COMP%]:-webkit-full-screen   .iframe-painel-direto[_ngcontent-%COMP%], \n[_ngcontent-%COMP%]:-moz-full-screen   .iframe-painel-direto[_ngcontent-%COMP%] {\n  width: 100vw;\n  height: 100vh;\n}\n\n.padrao[_ngcontent-%COMP%] {\n  width: 28%;\n}\n.padrao[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n}\n\n.meta[_ngcontent-%COMP%] {\n  width: auto;\n  max-width: 100%;\n  min-height: 3.4rem;\n  display: flex;\n  align-items: center;\n}\n\n@media (max-width: 767px) {\n  .breadcrumb-row[_ngcontent-%COMP%] {\n    width: 100%;\n    max-width: 35.8rem;\n    min-height: 2.4rem;\n    height: auto;\n    padding: 0;\n    margin: 0 auto 0.5rem;\n    display: flex;\n    align-items: center;\n    box-sizing: border-box;\n    overflow: visible;\n  }\n  .breadcrumb-row[_ngcontent-%COMP%]   app-breadcrumbs[_ngcontent-%COMP%] {\n    width: 100%;\n    height: auto;\n    display: block;\n  }\n  [_nghost-%COMP%]     app-breadcrumbs .bc {\n    width: 100%;\n    height: auto !important;\n    display: flex;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: 0.8rem 0.4rem;\n    overflow: visible !important;\n    -webkit-overflow-scrolling: auto !important;\n  }\n  [_nghost-%COMP%]     app-breadcrumbs .bc__list {\n    display: flex;\n    flex-wrap: wrap;\n    white-space: normal;\n    gap: 0.8rem 0.4rem;\n    width: 100%;\n  }\n  [_nghost-%COMP%]     app-breadcrumbs .bc__item {\n    display: inline-flex;\n    align-items: center;\n    min-width: 0;\n  }\n  [_nghost-%COMP%]     app-breadcrumbs .bc__link, \n   [_nghost-%COMP%]     app-breadcrumbs .bc__text {\n    white-space: normal !important;\n    overflow: visible !important;\n    text-overflow: clip !important;\n    max-width: 100%;\n    word-break: break-word;\n  }\n  [_nghost-%COMP%]     app-breadcrumbs .bc__sep {\n    flex: 0 0 auto;\n  }\n  .main-content[_ngcontent-%COMP%] {\n    flex-direction: column;\n    gap: 2.4rem;\n  }\n  .left-column[_ngcontent-%COMP%] {\n    width: 39rem;\n    min-height: 72.1163rem;\n    box-sizing: border-box;\n    display: flex;\n    flex-direction: column;\n    gap: 2.4rem;\n    padding: var(--page-margin, 1.6rem);\n    margin: 0 auto;\n  }\n  .left-column[_ngcontent-%COMP%]    > *[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .main-content[_ngcontent-%COMP%] {\n    flex-direction: column;\n    gap: 2.4rem;\n  }\n  .right-column[_ngcontent-%COMP%] {\n    width: 100%;\n    max-width: 39rem;\n    margin: 0 auto;\n    padding: var(--page-margin, 1.6rem);\n    display: flex;\n    flex-direction: column;\n    gap: 2.4rem;\n    box-sizing: border-box;\n  }\n  .right-column[_ngcontent-%COMP%]   .meta[_ngcontent-%COMP%], \n   .right-column[_ngcontent-%COMP%]   .informacao[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .right-column[_ngcontent-%COMP%]   .informacao[_ngcontent-%COMP%]   .recursos[_ngcontent-%COMP%] {\n    display: flex;\n    flex-direction: column;\n    gap: 1.6rem;\n    width: 100%;\n  }\n  [_nghost-%COMP%]     app-card-recurso {\n    display: block !important;\n    width: 100% !important;\n    max-width: 100% !important;\n    margin: 0 auto !important;\n  }\n  [_nghost-%COMP%]     app-card-recurso .card, \n   [_nghost-%COMP%]     app-card-recurso .wrapper, \n   [_nghost-%COMP%]     app-card-recurso .grid {\n    width: 100% !important;\n    max-width: 100% !important;\n    display: block !important;\n    flex-direction: column !important;\n    box-sizing: border-box;\n  }\n  [_nghost-%COMP%]     app-card-recurso .card-actions {\n    display: flex;\n    flex-wrap: wrap;\n    justify-content: flex-start;\n    gap: 0.8rem;\n  }\n  [_nghost-%COMP%]     app-card-recurso .card-actions a {\n    flex: 1 1 45%;\n    text-align: center;\n  }\n  .informacao[_ngcontent-%COMP%]   .titulo[_ngcontent-%COMP%] {\n    font-size: clamp(2rem, 5vw, 2.4rem);\n    line-height: 1.3;\n  }\n  .informacao[_ngcontent-%COMP%]   .descricao[_ngcontent-%COMP%] {\n    font-size: 1.4rem;\n    line-height: 1.5;\n  }\n  .card-custom[_ngcontent-%COMP%] {\n    background: #fff;\n    border-radius: 1rem;\n    width: 39.5rem;\n    height: auto;\n    display: flex;\n    flex-direction: column;\n  }\n  .card-custom[_ngcontent-%COMP%]   .image[_ngcontent-%COMP%] {\n    width: 100%;\n    height: 27rem;\n    position: relative;\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    background-color: #fafafa;\n    border-top-left-radius: 1rem;\n    border-top-right-radius: 1rem;\n    overflow: hidden;\n  }\n  .card-custom[_ngcontent-%COMP%]   .image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n    cursor: pointer;\n    width: 100%;\n    height: 100%;\n    object-fit: cover;\n  }\n  .card-custom[_ngcontent-%COMP%]   .image[_ngcontent-%COMP%]   .image-padrao[_ngcontent-%COMP%] {\n    width: 40%;\n    height: 40%;\n    object-fit: contain;\n  }\n  .card-custom[_ngcontent-%COMP%]   .image[_ngcontent-%COMP%]   .tags[_ngcontent-%COMP%] {\n    position: absolute;\n    top: 8px;\n    right: 8px;\n    display: flex;\n    flex-wrap: wrap;\n    gap: 4px;\n    justify-content: flex-end;\n  }\n  .card-custom[_ngcontent-%COMP%]   .image[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%] {\n    background-color: #e6f4ee;\n    color: #36434d;\n    padding: 4px 8px;\n    white-space: nowrap;\n    font-size: 1.2rem;\n    font-weight: 700;\n    border-radius: 10rem;\n  }\n    .p-tooltip .p-tooltip-text {\n    font-size: 0.875rem !important;\n  }\n    .p-tooltip-top .p-tooltip-text, \n     .p-tooltip-bottom .p-tooltip-text, \n     .p-tooltip-left .p-tooltip-text, \n     .p-tooltip-right .p-tooltip-text {\n    font-size: 0.875rem !important;\n  }\n}\n@media (max-width: 767px) and (max-width: 767px) {\n  .card-custom[_ngcontent-%COMP%] {\n    width: 100%;\n    max-width: 100%;\n  }\n  .card-custom[_ngcontent-%COMP%]   .image[_ngcontent-%COMP%] {\n    height: auto;\n    aspect-ratio: 16/9;\n  }\n  .image[_ngcontent-%COMP%]   .tags[_ngcontent-%COMP%] {\n    top: 0.6rem;\n    right: 0.6rem;\n    gap: 0.3rem;\n  }\n  .image[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%] {\n    padding: 2px 6px;\n    font-size: 1rem;\n    font-weight: 600;\n  }\n  .font-size-1062[_ngcontent-%COMP%] {\n    font-size: 1.25rem !important;\n  }\n  .font-size-1562[_ngcontent-%COMP%] {\n    font-size: 2.188rem !important;\n  }\n  .user[_ngcontent-%COMP%] {\n    font-size: 1.125rem !important;\n  }\n    .p-tooltip .p-tooltip-text {\n    font-size: 0.875rem !important;\n  }\n}\n.accordion-condicoes[_ngcontent-%COMP%] {\n  margin-top: 1.6rem;\n  padding-top: 1.6rem;\n  border-top: 1px solid #e5e7eb;\n  font-size: 1.4rem;\n  color: #374151;\n  line-height: 1.7;\n  width: 100%;\n  max-width: 100%;\n  min-width: 0;\n  overflow: hidden;\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n  word-break: break-word;\n}\n\n  .painel-bi-permissao-dialog .p-dialog {\n  border-radius: 1.6rem;\n  overflow: hidden;\n  width: 40rem !important;\n  box-shadow: 0 2.4rem 6.4rem rgba(0, 0, 0, 0.16);\n  animation: _ngcontent-%COMP%_pbiSlideIn 0.26s cubic-bezier(0.16, 1, 0.3, 1);\n}\n  .painel-bi-permissao-dialog .p-dialog-header {\n  padding: 2.4rem 2.4rem 1.6rem;\n  border-bottom: 0.1rem solid #f0f0f0;\n  background: #fff;\n}\n  .painel-bi-permissao-dialog .p-dialog-content {\n  padding: 2rem 2.4rem 2.4rem;\n  background: #fff;\n}\n  .painel-bi-permissao-dialog .p-dialog-footer {\n  padding: 0;\n  background: #fff;\n  border-top: 0.1rem solid #f0f0f0;\n}\n\n.pbi-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1.6rem;\n  width: 100%;\n}\n\n.pbi-icon-wrap[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  width: 5.2rem;\n  height: 5.2rem;\n  border-radius: 50%;\n  background: rgba(220, 38, 38, 0.09);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.pbi-icon-wrap[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  color: #dc2626;\n}\n\n.pbi-header-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.3rem;\n}\n\n.pbi-title[_ngcontent-%COMP%] {\n  font-family: \"Public Sans\", sans-serif;\n  font-weight: 700;\n  font-size: 1.9rem;\n  line-height: 2.4rem;\n  color: #18181b;\n}\n\n.pbi-subtitle[_ngcontent-%COMP%] {\n  font-family: \"Public Sans\", sans-serif;\n  font-weight: 400;\n  font-size: 1.35rem;\n  line-height: 1.8rem;\n  color: #71717a;\n}\n\n.pbi-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.6rem;\n}\n\n.pbi-message[_ngcontent-%COMP%] {\n  font-family: \"Public Sans\", sans-serif;\n  font-weight: 400;\n  font-size: 1.55rem;\n  line-height: 2.4rem;\n  color: #3f3f46;\n  margin: 0;\n}\n\n.pbi-detalhe-tecnico[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n  background: #fff8f8;\n  border: 0.1rem solid #fecaca;\n  border-radius: 0.8rem;\n  padding: 1.2rem 1.4rem;\n}\n\n.pbi-detalhe-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  margin-top: 0.15rem;\n  font-size: 1.4rem;\n  color: #dc2626;\n}\n\n.pbi-detalhe-texto[_ngcontent-%COMP%] {\n  font-family: \"Public Sans\", sans-serif;\n  font-size: 1.3rem;\n  line-height: 1.9rem;\n  color: #7f1d1d;\n  word-break: break-word;\n  margin: 0;\n}\n\n.pbi-footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1.2rem;\n  padding: 1.4rem 2.4rem 1.8rem;\n}\n\n.pbi-footer-hint[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.2rem;\n  flex: 1;\n  min-width: 0;\n}\n\n.pbi-footer-hint-title[_ngcontent-%COMP%] {\n  font-family: \"Public Sans\", sans-serif;\n  font-weight: 600;\n  font-size: 1.35rem;\n  line-height: 1.8rem;\n  color: #18181b;\n}\n\n.pbi-footer-hint-sub[_ngcontent-%COMP%] {\n  font-family: \"Public Sans\", sans-serif;\n  font-weight: 400;\n  font-size: 1.25rem;\n  line-height: 1.7rem;\n  color: #71717a;\n}\n\n.pbi-footer-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.8rem;\n  flex-shrink: 0;\n}\n\n  .painel-bi-permissao-dialog .pbi-btn-fechar.p-button {\n  background: transparent !important;\n  border: 0.1rem solid #d4d4d8 !important;\n  border-radius: 0.6rem;\n  padding: 0.8rem 1.8rem;\n  min-height: 3.8rem;\n  transition: background 0.18s ease, border-color 0.18s ease;\n}\n  .painel-bi-permissao-dialog .pbi-btn-fechar.p-button .p-button-label {\n  font-family: \"Public Sans\", sans-serif;\n  font-weight: 500;\n  font-size: 1.45rem;\n  color: #3f3f46 !important;\n}\n  .painel-bi-permissao-dialog .pbi-btn-fechar.p-button:enabled:hover {\n  background: #f4f4f5 !important;\n  border-color: #a1a1aa !important;\n  box-shadow: none !important;\n}\n  .painel-bi-permissao-dialog .pbi-btn-solicitar.p-button {\n  background: #dc2626 !important;\n  border: 0.1rem solid #dc2626 !important;\n  border-radius: 0.6rem;\n  padding: 0.8rem 1.8rem;\n  min-height: 3.8rem;\n  gap: 0.6rem;\n  transition: filter 0.18s ease;\n}\n  .painel-bi-permissao-dialog .pbi-btn-solicitar.p-button .p-button-label {\n  font-family: \"Public Sans\", sans-serif;\n  font-weight: 600;\n  font-size: 1.45rem;\n  color: #fff !important;\n}\n  .painel-bi-permissao-dialog .pbi-btn-solicitar.p-button .p-button-icon {\n  font-size: 1.4rem;\n  color: #fff;\n}\n  .painel-bi-permissao-dialog .pbi-btn-solicitar.p-button:enabled:hover {\n  filter: brightness(0.9);\n  box-shadow: none !important;\n}\n\n@keyframes _ngcontent-%COMP%_pbiSlideIn {\n  from {\n    opacity: 0;\n    transform: translateY(-1.4rem) scale(0.97);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n@media (max-width: 560px) {\n    .painel-bi-permissao-dialog .p-dialog {\n    width: calc(100vw - 3.2rem) !important;\n    border-radius: 1rem;\n    margin: 1.6rem;\n  }\n  .pbi-footer[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n  .pbi-footer-actions[_ngcontent-%COMP%] {\n    align-self: flex-end;\n  }\n}\n  .solicitacao-dialog .p-dialog {\n  width: 90vw;\n  max-width: 600px;\n  border-radius: 1rem;\n}\n  .solicitacao-dialog .p-dialog-header {\n  background: linear-gradient(to right, #03814f, #013c25);\n  color: #ffffff;\n  border-radius: 1rem 1rem 0 0;\n  padding: 1.5rem 2rem;\n}\n  .solicitacao-dialog .p-dialog-header .p-dialog-title {\n  font-size: 1.8rem;\n  font-weight: 700;\n}\n  .solicitacao-dialog .p-dialog-header .p-dialog-header-close {\n  color: #ffffff;\n}\n  .solicitacao-dialog .p-dialog-header .p-dialog-header-close:hover {\n  background-color: rgba(255, 255, 255, 0.1);\n}\n  .solicitacao-dialog .p-dialog-content {\n  padding: 0;\n  border-radius: 0 0 1rem 1rem;\n}\n\n.dialog-content[_ngcontent-%COMP%] {\n  padding: 2rem;\n}\n\n.messages-container[_ngcontent-%COMP%] {\n  margin-bottom: 1.5rem;\n}\n.messages-container[_ngcontent-%COMP%]   .error-message[_ngcontent-%COMP%] {\n  padding: 1rem;\n  border-radius: 0.5rem;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  font-weight: 500;\n  background-color: #f8d7da;\n  color: #721c24;\n  border: 1px solid #f5c6cb;\n}\n.messages-container[_ngcontent-%COMP%]   .error-message[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n}\n\n.solicitacao-form[_ngcontent-%COMP%]   .field[_ngcontent-%COMP%] {\n  margin-bottom: 1.5rem;\n}\n.solicitacao-form[_ngcontent-%COMP%]   .field[_ngcontent-%COMP%]   .field-label[_ngcontent-%COMP%] {\n  display: block;\n  font-weight: 600;\n  margin-bottom: 0.5rem;\n  color: #333;\n  font-size: 1.4rem;\n}\n.solicitacao-form[_ngcontent-%COMP%]   .field[_ngcontent-%COMP%]   .error-text[_ngcontent-%COMP%] {\n  display: block;\n  color: #e74c3c;\n  font-size: 1.2rem;\n  margin-top: 0.5rem;\n}\n.solicitacao-form[_ngcontent-%COMP%]   .field[_ngcontent-%COMP%]   .message-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-top: 0.5rem;\n}\n.solicitacao-form[_ngcontent-%COMP%]   .field[_ngcontent-%COMP%]   .message-footer[_ngcontent-%COMP%]   .character-counter[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  color: #666;\n}\n\n  .solicitacao-dialog .p-inputtext, \n  .solicitacao-dialog .p-inputtextarea {\n  border: 1px solid #ddd;\n  border-radius: 0.5rem;\n  padding: 0.75rem;\n  font-size: 1.4rem;\n  transition: border-color 0.3s ease;\n}\n  .solicitacao-dialog .p-inputtext:focus, \n  .solicitacao-dialog .p-inputtextarea:focus {\n  border-color: #03814f;\n  box-shadow: 0 0 0 2px rgba(3, 129, 79, 0.2);\n}\n  .solicitacao-dialog .p-inputtext.ng-invalid.ng-touched, \n  .solicitacao-dialog .p-inputtextarea.ng-invalid.ng-touched {\n  border-color: #e74c3c;\n  box-shadow: 0 0 0 2px rgba(231, 76, 60, 0.2);\n}\n  .solicitacao-dialog .p-inputtextarea {\n  resize: vertical;\n  min-height: 120px;\n}\n\n.dialog-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 1rem;\n  margin-top: 2rem;\n  padding-top: 1.5rem;\n  border-top: 1px solid #eee;\n}\n\n  .solicitacao-dialog .dialog-footer .p-button {\n  border-radius: 0.5rem;\n  padding: 0.75rem 1.5rem;\n  font-weight: 600;\n  font-size: 1.5rem;\n}\n  .solicitacao-dialog .dialog-footer .p-button .p-button-icon, \n  .solicitacao-dialog .dialog-footer .p-button .p-button-label {\n  font-size: 1.5rem;\n}\n  .solicitacao-dialog .dialog-footer .p-button.p-button-text {\n  background-color: #b00020 !important;\n  border-color: #b00020 !important;\n  color: #ffffff !important;\n}\n  .solicitacao-dialog .dialog-footer .p-button.p-button-text:hover {\n  background-color: #03814f !important;\n  border-color: #03814f !important;\n  color: #ffffff !important;\n}\n  .solicitacao-dialog .dialog-footer .p-button:not(.p-button-text) {\n  background-color: #03814f;\n  border-color: #03814f;\n}\n  .solicitacao-dialog .dialog-footer .p-button:not(.p-button-text):hover:not(:disabled) {\n  background-color: #03814f;\n  border-color: #03814f;\n}\n  .solicitacao-dialog .dialog-footer .p-button:not(.p-button-text):disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n\n  .success-dialog .p-dialog {\n  border-radius: 1rem;\n  overflow: hidden;\n  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);\n}\n  .success-dialog .p-dialog-header {\n  background: linear-gradient(to right, #03814f, #013c25);\n  color: #ffffff;\n  padding: 1.5rem 2rem;\n  border-bottom: none;\n}\n  .success-dialog .p-dialog-header .p-dialog-title {\n  font-size: 1.8rem;\n  font-weight: 700;\n}\n  .success-dialog .p-dialog-content {\n  padding: 0;\n}\n  .success-dialog .p-button {\n  background-color: #03814f !important;\n  border-color: #03814f !important;\n  color: #ffffff !important;\n  font-weight: 600 !important;\n  font-size: 1.5rem !important;\n  border-radius: 0.5rem !important;\n  padding: 0.8rem 2rem !important;\n}\n  .success-dialog .p-button:hover:not(:disabled) {\n  background-color: #026d43 !important;\n  border-color: #026d43 !important;\n}\n\n.success-content[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 3rem 2rem 2rem;\n}\n.success-content[_ngcontent-%COMP%]   .success-icon[_ngcontent-%COMP%] {\n  margin-bottom: 2rem;\n}\n.success-content[_ngcontent-%COMP%]   .success-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  display: block;\n  margin: 0 auto;\n  color: #03814f;\n}\n.success-content[_ngcontent-%COMP%]   .success-message[_ngcontent-%COMP%] {\n  margin-bottom: 3rem;\n}\n.success-content[_ngcontent-%COMP%]   .success-message[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  color: #03814f;\n  font-size: 2rem;\n  margin: 0 0 1rem;\n  font-weight: 700;\n}\n.success-content[_ngcontent-%COMP%]   .success-message[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #333;\n  font-size: 1.4rem;\n  line-height: 1.6;\n  margin: 0 auto;\n  max-width: 300px;\n}\n.success-content[_ngcontent-%COMP%]   .success-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n}"]
    });
  }
}

/***/ },

/***/ 20233
/*!********************************************************************!*\
  !*** ./src/app/pages/portal/components/filter/filter.component.ts ***!
  \********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FilterComponent: () => (/* binding */ FilterComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 7673);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 99437);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 83087);
/* harmony import */ var src_app_modules_core_services_valitation_form_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/modules/core/services/valitation-form.service */ 43406);
/* harmony import */ var src_app_modules_core_services_area_tematica_area_tematica_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/modules/core/services/area-tematica/area-tematica.service */ 46289);
/* harmony import */ var src_app_modules_core_services_orgao_orgao_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/modules/core/services/orgao/orgao.service */ 46277);
/* harmony import */ var src_app_modules_core_services_tipo_acesso_tipo_acesso_service__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! src/app/modules/core/services/tipo-acesso/tipo-acesso.service */ 1557);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! primeng/button */ 81141);
/* harmony import */ var primeng_multiselect__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! primeng/multiselect */ 56296);











class FilterComponent {
  constructor(formBuilder, router, validationFormService, areaTematicaService, orgaoService, tipoAcessoService) {
    this.formBuilder = formBuilder;
    this.router = router;
    this.validationFormService = validationFormService;
    this.areaTematicaService = areaTematicaService;
    this.orgaoService = orgaoService;
    this.tipoAcessoService = tipoAcessoService;
    this.cancelar = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
    this.aplicar = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
    this.listArea = [];
    this.listOrgaos = [];
    this.listTipoAcesso = [];
    this.isLoadingAreas = false;
    this.isLoadingOrgaos = false;
    this.areasError = null;
    this.orgaosError = null;
    this.formattedDateRange = '';
    this.startDate = null;
    this.endDate = null;
  }
  ngOnInit() {
    this.fetchAreasTematicas();
    this.fetchOrgaos();
    this.fetchTipoAcesso();
    this.form = this.formBuilder.group({
      periodo: [null],
      tipoAcesso: [null],
      areas: [],
      orgaos: []
    });
  }
  fetchTipoAcesso() {
    this.tipoAcessoService.listar().subscribe(data => {
      this.listTipoAcesso = data ?? [];
    });
  }
  fetchAreasTematicas() {
    this.isLoadingAreas = true;
    this.areasError = null;
    this.areaTematicaService.listar().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.catchError)(error => {
      this.isLoadingAreas = false;
      if (error.status === 404) {
        console.warn('[fetchAreasTematicas] Nenhuma área temática encontrada (404)');
        this.areasError = 'Nenhuma área temática encontrada';
        this.listArea = [];
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.of)([]);
      } else {
        console.error('[fetchAreasTematicas] Erro ao carregar áreas temáticas:', {
          status: error.status,
          message: error.message,
          url: error.url
        });
        this.areasError = 'Erro ao carregar áreas temáticas. Tente novamente.';
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.of)([]);
      }
    })).subscribe(data => {
      this.isLoadingAreas = false;
      this.listArea = data || [];
      this.areasError = null;
      if (data && data.length === 0) {
        this.areasError = 'Nenhuma área temática disponível';
      }
    });
  }
  fetchOrgaos() {
    this.isLoadingOrgaos = true;
    this.orgaosError = null;
    this.orgaoService.listarParaFiltroSimples().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.catchError)(error => {
      this.isLoadingOrgaos = false;
      if (error.status === 404) {
        console.warn('[fetchOrgaos] Nenhum órgão encontrado (404)');
        this.orgaosError = 'Nenhum órgão encontrado';
        this.listOrgaos = [];
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.of)([]);
      } else {
        console.error('[fetchOrgaos] Erro ao carregar órgãos:', {
          status: error.status,
          message: error.message,
          url: error.url
        });
        this.orgaosError = 'Erro ao carregar órgãos. Tente novamente.';
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.of)([]);
      }
    })).subscribe(data => {
      this.isLoadingOrgaos = false;
      if (data && data.length > 0) {
        this.listOrgaos = data.map(orgao => ({
          ...orgao,
          displayName: `${orgao.sigla} - ${orgao.name}`
        }));
        this.orgaosError = null;
        console.log('[fetchOrgaos] Órgãos carregados com sucesso:', this.listOrgaos.length);
      } else {
        this.listOrgaos = [];
        this.orgaosError = 'Nenhum órgão disponível';
      }
    });
  }
  onDateSelect(event) {
    if (!this.startDate) {
      this.startDate = event;
    } else if (this.startDate && !this.endDate) {
      this.endDate = event;
      console.log('Complete');
      this.formatDateRange();
    }
  }
  formatDateRange() {
    if (this.startDate && this.endDate) {
      this.formattedDateRange = `${this.formatCustomDate(this.startDate)} até ${this.formatCustomDate(this.endDate)}`;
    }
  }
  formatCustomDate(date) {
    const day = ('0' + date.getDate()).slice(-2);
    const month = this.getMonthName(date.getMonth());
    return `${day} ${month}`;
  }
  getMonthName(monthIndex) {
    const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
    return months[monthIndex];
  }
  retryFetchAreas() {
    this.fetchAreasTematicas();
  }
  retryFetchOrgaos() {
    this.fetchOrgaos();
  }
  limparFiltros() {
    this.form.reset();
    this.form.clearValidators();
  }
  onCancelar() {
    this.limparFiltros();
    this.cancelar.emit();
  }
  onAplicar() {
    if (this.listArea.length === 0 && this.listOrgaos.length === 0) {
      console.warn('[onAplicar] Nenhum dado disponível para aplicar filtros');
      return;
    }
    this.aplicar.emit(this.form.value);
  }
  static {
    this.ɵfac = function FilterComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || FilterComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_4__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_modules_core_services_valitation_form_service__WEBPACK_IMPORTED_MODULE_5__.ValidationFormService), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_modules_core_services_area_tematica_area_tematica_service__WEBPACK_IMPORTED_MODULE_6__.AreaTematicaService), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_modules_core_services_orgao_orgao_service__WEBPACK_IMPORTED_MODULE_7__.OrgaoService), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_modules_core_services_tipo_acesso_tipo_acesso_service__WEBPACK_IMPORTED_MODULE_8__.TipoAcessoService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: FilterComponent,
      selectors: [["app-filter"]],
      outputs: {
        cancelar: "cancelar",
        aplicar: "aplicar"
      },
      standalone: false,
      decls: 28,
      vars: 10,
      consts: [[3, "formGroup"], [1, "container-filter"], [1, "filter"], [1, "row"], [1, "col-half"], [1, "form-group"], ["id", "rotulo-tipo-acesso", 1, "form-label"], ["ariaLabelledBy", "rotulo-tipo-acesso", "formControlName", "tipoAcesso", "placeholder", "Selecione", "optionLabel", "descricao", "display", "chip", "appendTo", "body", 3, "options", "showClear", "maxSelectedLabels"], ["id", "rotulo-area-tematica", 1, "form-label"], ["ariaLabelledBy", "rotulo-area-tematica", "formControlName", "areas", "placeholder", "Selecione", "optionLabel", "name", "display", "chip", "appendTo", "body", 3, "options", "showClear", "maxSelectedLabels"], [1, "orgaos"], ["id", "rotulo-orgaos", 1, "form-label"], ["ariaLabelledBy", "rotulo-orgaos", "formControlName", "orgaos", "placeholder", "Selecione", "optionLabel", "displayName", "display", "chip", "appendTo", "body", 3, "options", "showClear", "maxSelectedLabels"], [1, "options"], [1, "clean"], [1, "link-label", 3, "click"], [1, "row", "group"], ["label", "Cancelar", 1, "outline-custom-button", 3, "click"], ["label", "Aplicar Filtros", 1, "custom-button", 3, "click"]],
      template: function FilterComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "form", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](7, "Tipo de Acesso");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](8, "p-multiSelect", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "div", 4)(10, "div", 5)(11, "label", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](12, "\u00C1rea Tem\u00E1tica");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](13, "p-multiSelect", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](14, "div", 3)(15, "div", 10)(16, "div", 5)(17, "label", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](18, "\u00D3rg\u00E3os");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](19, "p-multiSelect", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](20, "div", 13)(21, "div", 3)(22, "div", 14)(23, "span", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function FilterComponent_Template_span_click_23_listener() {
            return ctx.limparFiltros();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](24, "Limpar Filtros");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](25, "div", 16)(26, "p-button", 17);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function FilterComponent_Template_p_button_click_26_listener() {
            return ctx.onCancelar();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](27, "p-button", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function FilterComponent_Template_p_button_click_27_listener() {
            return ctx.onAplicar();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("formGroup", ctx.form);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("options", ctx.listTipoAcesso)("showClear", true)("maxSelectedLabels", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("options", ctx.listArea)("showClear", true)("maxSelectedLabels", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("options", ctx.listOrgaos)("showClear", true)("maxSelectedLabels", 10);
        }
      },
      dependencies: [primeng_button__WEBPACK_IMPORTED_MODULE_9__.Button, _angular_forms__WEBPACK_IMPORTED_MODULE_3__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControlName, primeng_multiselect__WEBPACK_IMPORTED_MODULE_10__.MultiSelect],
      styles: [".container-filter[_ngcontent-%COMP%] {\n  width: 82rem;\n  max-width: 100%;\n  height: auto;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  border: 0.1rem solid #ccc;\n  background-color: #fff;\n  padding: 2.4rem 2.8rem;\n  gap: 1rem;\n}\n.container-filter[_ngcontent-%COMP%]   .filter[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  justify-content: space-evenly;\n  width: 78rem;\n  max-width: 100%;\n  height: auto;\n}\n.container-filter[_ngcontent-%COMP%]   .options[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  justify-content: flex-start;\n  width: 78rem;\n  max-width: 100%;\n  height: auto;\n  margin-top: 1.6rem;\n}\n.container-filter[_ngcontent-%COMP%]   .group[_ngcontent-%COMP%] {\n  width: 27rem;\n}\n.container-filter[_ngcontent-%COMP%]   .clean[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 700;\n  color: #038e57;\n}\n.container-filter[_ngcontent-%COMP%]   .clean[_ngcontent-%COMP%]   .link-label[_ngcontent-%COMP%] {\n  text-decoration: underline;\n  cursor: pointer;\n}\n\n.row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  justify-content: space-between;\n  align-items: center;\n}\n.row.center[_ngcontent-%COMP%] {\n  justify-content: center;\n}\n\n.area[_ngcontent-%COMP%] {\n  width: 79.2rem;\n}\n\n.col-half[_ngcontent-%COMP%] {\n  width: calc(50% - 1rem);\n}\n\n.periodo[_ngcontent-%COMP%] {\n  width: 38rem;\n}\n\n.form-group[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n}\n\n.form-label[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 500;\n  line-height: 140%;\n  color: #26272b;\n  margin-bottom: 0.2rem;\n  margin-top: 0.5rem;\n}\n\n.orgaos[_ngcontent-%COMP%] {\n  width: 79.2rem;\n  margin-top: 1rem;\n}\n\n  .p-calendar {\n  width: 100%;\n  height: 4.8rem;\n}\n\n  .p-calendar .p-inputtext {\n  width: 100%;\n  background-color: #fff;\n  font-size: 1.2rem;\n  background-image: #fff;\n  border: 1px solid #d1d1d6;\n}\n  .p-calendar .p-inputtext:not(.p-disabled):hover {\n  background-color: #fff;\n  border-color: #d1d1d6;\n}\n\n  .p-input-filled .p-multiselect {\n  width: 100%;\n  height: 4.8rem;\n  background-color: #fff;\n  font-size: 1.2rem;\n  background-image: #fff;\n  border: 1px solid #d1d1d6;\n}\n  .p-input-filled .p-multiselect:not(.p-disabled):hover {\n  background-color: #fff;\n  border-color: #d1d1d6;\n}\n\n  .p-multiselect .p-multiselect-label.p-placeholder {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n\n  .p-multiselect-panel .p-multiselect-items .p-multiselect-item {\n  font-size: 1.4rem;\n  font-weight: 400;\n}\n\n  .p-multiselect.p-multiselect-chip .p-multiselect-token {\n  font-size: 1.4rem;\n  font-weight: 400;\n  color: #237152;\n  background-color: #d8f3e8;\n  border-radius: 2.8rem;\n}\n\n  .p-multiselect-label-container {\n  display: flex;\n  align-items: center;\n}\n\n  .p-multiselect-panel .p-multiselect-items .p-multiselect-item.p-highlight {\n  color: #237152 !important;\n}\n\n  .p-input-filled .p-checkbox .p-checkbox-box.p-highlight {\n  background: #237152 !important;\n  border-color: #237152 !important;\n}\n\n  .p-multiselect.p-multiselect-chip .p-multiselect-token {\n  font-size: 1.4rem;\n  font-weight: 700;\n}\n\n  .p-multiselect.p-multiselect-chip .p-multiselect-token .p-multiselect-token-icon {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  color: #237152 !important;\n}\n\n  .p-inputtext:enabled:focus {\n  box-shadow: inset 0 0 0 1px #237152, inset 0 0 0 1px #237152, inset 0 0 0 1px #237152, inset 0 0 0 1px #237152;\n}\n\n  p-button.custom-button .p-button {\n  background: #f7b719 !important;\n  width: 14.5rem;\n  height: 4.8rem;\n  border-radius: 0.4rem;\n  padding: 0.8rem;\n  font-weight: 500 !important;\n  font-size: 1.6rem !important;\n  color: #232323 !important;\n  text-align: center !important;\n  line-height: 100% !important;\n}\n\n  p-button.outline-custom-button .p-button {\n  background: transparent !important;\n  border: 2px solid #70707b !important;\n  color: #26272b !important;\n  width: 10.9rem;\n  height: 4.8rem;\n  border-radius: 0.4rem;\n  padding: 0.8rem;\n  font-weight: 500;\n  font-size: 1.6rem;\n  text-align: center;\n  line-height: 100%;\n}\n\n  .p-multiselect-panel .p-multiselect-items .p-multiselect-item {\n  white-space: normal !important;\n  word-break: break-word;\n}\n\n@media (max-width: 768px) {\n  .container-filter[_ngcontent-%COMP%] {\n    width: 100%;\n    padding: 1.8rem;\n  }\n  .filter[_ngcontent-%COMP%] {\n    width: 100%;\n    gap: 1.6rem;\n  }\n  .row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n    gap: 1.2rem;\n  }\n  .area[_ngcontent-%COMP%], \n   .orgaos[_ngcontent-%COMP%], \n   .periodo[_ngcontent-%COMP%], \n   .col-half[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .options[_ngcontent-%COMP%] {\n    width: 100%;\n    margin-top: 1.6rem;\n  }\n    p-button.custom-button .p-button, \n     p-button.outline-custom-button .p-button {\n    width: 50%;\n  }\n  .container-filter[_ngcontent-%COMP%]   .options[_ngcontent-%COMP%]    > .row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n    gap: 0.8rem;\n  }\n  .container-filter[_ngcontent-%COMP%]   .clean[_ngcontent-%COMP%]   .link-label[_ngcontent-%COMP%] {\n    display: block;\n    width: 100%;\n    text-align: left;\n    padding: 0.4rem 0;\n  }\n  .container-filter[_ngcontent-%COMP%]   .group[_ngcontent-%COMP%] {\n    width: 100%;\n    display: flex;\n    flex-direction: column;\n    gap: 0.8rem;\n  }\n    .container-filter p-button.custom-button .p-button, \n     .container-filter p-button.outline-custom-button .p-button {\n    width: 100%;\n    max-width: 100%;\n    justify-content: center;\n  }\n    .p-multiselect-panel {\n    width: 100vw !important;\n    max-width: 100vw !important;\n    left: 0 !important;\n    right: 0 !important;\n    padding-inline: 0.8rem;\n    box-sizing: border-box;\n  }\n}"]
    });
  }
}

/***/ },

/***/ 92791
/*!****************************************************************!*\
  !*** ./src/app/pages/portal/components/home/home.component.ts ***!
  \****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   HomeComponent: () => (/* binding */ HomeComponent),
/* harmony export */   MENSAGEM_PAGINA_VAZIA: () => (/* binding */ MENSAGEM_PAGINA_VAZIA)
/* harmony export */ });
/* harmony import */ var src_app_local_mock_data__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/local/mock-data */ 42491);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 27468);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs */ 7673);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs */ 99437);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs */ 96354);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs */ 96697);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! rxjs */ 88141);
/* harmony import */ var _buscar_buscar_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../buscar/buscar.component */ 52765);
/* harmony import */ var _buscar_adicional_buscar_adicional_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../buscar-adicional/buscar-adicional.component */ 72463);
/* harmony import */ var src_app_modules_core_services_conjunto_dados_conjunto_dados_service__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! src/app/modules/core/services/conjunto-dados/conjunto-dados.service */ 34083);
/* harmony import */ var src_app_modules_core_services_orgao_orgao_service__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! src/app/modules/core/services/orgao/orgao.service */ 46277);
/* harmony import */ var src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! src/app/modules/core/services/usuario/usuario.service */ 885);
/* harmony import */ var src_app_modules_core_services_area_tematica_area_tematica_service__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! src/app/modules/core/services/area-tematica/area-tematica.service */ 46289);
/* harmony import */ var src_app_modules_core_services_produto_produto_service__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! src/app/modules/core/services/produto/produto.service */ 20601);
/* harmony import */ var src_app_modules_core_services_etiqueta_etiqueta_service__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! src/app/modules/core/services/etiqueta/etiqueta.service */ 5279);
/* harmony import */ var src_app_modules_core_services_tipo_tipo_service__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! src/app/modules/core/services/tipo/tipo.service */ 68747);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @angular/router */ 83087);
/* harmony import */ var _solicitacao_dados_solicitacao_dados_component__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../solicitacao-dados/solicitacao-dados.component */ 10059);
/* harmony import */ var _shared_components_estado_lista_estado_lista_component__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../shared/components/estado-lista/estado-lista.component */ 44523);
/* harmony import */ var _shared_components_grid_grid_component__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../shared/components/grid/grid.component */ 52239);
/* harmony import */ var _shared_components_card_departamento_card_departamento_component__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../shared/components/card-departamento/card-departamento.component */ 4437);
/* harmony import */ var _shared_components_card_produto_card_produto_component__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../shared/components/card-produto/card-produto.component */ 395);
/* harmony import */ var _shared_components_access_request_dialog_access_request_dialog_component__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../shared/components/access-request-dialog/access-request-dialog.component */ 28493);
/* harmony import */ var _shared_components_card_favoritos_card_favoritos_component__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../../../shared/components/card-favoritos/card-favoritos.component */ 10915);
/* harmony import */ var primeng_api__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! primeng/api */ 5779);
/* harmony import */ var primeng_progressspinner__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! primeng/progressspinner */ 7515);
/* harmony import */ var primeng_carousel__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! primeng/carousel */ 16743);
/* harmony import */ var _orgaos_orgaos_component__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../orgaos/orgaos.component */ 71959);
/* harmony import */ var _noticias_noticias_component__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../noticias/noticias.component */ 59925);
/* harmony import */ var _shared_pipes_abreviar_numero_pipe__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../../../../shared/pipes/abreviar-numero.pipe */ 32881);































function HomeComponent_div_20_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 28)(1, "app-card-favoritos", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](2, "titlecase");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("showDetail", function HomeComponent_div_20_ng_template_7_Template_app_card_favoritos_showDetail_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.showDetail($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("id", item_r3.id)("title", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](2, 5, item_r3.infoTitulo))("urlLogo", item_r3.infoUrl)("tags", item_r3.recursos)("recursos", item_r3.recursos);
  }
}
function HomeComponent_div_20_nav_8_ng_container_4_span_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, "\u2026");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function HomeComponent_div_20_nav_8_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](1, HomeComponent_div_20_nav_8_ng_container_4_span_1_Template, 2, 0, "span", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "button", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function HomeComponent_div_20_nav_8_ng_container_4_Template_button_click_2_listener() {
      const p_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r5).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.irParaPagina(p_r6));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const p_r6 = ctx.$implicit;
    const i_r7 = ctx.index;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", i_r7 > 0 && p_r6 - ctx_r1.paginasVisiveis[i_r7 - 1] > 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("is-active", p_r6 === ctx_r1.currentPage);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-current", p_r6 === ctx_r1.currentPage ? "page" : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", p_r6, " ");
  }
}
function HomeComponent_div_20_nav_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "nav", 30)(1, "div", 31)(2, "button", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function HomeComponent_div_20_nav_8_Template_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r4);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.anterior());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, " \u2039 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](4, HomeComponent_div_20_nav_8_ng_container_4_Template, 4, 5, "ng-container", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "button", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function HomeComponent_div_20_nav_8_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r4);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.proxima());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](6, " \u203A ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("disabled", ctx_r1.currentPage === 1 || ctx_r1.isLoading);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r1.paginasVisiveis);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("disabled", ctx_r1.currentPage === ctx_r1.totalPages || ctx_r1.isLoading);
  }
}
function HomeComponent_div_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 21)(1, "div", 22)(2, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "Favoritos");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](4, "div", 23)(5, "hr", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "p-carousel", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](7, HomeComponent_div_20_ng_template_7_Template, 3, 7, "ng-template", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](8, HomeComponent_div_20_nav_8_Template, 7, 3, "nav", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("value", ctx_r1.favoritos)("numVisible", ctx_r1.favoritosVisiveis)("numScroll", 1)("circular", false)("showIndicators", false)("showNavigators", ctx_r1.favoritos.length > ctx_r1.favoritosVisiveis)("responsiveOptions", ctx_r1.responsiveOptions);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r1.totalPages > 1000);
  }
}
function HomeComponent_div_22_div_8_span_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "button", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function HomeComponent_div_22_div_8_span_4_Template_button_click_2_listener() {
      const tag_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r8).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.removerTipoAcesso(tag_r9));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, " \u00D7 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const tag_r9 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", tag_r9.label, " ");
  }
}
function HomeComponent_div_22_div_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 42)(1, "span", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2, "Tipo de Acesso:");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "div", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](4, HomeComponent_div_22_div_8_span_4_Template, 4, 1, "span", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r1.tipoAcessosSelecionados);
  }
}
function HomeComponent_div_22_div_9_span_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "button", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function HomeComponent_div_22_div_9_span_4_Template_button_click_2_listener() {
      const tag_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r10).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.removerOrgao(tag_r11));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, " \u00D7 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const tag_r11 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", tag_r11.label, " ");
  }
}
function HomeComponent_div_22_div_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 42)(1, "span", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2, "\u00D3rg\u00E3os:");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "div", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](4, HomeComponent_div_22_div_9_span_4_Template, 4, 1, "span", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r1.orgaosSelecionados);
  }
}
function HomeComponent_div_22_div_10_span_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "button", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function HomeComponent_div_22_div_10_span_4_Template_button_click_2_listener() {
      const tag_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r12).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.removerArea(tag_r13));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, " \u00D7 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const tag_r13 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", tag_r13.label, " ");
  }
}
function HomeComponent_div_22_div_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 42)(1, "span", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2, "\u00C1reas Tem\u00E1ticas:");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "div", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](4, HomeComponent_div_22_div_10_span_4_Template, 4, 1, "span", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r1.areasSelecionados);
  }
}
function HomeComponent_div_22_div_11_span_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "button", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function HomeComponent_div_22_div_11_span_4_Template_button_click_2_listener() {
      const tag_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r14).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.removerProduto(tag_r15));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, " \u00D7 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const tag_r15 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", tag_r15.label, " ");
  }
}
function HomeComponent_div_22_div_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 42)(1, "span", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2, "Produtos:");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "div", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](4, HomeComponent_div_22_div_11_span_4_Template, 4, 1, "span", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r1.produtosSelecionados);
  }
}
function HomeComponent_div_22_div_13_span_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "button", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function HomeComponent_div_22_div_13_span_4_Template_button_click_2_listener() {
      const tag_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r16).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.removerEtiqueta(tag_r17));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, " \u00D7 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const tag_r17 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", tag_r17.label, " ");
  }
}
function HomeComponent_div_22_div_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 42)(1, "span", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2, "Tags");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "div", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](4, HomeComponent_div_22_div_13_span_4_Template, 4, 1, "span", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r1.etiquetasSelecionados);
  }
}
function HomeComponent_div_22_div_14_span_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "button", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function HomeComponent_div_22_div_14_span_4_Template_button_click_2_listener() {
      const tag_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r18).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.removerTipo(tag_r19));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, " \u00D7 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const tag_r19 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", tag_r19.label, " ");
  }
}
function HomeComponent_div_22_div_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 42)(1, "span", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2, "Tipos");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "div", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](4, HomeComponent_div_22_div_14_span_4_Template, 4, 1, "span", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r1.tiposSelecionados);
  }
}
function HomeComponent_div_22_div_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 42)(1, "span", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2, "Pesquisa:");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "div", 44)(4, "span", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "button", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function HomeComponent_div_22_div_15_Template_button_click_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r20);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.removerFiltroTexto());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7, " \u00D7 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", ctx_r1.filtrosTextoPesquisa, " ");
  }
}
function HomeComponent_div_22_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 38)(1, "div", 22)(2, "span")(3, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "div", 39)(7, "div", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](8, HomeComponent_div_22_div_8_Template, 5, 1, "div", 41)(9, HomeComponent_div_22_div_9_Template, 5, 1, "div", 41)(10, HomeComponent_div_22_div_10_Template, 5, 1, "div", 41)(11, HomeComponent_div_22_div_11_Template, 5, 1, "div", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](12, "div", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](13, HomeComponent_div_22_div_13_Template, 5, 1, "div", 41)(14, HomeComponent_div_22_div_14_Template, 5, 1, "div", 41)(15, HomeComponent_div_22_div_15_Template, 8, 1, "div", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r1.total);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate2"](" conjunto", ctx_r1.total !== 1 ? "s" : "", " de dados encontrado", ctx_r1.total !== 1 ? "s" : "", "");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r1.tipoAcessosSelecionados.length > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r1.orgaosSelecionados.length > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r1.areasSelecionados.length > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r1.produtosSelecionados.length > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r1.etiquetasSelecionados.length > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r1.tiposSelecionados.length > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r1.filtrosTextoPesquisa);
  }
}
function HomeComponent_div_23_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "p-progressSpinner", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "Carregando conjuntos de dados...");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
}
function HomeComponent_app_estado_lista_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "app-estado-lista", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("tentarNovamente", function HomeComponent_app_estado_lista_24_Template_app_estado_lista_tentarNovamente_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r21);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.tentarCarregarNovamente());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function HomeComponent_div_25_p_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "p", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r1.avisoPagina);
  }
}
function HomeComponent_div_25_app_estado_lista_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](0, "app-estado-lista", 56);
  }
}
function HomeComponent_div_25_ng_template_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "app-card-departamento", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](1, "abreviarNumero");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](2, "abreviarNumero");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("liked", function HomeComponent_div_25_ng_template_4_Template_app_card_departamento_liked_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r22);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.liked($event));
    })("showDetail", function HomeComponent_div_25_ng_template_4_Template_app_card_departamento_showDetail_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r22);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.showDetail($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r23 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("id", item_r23.id)("tags", item_r23.recursos)("recursos", item_r23.recursos)("title", item_r23.infoTitulo)("subtitle", item_r23.descCompletaConjunto)("classificacao", item_r23.statClassificacao == null ? null : item_r23.statClassificacao.id)("siglaOrganizacao", item_r23.siglaOrganizacao)("like", item_r23.favoritadoPor)("likes", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](1, 14, item_r23.curtidas))("views", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](2, 16, item_r23.visualizacoes))("date", item_r23.dataAtualizacao)("dataCriacao", item_r23.dataCriacao)("user", item_r23.nomeGestorDado || item_r23.nomeCriador)("urlLogo", item_r23.infoUrl);
  }
}
function HomeComponent_div_25_nav_5_ng_container_4_span_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, "\u2026");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function HomeComponent_div_25_nav_5_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](1, HomeComponent_div_25_nav_5_ng_container_4_span_1_Template, 2, 0, "span", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "button", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function HomeComponent_div_25_nav_5_ng_container_4_Template_button_click_2_listener() {
      const p_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r25).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.irParaPagina(p_r26));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const p_r26 = ctx.$implicit;
    const i_r27 = ctx.index;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", i_r27 > 0 && p_r26 - ctx_r1.paginasVisiveis[i_r27 - 1] > 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("is-active", p_r26 === ctx_r1.currentPage);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-current", p_r26 === ctx_r1.currentPage ? "page" : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", p_r26, " ");
  }
}
function HomeComponent_div_25_nav_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "nav", 30)(1, "div", 31)(2, "button", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function HomeComponent_div_25_nav_5_Template_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r24);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.anterior());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, " \u2039 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](4, HomeComponent_div_25_nav_5_ng_container_4_Template, 4, 5, "ng-container", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "button", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function HomeComponent_div_25_nav_5_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r24);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.proxima());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](6, " \u203A ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("disabled", ctx_r1.currentPage === 1 || ctx_r1.isLoading);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r1.paginasVisiveis);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("disabled", ctx_r1.currentPage === ctx_r1.totalPages || ctx_r1.isLoading);
  }
}
function HomeComponent_div_25_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](1, HomeComponent_div_25_p_1_Template, 2, 1, "p", 52)(2, HomeComponent_div_25_app_estado_lista_2_Template, 1, 0, "app-estado-lista", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "app-grid", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](4, HomeComponent_div_25_ng_template_4_Template, 3, 18, "ng-template");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](5, HomeComponent_div_25_nav_5_Template, 7, 3, "nav", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r1.avisoPagina);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx_r1.listaCatalogosView.length && !ctx_r1.avisoPagina);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("columns", ctx_r1.columnsDep)("rows", ctx_r1.pageSize)("items", ctx_r1.listaCatalogosView)("total", ctx_r1.listaCatalogosView.length);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r1.totalPages > 1);
  }
}
function HomeComponent_div_26_ng_template_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "app-card-produto", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("showDetail", function HomeComponent_div_26_ng_template_8_Template_app_card_produto_showDetail_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r28);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.abrirProduto($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r29 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("id", item_r29.id)("tags", item_r29.tags)("recursos", item_r29.recursos)("title", item_r29.name)("subtitle", item_r29.infoDescricao)("siglaOrganizacao", item_r29.sigla)("classificacao", item_r29.classificacao)("like", false)("likes", 0)("views", item_r29.views)("quantidadeConjuntos", item_r29.quantidadeConjuntosDados)("user", item_r29.user)("urlLogo", "assets/images/imagem-painel.png");
  }
}
function HomeComponent_div_26_nav_9_ng_container_4_span_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, " \u2026 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function HomeComponent_div_26_nav_9_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r31 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](1, HomeComponent_div_26_nav_9_ng_container_4_span_1_Template, 2, 0, "span", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "button", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function HomeComponent_div_26_nav_9_ng_container_4_Template_button_click_2_listener() {
      const p_r32 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r31).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.irParaPaginaProduto(p_r32));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const p_r32 = ctx.$implicit;
    const i_r33 = ctx.index;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", i_r33 > 0 && p_r32 - ctx_r1.paginasVisiveisProdutos[i_r33 - 1] > 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("is-active", p_r32 === ctx_r1.currentPageProdutos);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-current", p_r32 === ctx_r1.currentPageProdutos ? "page" : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", p_r32, " ");
  }
}
function HomeComponent_div_26_nav_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "nav", 63)(1, "div", 31)(2, "button", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function HomeComponent_div_26_nav_9_Template_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r30);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.anteriorProduto());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, " \u2039 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](4, HomeComponent_div_26_nav_9_ng_container_4_Template, 4, 5, "ng-container", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "button", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function HomeComponent_div_26_nav_9_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r30);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.proximaProduto());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](6, " \u203A ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("disabled", ctx_r1.currentPageProdutos === 1 || ctx_r1.isLoadingProdutos);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r1.paginasVisiveisProdutos);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("disabled", ctx_r1.currentPageProdutos === ctx_r1.totalPagesProdutos || ctx_r1.isLoadingProdutos);
  }
}
function HomeComponent_div_26_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 58)(1, "div", 59)(2, "div", 22)(3, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4, "Produtos");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](5, "div", 60)(6, "hr", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](7, "app-grid", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](8, HomeComponent_div_26_ng_template_8_Template, 1, 13, "ng-template");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](9, HomeComponent_div_26_nav_9_Template, 7, 3, "nav", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("columns", 3)("rows", 6)("items", ctx_r1.listaProdutosPaginados)("total", ctx_r1.listaProdutosPaginados.length);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", true);
  }
}
const MENSAGEM_PAGINA_VAZIA = 'A página solicitada não tem conjuntos de dados. Exibindo a última página com resultados.';
class HomeComponent {
  get orgaoAtivo() {
    return this.filtroOrgaoAtivo ? Number(this.filtroOrgaoAtivo) : -1;
  }
  constructor(conjuntoDadosService, orgaoService, usuarioService, areaTematicaService, produtoService, etiquetaService, tipoService, router) {
    this.conjuntoDadosService = conjuntoDadosService;
    this.orgaoService = orgaoService;
    this.usuarioService = usuarioService;
    this.areaTematicaService = areaTematicaService;
    this.produtoService = produtoService;
    this.etiquetaService = etiquetaService;
    this.tipoService = tipoService;
    this.router = router;
    this.columnsDep = 3;
    // Paginação — tamanho alinhado ao page size real do backend.
    // O backend usa size=12 independente do valor enviado; manter ambas
    // as constantes iguais garante que a paginação client-side (filtros)
    // produz o mesmo número de páginas que o server-side.
    this.pageSize = 12;
    this.pageSizeFiltro = 12;
    this.currentPage = 1;
    this.totalPages = 1;
    this.totalElements = 0;
    this.isLoading = false;
    this.avisoPagina = '';
    this.erroCatalogos = false;
    this.repetirUltimaBusca = null;
    /** true quando os dados vêm de filtro local (array completo); false = server-side */
    this._filtroClienteSide = false;
    this.dialogVisible = false;
    this.solicitarAcesso = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
    /** Populados dinamicamente a partir do JWT ou da API de usuário. */
    this.solicitanteNome = '';
    this.solicitanteSobrenome = '';
    this._subs = [];
    // Variáveis para filtros aplicados
    this.orgaosSelecionados = [];
    this.produtosSelecionados = [];
    this.areasSelecionados = [];
    this.etiquetasSelecionados = [];
    this.tiposSelecionados = [];
    this.tipoAcessosSelecionados = [];
    this.filtrosTextoPesquisa = '';
    this.filtroFavoritoAtivo = false;
    this.ordenacao = 'recentes';
    this.filtroOrgaoAtivo = '';
    this.isAdminLogado = false;
    this.filtroAvancadoAtual = null;
    this.favoritos = [];
    this.isLoadingFavoritos = false;
    this.listaProdutos = [];
    this.isLoadingProdutos = false;
    this.currentPageProdutos = 1;
    this.pageSizeProdutos = 6;
  }
  registrarVisualizacao(id) {
    const key = `visualizado_${id}`;
    const last = localStorage.getItem(key);
    if (!last) {
      return true;
    }
    const ultimaData = new Date(last);
    const hoje = new Date();
    const difMeses = (hoje.getFullYear() - ultimaData.getFullYear()) * 12 + (hoje.getMonth() - ultimaData.getMonth());
    return difMeses >= 6;
  }
  registrarVisualizacaoLocalStorage(id) {
    const key = `visualizado_${id}`;
    localStorage.setItem(key, new Date().toISOString());
  }
  incrementandoViews(id) {
    const item = this.listaCatalogosView?.find(it => it.id === id);
    if (item) {
      item.visualizacoes = (item.visualizacoes ?? 0) + 1;
    }
  }
  ngOnInit() {
    this.carregarNomeSolicitante();
    this.carregarPerfilInicial(() => {
      this.buscarVisualizados();
      this.carregarFavoritos();
      this.carregarProdutosHome();
    });
    this.responsiveOptions = [{
      breakpoint: '1400px',
      numVisible: 5,
      numScroll: 1
    }, {
      breakpoint: '1199px',
      numVisible: 4,
      numScroll: 1
    }, {
      breakpoint: '991px',
      numVisible: 3,
      numScroll: 1
    }, {
      breakpoint: '767px',
      numVisible: 2,
      numScroll: 1
    }, {
      breakpoint: '575px',
      numVisible: 1,
      numScroll: 1
    }];
  }
  ngOnDestroy() {
    this._subs.forEach(s => s.unsubscribe());
  }
  /**
   * Busca o nome real do usuário exclusivamente via API.
   * JWT claims não são usados pois neste ambiente given_name pode conter
   * o CPF. Valida que o retorno contém letras para evitar exibir CPF.
   */
  carregarNomeSolicitante() {
    const sub = this.usuarioService.getUsuario().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_7__.take)(1), (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.of)(null))).subscribe(u => {
      const nome = (u?.nome ?? '').trim();
      const temLetras = /[a-zA-ZÀ-ÿ]/.test(nome);
      if (nome && temLetras) {
        const {
          first,
          last
        } = this.splitNome(nome);
        this.solicitanteNome = first;
        this.solicitanteSobrenome = last;
      }
    });
    this._subs.push(sub);
  }
  carregarPerfilInicial(callback) {
    this.usuarioService.getUsuario().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_7__.take)(1), (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.of)(null))).subscribe(u => {
      this.isAdminLogado = Number(u?.infoPerfil ?? 0) === 5;
      callback();
    });
  }
  enriquecerOrgaoAdmin(items) {
    if (!items.length) {
      return;
    }
    items.forEach(item => {
      this.conjuntoDadosService.buscarDetalhes(String(item.id)).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_7__.take)(1), (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.of)(null))).subscribe(detalhe => {
        if (detalhe?.idOrgaoUsuario != null && detalhe?.nomeOrgaoUsuario) {
          item.siglaOrganizacao = detalhe.nomeOrgaoUsuario;
        }
      });
    });
  }
  splitNome(full) {
    const nome = (full ?? '').trim();
    if (!nome) {
      return {
        first: '',
        last: ''
      };
    }
    const [first, ...rest] = nome.split(/\s+/);
    return {
      first,
      last: rest.join(' ')
    };
  }
  onSubmit(_payload) {
    this.dialogVisible = false;
  }
  onSolicitarAcesso() {
    this.dialogVisible = true;
    this.solicitarAcesso.emit();
  }
  // ── Paginação ─────────────────────────────────────────────────────────
  get paginasVisiveis() {
    const total = this.totalPages;
    const current = this.currentPage;
    if (total <= 5) {
      return Array.from({
        length: total
      }, (_, i) => i + 1);
    }
    const set = new Set([1, total, current - 1, current, current + 1]);
    return Array.from(set).filter(p => p >= 1 && p <= total).sort((a, b) => a - b);
  }
  irParaPagina(p) {
    const pagina = Math.min(this.totalPages, Math.max(1, p));
    if (pagina === this.currentPage) {
      return;
    }
    this.currentPage = pagina;
    this.avisoPagina = '';
    if (this._filtroClienteSide) {
      // Dados já estão em memória — apenas fatia a página
      this.listaCatalogosView = this.paginaClienteSide();
      if (!this.listaCatalogosView.length && this.currentPage > 1) {
        this.avisoPagina = MENSAGEM_PAGINA_VAZIA;
        this.currentPage = Math.max(1, Math.ceil(this.listaCatalogos.length / this.pageSizeFiltro));
        this.totalPages = this.currentPage;
        this.listaCatalogosView = this.paginaClienteSide();
      }
    } else {
      // Dados vêm do servidor — faz nova requisição
      this.buscarVisualizados();
    }
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
  /** Aplica o resultado de um filtro client-side, resetando a paginação server-side. */
  /**
   * Aplica resultado de filtro client-side com paginação calculada localmente.
   * Armazena todos os itens em listaCatalogos e fatia em listaCatalogosView
   * conforme currentPage e pageSize.
   */
  normalizarRecursos(recursos) {
    const lista = (recursos ?? []).map(r => ({
      ...r,
      infoFormato: r.tipoTecnologia?.nome ?? r.formato?.nome ?? r.infoFormato ?? null
    }));
    const principal = lista.find(r => r.indiPrincipal === 'S') ?? lista[0] ?? null;
    return principal?.infoFormato ? [principal] : lista;
  }
  enriquecerFormatoRecursos(items) {
    const semFormato = items.filter(item => !(item.recursos ?? []).some(r => r.infoFormato));
    if (semFormato.length === 0) {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.of)(undefined);
    }
    const calls = semFormato.map(item => this.conjuntoDadosService.buscarDetalhes(String(item.id)).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_7__.take)(1), (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.of)(null)), (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.tap)(detalhe => {
      if (detalhe?.recursos?.length) {
        item.recursos = this.normalizarRecursos(detalhe.recursos);
      }
    })));
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.forkJoin)(calls).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_6__.map)(() => undefined));
  }
  aplicarResultadoFiltro(data) {
    const items = (data ?? []).map(item => ({
      ...item,
      recursos: this.normalizarRecursos(item.recursos)
    }));
    this.listaCatalogos = this.ordenar(items);
    this.enriquecerOrgaoAdmin(items);
    this.total = items.length;
    this.totalElements = items.length;
    this.totalPages = Math.max(1, Math.ceil(items.length / this.pageSizeFiltro));
    this.currentPage = 1;
    this.avisoPagina = '';
    this._filtroClienteSide = true;
    this.listaCatalogosView = this.paginaClienteSide();
    return this.enriquecerFormatoRecursos(items);
  }
  /** Fatia listaCatalogos conforme a página atual (modo client-side). */
  paginaClienteSide() {
    const start = (this.currentPage - 1) * this.pageSizeFiltro;
    return this.listaCatalogos.slice(start, start + this.pageSizeFiltro);
  }
  anterior() {
    this.irParaPagina(this.currentPage - 1);
  }
  proxima() {
    this.irParaPagina(this.currentPage + 1);
  }
  liked(id) {
    const item = this.listaCatalogosView.find(it => it.id === id);
    if (item.favoritadoPor) {
      this.unlike(id);
    } else {
      this.like(id);
    }
  }
  like(id) {
    this.conjuntoDadosService.like(id).subscribe(() => {
      const item = this.listaCatalogos.find(it => it.id === id);
      if (item) {
        item.favoritadoPor = true;
        item.curtidas++;
      }
      const favorito = this.favoritos.find(it => it.id === id);
      if (!favorito && item) {
        this.favoritos = [item, ...this.favoritos];
      }
    });
  }
  unlike(id) {
    this.conjuntoDadosService.unlike(id).subscribe(() => {
      const item = this.listaCatalogos.find(it => it.id === id);
      if (item) {
        item.favoritadoPor = false;
        item.curtidas--;
      }
      this.favoritos = this.favoritos.filter(f => f.id !== id);
    });
  }
  iniciarCarregamento() {
    this.erroCatalogos = false;
    this.listaCatalogos = [];
    this.listaCatalogosView = [];
    this.total = 0;
    this.isLoading = true;
  }
  finalizarCarregamento() {
    this.isLoading = false;
  }
  falharCarregamento(repetir) {
    this.erroCatalogos = true;
    this.repetirUltimaBusca = repetir;
    this.isLoading = false;
  }
  tentarCarregarNovamente() {
    if (this.repetirUltimaBusca) {
      this.repetirUltimaBusca();
      return;
    }
    this.buscarVisualizados();
  }
  buscarVisualizados() {
    this.iniciarCarregamento();
    this._filtroClienteSide = false;
    this.conjuntoDadosService.buscarVisualizadosPaginado(this.currentPage - 1, this.pageSize, this.ordenacao).subscribe({
      next: resp => {
        if (!resp?.content?.length && this.currentPage > 1) {
          this.avisoPagina = MENSAGEM_PAGINA_VAZIA;
          this.currentPage = Math.max(1, Math.min(this.currentPage - 1, resp?.totalPages ?? 1));
          this.buscarVisualizados();
          return;
        }
        const items = (resp?.content ?? []).map(item => ({
          ...item,
          infoTitulo: item.infoTitulo ?? item.infoNome ?? '',
          statClassificacao: {
            id: item.classificacaoId,
            descricao: item.classificacaoDescricao
          },
          curtidas: item.curtidas ?? 0,
          visualizacoes: item.visualizacoes ?? 0,
          recursos: this.normalizarRecursos(item.recursos)
        }));
        this.listaCatalogos = items;
        this.listaCatalogosView = items;
        this.enriquecerOrgaoAdmin(items);
        this.total = resp?.totalElements ?? items.length;
        this.totalElements = resp?.totalElements ?? items.length;
        this.totalPages = resp?.totalPages ?? Math.max(1, Math.ceil(this.totalElements / this.pageSize));
        this.enriquecerFormatoRecursos(items).subscribe(() => {
          this.finalizarCarregamento();
        });
      },
      error: error => {
        this.falharCarregamento(() => this.buscarVisualizados());
      }
    });
  }
  aplicarFiltro(filtro) {
    this.iniciarCarregamento();
    this.filtrosTextoPesquisa = '';
    this.filtroOrgaoAtivo = '';
    this.areasSelecionados = (filtro.areas || []).map(area => ({
      id: area.code,
      label: area.name || area.sigla
    }));
    this.orgaosSelecionados = (filtro.orgaos || []).map(orgao => ({
      id: orgao.code,
      label: orgao.name || orgao.sigla
    }));
    const areaIds = (filtro.areas || []).map(area => area.code);
    const orgaoIds = (filtro.orgaos || []).map(orgao => orgao.code);
    const tipoAcessoNomes = (filtro.tipoAcesso || []).map(t => t.name).filter(Boolean);
    this.tipoAcessosSelecionados = (filtro.tipoAcesso || []).map(t => ({
      id: t.name,
      label: t.descricao ?? t.name
    }));
    const request = {};
    if (areaIds.length > 0) {
      request.areasTematicas = areaIds;
    }
    if (orgaoIds.length > 0) {
      request.organizacoesAdministrativas = orgaoIds;
    }
    if (tipoAcessoNomes.length > 0) {
      request.tipoAcessos = tipoAcessoNomes;
    }
    if (filtro.periodo && filtro.periodo[0]) {
      request.dataCriacaoInicio = (0,_angular_common__WEBPACK_IMPORTED_MODULE_1__.formatDate)(filtro.periodo[0], 'dd-MM-yyyy', 'en-US');
    }
    if (filtro.periodo && filtro.periodo[1]) {
      request.dataAtualizacaoFim = (0,_angular_common__WEBPACK_IMPORTED_MODULE_1__.formatDate)(filtro.periodo[1], 'dd-MM-yyyy', 'en-US');
    }
    if (Object.keys(request).length === 0) {
      this.buscarVisualizados();
      return;
    }
    this.conjuntoDadosService.buscarFiltros(request).subscribe(data => {
      this.aplicarResultadoFiltro(data).subscribe(() => {
        this.finalizarCarregamento();
      });
    }, error => {
      this.falharCarregamento(() => this.aplicarFiltro(filtro));
    });
  }
  ordenarPor(ordenacao) {
    this.ordenacao = ordenacao;
    this.currentPage = 1;
    if (this._filtroClienteSide) {
      this.listaCatalogos = this.ordenar(this.listaCatalogos);
      this.listaCatalogosView = this.paginaClienteSide();
    } else {
      this.buscarVisualizados();
    }
  }
  /** Mais recentes: data da última atualização ou cadastro. Mais acessados: visualizações. */
  ordenar(itens) {
    return [...itens].sort((a, b) => this.ordenacao === 'acessados' ? (b.visualizacoes ?? 0) - (a.visualizacoes ?? 0) : String(b.dataAtualizacao ?? b.dataCriacao ?? '').localeCompare(String(a.dataAtualizacao ?? a.dataCriacao ?? '')));
  }
  filtroFavorito(favorito) {
    this.iniciarCarregamento();
    this.filtrosTextoPesquisa = '';
    this.filtroFavoritoAtivo = !!favorito;
    if (!favorito) {
      this.buscarVisualizados();
      return;
    }
    this.conjuntoDadosService.buscarTipo(favorito).subscribe(data => {
      this.aplicarResultadoFiltro(data).subscribe(() => {
        this.finalizarCarregamento();
      });
    }, error => {
      this.falharCarregamento(() => this.filtroFavorito(favorito));
    });
  }
  carregarFavoritos() {
    this.isLoadingFavoritos = true;
    this.conjuntoDadosService.buscarTipo('Favoritos').subscribe({
      next: data => {
        const items = (data ?? []).map(item => ({
          ...item,
          recursos: this.normalizarRecursos(item.recursos)
        }));
        this.favoritos = items;
        this.enriquecerOrgaoAdmin(items);
        this.enriquecerFormatoRecursos(items).subscribe(() => {
          this.isLoadingFavoritos = false;
        });
      },
      error: () => {
        this.favoritos = [];
        this.isLoadingFavoritos = false;
      }
    });
  }
  abrirProduto(id) {
    if (id == null) {
      return;
    }
    this.router.navigate(['/portal/produto', id]);
  }
  carregarProdutosHome() {
    this.isLoadingProdutos = true;
    this.produtoService.listar().subscribe({
      next: data => {
        this.listaProdutos = (data ?? []).map(item => ({
          id: item.code ?? item.id,
          code: item.code ?? item.id,
          name: item.name ?? item.nome,
          nome: item.name ?? item.nome,
          sigla: item.sigla,
          quantity: item.quantity ?? item.quantidadeConjuntosDados ?? 0,
          quantidadeConjuntosDados: item.quantity ?? item.quantidadeConjuntosDados ?? 0,
          infoTitulo: item.name ?? item.nome,
          infoDescricao: item.sigla ? `Produto ${item.sigla}` : 'Produto do Portal de Dados',
          recursos: [{
            infoFormato: 'Produto'
          }],
          tags: [{
            infoFormato: 'Produto'
          }],
          classificacao: 1,
          user: 'Portal de Dados',
          views: src_app_local_mock_data__WEBPACK_IMPORTED_MODULE_0__.CONJUNTOS.filter(c => c.produtoColecao?.id === (item.code ?? item.id)).reduce((soma, c) => soma + c.visualizacoes, 0),
          likes: 0,
          favoritadoPor: false
        }));
        this.isLoadingProdutos = false;
      },
      error: error => {
        console.error('Erro ao buscar produtos para a home', error);
        this.listaProdutos = [];
        this.isLoadingProdutos = false;
      }
    });
  }
  abrirProdutos() {
    this.router.navigate(['/produtos']);
  }
  get favoritosVisiveis() {
    return Math.min(this.favoritos?.length || 1, 6);
  }
  executarBuscaAvancada() {
    const filtro = this.filtroAvancadoAtual;
    if (!filtro) {
      this.buscarVisualizados();
      return;
    }
    const temAlgumFiltro = (filtro.departamentoIds?.length || 0) + (filtro.areaTematicaIds?.length || 0) + (filtro.produtoIds?.length || 0) + (filtro.etiquetaIds?.length || 0) + (filtro.tipoIds?.length || 0);
    if (!temAlgumFiltro) {
      this.buscarVisualizados();
      return;
    }
    this.iniciarCarregamento();
    this.conjuntoDadosService.buscaAvancada({
      departamentoIds: filtro.departamentoIds ?? [],
      areaTematicaIds: filtro.areaTematicaIds ?? [],
      produtoIds: filtro.produtoIds ?? [],
      etiquetaIds: filtro.etiquetaIds ?? [],
      tipoIds: filtro.tipoIds ?? []
    }).subscribe(data => {
      this.aplicarResultadoFiltro(data).subscribe(() => {
        this.finalizarCarregamento();
      });
    }, error => {
      this.falharCarregamento(() => this.executarBuscaAvancada());
    });
  }
  filtroOrgaos(orgao) {
    this.iniciarCarregamento();
    this.filtrosTextoPesquisa = '';
    this.filtroOrgaoAtivo = String(orgao) === '-1' ? '' : String(orgao);
    this.filtroAvancadoAtual = null;
    this.buscarAdicional?.redefinir();
    this.ordenacao = 'recentes';
    this.buscar?.limpar();
    this.orgaosSelecionados = [];
    this.areasSelecionados = [];
    this.produtosSelecionados = [];
    this.etiquetasSelecionados = [];
    this.tiposSelecionados = [];
    this.tipoAcessosSelecionados = [];
    this.currentPage = 1;
    if (String(orgao) === '-1') {
      this.buscarVisualizados();
      return;
    }
    this.conjuntoDadosService.buscaAvancada({
      departamentoIds: [Number(orgao)]
    }).subscribe(data => {
      this.aplicarResultadoFiltro(data).subscribe(() => {
        this.finalizarCarregamento();
      });
    }, error => {
      this.falharCarregamento(() => this.filtroOrgaos(orgao));
    });
  }
  filtroAvancado(filtro) {
    this.filtrosTextoPesquisa = '';
    if (!filtro) {
      this.filtroAvancadoAtual = null;
      this.limparTodosFiltros();
      return;
    }
    this.filtrosTextoPesquisa = '';
    this.filtroOrgaoAtivo = '';
    this.buscar?.limpar();
    this.filtroAvancadoAtual = {
      ...filtro
    };
    this.orgaosSelecionados = [];
    this.produtosSelecionados = [];
    this.areasSelecionados = [];
    this.etiquetasSelecionados = [];
    this.tiposSelecionados = [];
    this.tipoAcessosSelecionados = [];
    if (filtro.departamentoIds?.length) {
      this.buscarNomesReaisOrgaos(filtro.departamentoIds);
    }
    if (filtro.areaTematicaIds?.length) {
      this.buscarNomesReaisAreas(filtro.areaTematicaIds);
    }
    if (filtro.produtoIds?.length) {
      this.buscarNomesReaisProdutos(filtro.produtoIds);
    }
    if (filtro.etiquetaIds?.length) {
      this.buscarNomesReaisEtiquetas(filtro.etiquetaIds);
    }
    if (filtro.tipoIds?.length) {
      this.buscarNomesReaisTipos(filtro.tipoIds);
    }
    this.executarBuscaAvancada();
  }
  aplicarPesquisar(descricao) {
    // Busca por texto abre a tela "Resultado de busca".
    if (descricao?.trim()) {
      this.router.navigate(['/portal/busca'], {
        queryParams: {
          q: descricao.trim()
        }
      });
      return;
    }
    this.iniciarCarregamento();
    this.filtrosTextoPesquisa = descricao || '';
    this.filtroAvancadoAtual = null;
    this.orgaosSelecionados = [];
    this.produtosSelecionados = [];
    this.areasSelecionados = [];
    this.etiquetasSelecionados = [];
    this.tiposSelecionados = [];
    this.tipoAcessosSelecionados = [];
    this.filtroFavoritoAtivo = false;
    this.filtroOrgaoAtivo = '';
    if (!descricao) {
      this.buscarVisualizados();
      return;
    }
    this.conjuntoDadosService.buscarDescricao(descricao).subscribe(data => {
      this.aplicarResultadoFiltro(data).subscribe(() => {
        this.finalizarCarregamento();
      });
    }, error => {
      this.falharCarregamento(() => this.aplicarPesquisar(descricao));
    });
  }
  showDetail(id) {
    if (this.registrarVisualizacao(id)) {
      this.conjuntoDadosService.registrarVisualizacao(id).subscribe({
        next: () => {
          this.registrarVisualizacaoLocalStorage(id);
          this.incrementandoViews(id);
          this.router.navigate(['portal/dado', id]);
        },
        error: err => {
          console.error('Erro ao registrar visualização: ', err);
          this.router.navigate(['portal/dado', id]);
        }
      });
    } else {
      this.router.navigate(['portal/dado', id]);
    }
  }
  removerOrgao(tag) {
    this.orgaosSelecionados = this.orgaosSelecionados.filter(o => o.id !== tag.id);
    if (this.filtroAvancadoAtual) {
      this.filtroAvancadoAtual = {
        ...this.filtroAvancadoAtual,
        departamentoIds: (this.filtroAvancadoAtual.departamentoIds || []).filter(id => id !== tag.id)
      };
      this.executarBuscaAvancada();
    } else {
      this.buscarVisualizados();
    }
  }
  removerProduto(tag) {
    this.produtosSelecionados = this.produtosSelecionados.filter(o => o.id !== tag.id);
    if (this.filtroAvancadoAtual) {
      this.filtroAvancadoAtual = {
        ...this.filtroAvancadoAtual,
        produtoIds: (this.filtroAvancadoAtual.produtoIds || []).filter(id => id !== tag.id)
      };
      this.executarBuscaAvancada();
    } else {
      this.buscarVisualizados();
    }
  }
  removerArea(tag) {
    this.areasSelecionados = this.areasSelecionados.filter(o => o.id !== tag.id);
    if (this.filtroAvancadoAtual) {
      this.filtroAvancadoAtual = {
        ...this.filtroAvancadoAtual,
        areaTematicaIds: (this.filtroAvancadoAtual.areaTematicaIds || []).filter(id => id !== tag.id)
      };
      this.executarBuscaAvancada();
    } else {
      this.buscarVisualizados();
    }
  }
  removerEtiqueta(tag) {
    this.etiquetasSelecionados = this.etiquetasSelecionados.filter(o => o.id !== tag.id);
    if (this.filtroAvancadoAtual) {
      this.filtroAvancadoAtual = {
        ...this.filtroAvancadoAtual,
        etiquetaIds: (this.filtroAvancadoAtual.etiquetaIds || []).filter(id => id !== tag.id)
      };
      this.executarBuscaAvancada();
    } else {
      this.buscarVisualizados();
    }
  }
  removerTipo(tag) {
    this.tiposSelecionados = this.tiposSelecionados.filter(o => o.id !== tag.id);
    if (this.filtroAvancadoAtual) {
      this.filtroAvancadoAtual = {
        ...this.filtroAvancadoAtual,
        tipoIds: (this.filtroAvancadoAtual.tipoIds || []).filter(id => id !== tag.id)
      };
      this.executarBuscaAvancada();
    } else {
      this.buscarVisualizados();
    }
  }
  removerTipoAcesso(tag) {
    this.tipoAcessosSelecionados = this.tipoAcessosSelecionados.filter(o => o.id !== tag.id);
    const request = {};
    if (this.tipoAcessosSelecionados.length > 0) {
      request.tipoAcessos = this.tipoAcessosSelecionados.map(t => t.id);
    }
    if (Object.keys(request).length === 0) {
      this.buscarVisualizados();
    } else {
      this.conjuntoDadosService.buscarFiltros(request).subscribe(data => {
        this.aplicarResultadoFiltro(data);
        this.finalizarCarregamento();
      }, () => this.falharCarregamento(() => this.limparTodosFiltros()));
    }
  }
  removerFiltroTexto() {
    this.filtrosTextoPesquisa = '';
    this.buscarVisualizados();
  }
  removerFiltroFavorito() {
    this.filtroFavoritoAtivo = false;
    this.buscarVisualizados();
  }
  removerFiltroOrgao() {
    this.filtroOrgaoAtivo = '';
    this.currentPage = 1;
    this.buscarVisualizados();
  }
  limparTodosFiltros() {
    this.orgaosSelecionados = [];
    this.produtosSelecionados = [];
    this.areasSelecionados = [];
    this.etiquetasSelecionados = [];
    this.tiposSelecionados = [];
    this.tipoAcessosSelecionados = [];
    this.filtrosTextoPesquisa = '';
    this.filtroFavoritoAtivo = false;
    this.filtroOrgaoAtivo = '';
    this.filtroAvancadoAtual = null;
    this.buscar?.limpar();
    this.buscarAdicional?.redefinir();
    this.ordenacao = 'recentes';
    this.currentPage = 1;
    this.buscarVisualizados();
  }
  temFiltrosAplicados() {
    return this.orgaosSelecionados.length > 0 || this.produtosSelecionados.length > 0 || this.areasSelecionados.length > 0 || this.etiquetasSelecionados.length > 0 || this.tiposSelecionados.length > 0 || this.tipoAcessosSelecionados.length > 0 || this.filtrosTextoPesquisa !== '' || this.filtroFavoritoAtivo || this.filtroOrgaoAtivo !== '';
  }
  buscarNomesReaisOrgaos(ids) {
    this.orgaoService.listar().subscribe(data => {
      this.orgaosSelecionados = ids.map(id => {
        const orgao = data.find(o => o.code === id || o.id === id || o.departamentoId === id);
        if (orgao) {
          const label = orgao.sigla ? `${orgao.sigla} - ${orgao.name}` : orgao.name;
          return {
            id,
            label
          };
        }
        return {
          id,
          label: `Órgão ${id}`
        };
      });
    }, error => {
      console.error('Erro ao buscar nomes dos órgãos', error);
      this.orgaosSelecionados = ids.map(id => ({
        id,
        label: `Órgão ${id}`
      }));
    });
  }
  buscarNomesReaisAreas(ids) {
    this.areaTematicaService.buscar().subscribe(data => {
      this.areasSelecionados = ids.map(id => {
        const area = data.find(a => a.code === id || a.id === id);
        if (area) {
          const label = area.sigla ? `${area.sigla} - ${area.nome}` : area.nome || area.name;
          return {
            id,
            label
          };
        }
        return {
          id,
          label: `Área Temática ${id}`
        };
      });
    }, error => {
      console.error('Erro ao buscar nomes das áreas temáticas', error);
      this.areasSelecionados = ids.map(id => ({
        id,
        label: `Área Temática ${id}`
      }));
    });
  }
  buscarNomesReaisProdutos(ids) {
    this.produtoService.listar().subscribe(data => {
      this.produtosSelecionados = ids.map(id => {
        const produto = data.find(p => p.code === id || p.id === id);
        if (produto) {
          const label = produto.sigla ? `${produto.sigla} - ${produto.nome}` : produto.nome || produto.name;
          return {
            id,
            label
          };
        }
        return {
          id,
          label: `Produto ${id}`
        };
      });
    }, error => {
      console.error('Erro ao buscar nomes dos produtos', error);
      this.produtosSelecionados = ids.map(id => ({
        id,
        label: `Produto ${id}`
      }));
    });
  }
  buscarNomesReaisEtiquetas(ids) {
    this.etiquetaService.listar().subscribe(data => {
      this.etiquetasSelecionados = ids.map(id => {
        const etiqueta = data.find(e => e.code === id || e.id === id);
        if (etiqueta) {
          const label = etiqueta.sigla ? `${etiqueta.sigla} - ${etiqueta.nome}` : etiqueta.nome || etiqueta.name;
          return {
            id,
            label
          };
        }
        return {
          id,
          label: `Etiqueta ${id}`
        };
      });
    }, error => {
      console.error('Erro ao buscar nomes das etiquetas', error);
      this.etiquetasSelecionados = ids.map(id => ({
        id,
        label: `Etiqueta ${id}`
      }));
    });
  }
  buscarNomesReaisTipos(ids) {
    this.tipoService.listar().subscribe(data => {
      this.tiposSelecionados = ids.map(id => {
        const tipo = data.find(t => t.code === id || t.id === id);
        if (tipo) {
          const label = tipo.sigla ? `${tipo.sigla} - ${tipo.nome}` : tipo.nome || tipo.name;
          return {
            id,
            label
          };
        }
        return {
          id,
          label: `Tipo ${id}`
        };
      });
    }, error => {
      console.error('Erro ao buscar nomes dos tipos', error);
      this.tiposSelecionados = ids.map(id => ({
        id,
        label: `Tipo ${id}`
      }));
    });
  }
  get totalPagesProdutos() {
    return Math.ceil((this.listaProdutos?.length || 0) / this.pageSizeProdutos);
  }
  get listaProdutosPaginados() {
    const inicio = (this.currentPageProdutos - 1) * this.pageSizeProdutos;
    return this.listaProdutos.slice(inicio, inicio + this.pageSizeProdutos);
  }
  get paginasVisiveisProdutos() {
    const total = this.totalPagesProdutos;
    const atual = this.currentPageProdutos;
    if (total <= 7) {
      return Array.from({
        length: total
      }, (_, i) => i + 1);
    }
    const paginas = new Set();
    paginas.add(1);
    paginas.add(total);
    for (let i = atual - 2; i <= atual + 2; i++) {
      if (i > 1 && i < total) {
        paginas.add(i);
      }
    }
    return [...paginas].sort((a, b) => a - b);
  }
  anteriorProduto() {
    if (this.currentPageProdutos > 1) {
      this.currentPageProdutos--;
    }
  }
  proximaProduto() {
    if (this.currentPageProdutos < this.totalPagesProdutos) {
      this.currentPageProdutos++;
    }
  }
  irParaPaginaProduto(pagina) {
    this.currentPageProdutos = pagina;
  }
  static {
    this.ɵfac = function HomeComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || HomeComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](src_app_modules_core_services_conjunto_dados_conjunto_dados_service__WEBPACK_IMPORTED_MODULE_11__.ConjuntoDadosService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](src_app_modules_core_services_orgao_orgao_service__WEBPACK_IMPORTED_MODULE_12__.OrgaoService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_13__.UsuarioService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](src_app_modules_core_services_area_tematica_area_tematica_service__WEBPACK_IMPORTED_MODULE_14__.AreaTematicaService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](src_app_modules_core_services_produto_produto_service__WEBPACK_IMPORTED_MODULE_15__.ProdutoService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](src_app_modules_core_services_etiqueta_etiqueta_service__WEBPACK_IMPORTED_MODULE_16__.EtiquetaService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](src_app_modules_core_services_tipo_tipo_service__WEBPACK_IMPORTED_MODULE_17__.TipoService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_18__.Router));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
      type: HomeComponent,
      selectors: [["app-home"]],
      viewQuery: function HomeComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵviewQuery"](_buscar_buscar_component__WEBPACK_IMPORTED_MODULE_9__.BuscarComponent, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵviewQuery"](_buscar_adicional_buscar_adicional_component__WEBPACK_IMPORTED_MODULE_10__.BuscarAdicionalComponent, 5);
        }
        if (rf & 2) {
          let _t;
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵloadQuery"]()) && (ctx.buscar = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵloadQuery"]()) && (ctx.buscarAdicional = _t.first);
        }
      },
      outputs: {
        solicitarAcesso: "solicitarAcesso"
      },
      standalone: false,
      decls: 30,
      vars: 12,
      consts: [[1, "content"], [1, "section"], [1, "hero-wrap"], [1, "header-anchor"], ["src", "assets/images/hero-dashboard.png", "alt", "", "aria-hidden", "true", 1, "header-deco", "header-deco--dashboard"], [1, "header"], [1, "title"], [1, "subtitle"], ["src", "assets/images/hero-chart.png", "alt", "", "aria-hidden", "true", 1, "header-deco", "header-deco--chart"], [1, "buscar-anchor"], ["src", "assets/images/hero-pie.png", "alt", "", "aria-hidden", "true", 1, "header-deco", "header-deco--pie"], [3, "aplicarPesquisar", "aplicarFiltro"], ["src", "assets/images/hero-bars.png", "alt", "", "aria-hidden", "true", 1, "header-deco", "header-deco--bars"], [3, "visibleChange", "submitRequest", "visible", "dataset", "orgao", "solicitanteNome", "solicitanteSobrenome"], ["class", "resultado favoritos-section", 4, "ngIf"], [3, "ordenacao", "filtroOrgaos", "filtroAvancado", "orgaoAtivo"], ["class", "resultados-filtros", 4, "ngIf"], ["class", "loading-catalogos", 4, "ngIf"], ["estado", "erro", "mensagemErro", "N\u00E3o foi poss\u00EDvel carregar os conjuntos de dados. Tente novamente em instantes.", 3, "tentarNovamente", 4, "ngIf"], ["class", "resultado", 4, "ngIf"], ["class", "resultado produtos-section", 4, "ngIf"], [1, "resultado", "favoritos-section"], [1, "contador-resultados"], [2, "width", "50px", "height", "5px", "background", "green"], [2, "margin-bottom", "40px", "margin-top", "-2px"], [3, "value", "numVisible", "numScroll", "circular", "showIndicators", "showNavigators", "responsiveOptions"], ["pTemplate", "item"], ["class", "pagination-wrapper", "aria-label", "Pagina\u00E7\u00E3o de conjuntos", 4, "ngIf"], [1, "carousel-card-wrapper", 2, "margin", "0 10px"], [3, "showDetail", "id", "title", "urlLogo", "tags", "recursos"], ["aria-label", "Pagina\u00E7\u00E3o de conjuntos", 1, "pagination-wrapper"], [1, "pagination"], ["aria-label", "P\u00E1gina anterior", "type", "button", 1, "pg-btn", 3, "click", "disabled"], [4, "ngFor", "ngForOf"], ["aria-label", "Pr\u00F3xima p\u00E1gina", "type", "button", 1, "pg-btn", 3, "click", "disabled"], ["class", "pg-ellipsis", 4, "ngIf"], ["type", "button", 1, "pg-page", 3, "click"], [1, "pg-ellipsis"], [1, "resultados-filtros"], [1, "filtros-aplicados"], [1, "filtros-linha"], ["class", "filtro-grupo", 4, "ngIf"], [1, "filtro-grupo"], [1, "filtro-label"], [1, "filtro-tags"], ["class", "filter-tag", 4, "ngFor", "ngForOf"], [1, "filter-tag"], ["type", "button", 1, "remove-tag", 3, "click"], [1, "loading-catalogos"], ["styleClass", "loading-spinner", "strokeWidth", "4", "animationDuration", ".8s"], ["estado", "erro", "mensagemErro", "N\u00E3o foi poss\u00EDvel carregar os conjuntos de dados. Tente novamente em instantes.", 3, "tentarNovamente"], [1, "resultado"], ["class", "aviso-pagina", "role", "status", 4, "ngIf"], ["estado", "vazio", "mensagemVazio", "Nenhum conjunto de dados encontrado.", 4, "ngIf"], [3, "columns", "rows", "items", "total"], ["role", "status", 1, "aviso-pagina"], ["estado", "vazio", "mensagemVazio", "Nenhum conjunto de dados encontrado."], [3, "liked", "showDetail", "id", "tags", "recursos", "title", "subtitle", "classificacao", "siglaOrganizacao", "like", "likes", "views", "date", "dataCriacao", "user", "urlLogo"], [1, "resultado", "produtos-section"], [1, "produtos-inner"], [2, "width", "50px", "height", "5px", "background", "#E6F4EE"], ["class", "pagination-wrapper", "aria-label", "Pagina\u00E7\u00E3o de produtos", 4, "ngIf"], [3, "showDetail", "id", "tags", "recursos", "title", "subtitle", "siglaOrganizacao", "classificacao", "like", "likes", "views", "quantidadeConjuntos", "user", "urlLogo"], ["aria-label", "Pagina\u00E7\u00E3o de produtos", 1, "pagination-wrapper"], ["aria-label", "P\u00E1gina anterior", "type", "button", 1, "pg-btn", "pg-btn-produtos", 3, "click", "disabled"], ["aria-label", "Pr\u00F3xima p\u00E1gina", "type", "button", 1, "pg-btn", "pg-btn-produtos", 3, "click", "disabled"], ["type", "button", 1, "pg-page", "pg-page-produtos", 3, "click"]],
      template: function HomeComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](4, "img", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "div", 5)(6, "div", 6)(7, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](8, "Explore os");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](9, "br");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](10, "melhores dados");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](11, "div", 7)(12, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](13, "Descubra o trabalho dos Gestores de Dados do Estado de Goi\u00E1s.");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](14, "img", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](15, "div", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](16, "img", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](17, "app-buscar", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("aplicarPesquisar", function HomeComponent_Template_app_buscar_aplicarPesquisar_17_listener($event) {
            return ctx.aplicarPesquisar($event);
          })("aplicarFiltro", function HomeComponent_Template_app_buscar_aplicarFiltro_17_listener($event) {
            return ctx.aplicarFiltro($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](18, "img", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](19, "app-access-request-dialog", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtwoWayListener"]("visibleChange", function HomeComponent_Template_app_access_request_dialog_visibleChange_19_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtwoWayBindingSet"](ctx.dialogVisible, $event) || (ctx.dialogVisible = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("submitRequest", function HomeComponent_Template_app_access_request_dialog_submitRequest_19_listener($event) {
            return ctx.onSubmit($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](20, HomeComponent_div_20_Template, 9, 8, "div", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](21, "app-buscar-adicional", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ordenacao", function HomeComponent_Template_app_buscar_adicional_ordenacao_21_listener($event) {
            return ctx.ordenarPor($event);
          })("filtroOrgaos", function HomeComponent_Template_app_buscar_adicional_filtroOrgaos_21_listener($event) {
            return ctx.filtroOrgaos($event);
          })("filtroAvancado", function HomeComponent_Template_app_buscar_adicional_filtroAvancado_21_listener($event) {
            return ctx.filtroAvancado($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](22, HomeComponent_div_22_Template, 16, 10, "div", 16)(23, HomeComponent_div_23_Template, 4, 0, "div", 17)(24, HomeComponent_app_estado_lista_24_Template, 1, 0, "app-estado-lista", 18)(25, HomeComponent_div_25_Template, 6, 7, "div", 19)(26, HomeComponent_div_26_Template, 10, 5, "div", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](27, "app-solicitacao-dados")(28, "app-orgaos")(29, "app-noticias");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](19);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtwoWayProperty"]("visible", ctx.dialogVisible);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("dataset", "Acidentes de Tr\u00E2nsito no estado do Goi\u00E1s")("orgao", "Departamento de Tr\u00E2nsito do Estado de Goi\u00E1s")("solicitanteNome", ctx.solicitanteNome)("solicitanteSobrenome", ctx.solicitanteSobrenome);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx.isLoadingFavoritos && (ctx.favoritos == null ? null : ctx.favoritos.length) && !ctx.temFiltrosAplicados());
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("orgaoAtivo", ctx.orgaoAtivo);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.listaCatalogosView && ctx.temFiltrosAplicados());
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.isLoading);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx.isLoading && ctx.erroCatalogos);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx.isLoading && !ctx.erroCatalogos && ctx.listaCatalogosView);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx.isLoadingProdutos && (ctx.listaProdutosPaginados == null ? null : ctx.listaProdutosPaginados.length) && !ctx.temFiltrosAplicados());
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_1__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_1__.NgIf, _solicitacao_dados_solicitacao_dados_component__WEBPACK_IMPORTED_MODULE_19__.SolicitacaoDadosComponent, _shared_components_estado_lista_estado_lista_component__WEBPACK_IMPORTED_MODULE_20__.EstadoListaComponent, _shared_components_grid_grid_component__WEBPACK_IMPORTED_MODULE_21__.GridComponent, _shared_components_card_departamento_card_departamento_component__WEBPACK_IMPORTED_MODULE_22__.CardDepartamentoComponent, _shared_components_card_produto_card_produto_component__WEBPACK_IMPORTED_MODULE_23__.CardProdutoComponent, _shared_components_access_request_dialog_access_request_dialog_component__WEBPACK_IMPORTED_MODULE_24__.AccessRequestDialogComponent, _shared_components_card_favoritos_card_favoritos_component__WEBPACK_IMPORTED_MODULE_25__.CardFavoritosComponent, primeng_api__WEBPACK_IMPORTED_MODULE_26__.PrimeTemplate, primeng_progressspinner__WEBPACK_IMPORTED_MODULE_27__.ProgressSpinner, primeng_carousel__WEBPACK_IMPORTED_MODULE_28__.Carousel, _buscar_buscar_component__WEBPACK_IMPORTED_MODULE_9__.BuscarComponent, _orgaos_orgaos_component__WEBPACK_IMPORTED_MODULE_29__.OrgaosComponent, _buscar_adicional_buscar_adicional_component__WEBPACK_IMPORTED_MODULE_10__.BuscarAdicionalComponent, _noticias_noticias_component__WEBPACK_IMPORTED_MODULE_30__.NoticiasComponent, _angular_common__WEBPACK_IMPORTED_MODULE_1__.TitleCasePipe, _shared_pipes_abreviar_numero_pipe__WEBPACK_IMPORTED_MODULE_31__.AbreviarNumeroPipe],
      styles: ["@charset \"UTF-8\";\n.content[_ngcontent-%COMP%] {\n  margin-top: 0rem;\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  background: linear-gradient(to bottom, #f2f5f8 0rem, #e6f4ee 45rem, #ecf7f2 71rem, #ffffff 79.7rem);\n}\n\n.content[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%] {\n  width: 100%;\n  box-sizing: border-box;\n  margin-top: 10rem;\n  margin-bottom: 4rem;\n  padding-left: 3.2rem;\n  padding-right: 3.2rem;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  gap: 4rem;\n}\n\n.hero-wrap[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 3rem;\n  width: 100%;\n  max-width: 82rem;\n}\n\n.section[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  width: 80.2rem;\n  max-width: 100%;\n  height: 16.3rem;\n}\n\n\n\n\n\n\n\n\n\n.header-anchor[_ngcontent-%COMP%], \n.buscar-anchor[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  justify-content: center;\n  width: 100%;\n}\n\n.header-anchor[_ngcontent-%COMP%] {\n  margin-top: 10rem;\n}\n\n.header-deco[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 100%;\n  height: auto;\n  pointer-events: none;\n  -webkit-user-select: none;\n          user-select: none;\n  z-index: 0;\n}\n\n.header-deco--dashboard[_ngcontent-%COMP%] {\n  width: clamp(8rem, 11vw, 18.3rem);\n  aspect-ratio: 183/137.06;\n  right: 100%;\n  margin-right: 1.5rem;\n  margin-bottom: 3rem;\n  transform: translateX(20rem);\n}\n\n.header-deco--chart[_ngcontent-%COMP%] {\n  width: clamp(6rem, 8vw, 11.2rem);\n  aspect-ratio: 112/95.51;\n  left: 100%;\n  margin-left: 1.5rem;\n  margin-bottom: 3rem;\n  transform: translateX(-20rem);\n}\n\n.header-deco--pie[_ngcontent-%COMP%] {\n  width: clamp(7rem, 9vw, 18rem);\n  aspect-ratio: 180/109;\n  right: 100%;\n  margin-right: 1.5rem;\n}\n\n.header-deco--bars[_ngcontent-%COMP%] {\n  width: clamp(8rem, 11vw, 19.2rem);\n  aspect-ratio: 192/122;\n  left: 100%;\n  margin-left: 1.5rem;\n}\n\n@media (max-width: 1180px) {\n  .header-deco[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n.header[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  font-size: 6.4rem;\n  font-weight: 700;\n  text-align: center;\n  width: 66.8rem;\n  height: 12.8rem;\n  display: flex;\n  justify-content: center;\n  line-height: 100%;\n  background: linear-gradient(to right, #03814f, #25ca89, #013c25);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  background-clip: text;\n  color: transparent;\n}\n\n.header[_ngcontent-%COMP%]   .subtitle[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 600;\n  line-height: 150%;\n}\n\n.resultado[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 124.8rem;\n  margin: 0;\n}\n\n.produtos-section[_ngcontent-%COMP%] {\n  width: 100vw;\n  max-width: none;\n  margin-left: calc(50% - 50vw);\n  margin-right: calc(50% - 50vw);\n  background: linear-gradient(180deg, #0a7156 0%, #0c6950 100%);\n  border-radius: 0;\n  padding: 2.8rem 0 3.2rem;\n  box-sizing: border-box;\n  box-shadow: 0 10px 24px rgba(7, 65, 52, 0.18);\n}\n\n.produtos-inner[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 124.8rem;\n  margin: 0 auto;\n  padding: 0 2.2rem;\n  box-sizing: border-box;\n}\n\n.produtos-section[_ngcontent-%COMP%]   .contador-resultados[_ngcontent-%COMP%] {\n  color: #ffffff;\n  margin-bottom: 2.6rem;\n}\n\n.produtos-section[_ngcontent-%COMP%]   .contador-resultados[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 0.8rem;\n  font-size: 2.8rem;\n  line-height: 1.2;\n  font-weight: 700;\n  color: #ffffff;\n}\n\n.produtos-section[_ngcontent-%COMP%]   .contador-resultados[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  width: 5.4rem;\n  height: 0.4rem;\n  background: rgba(255, 255, 255, 0.9);\n  border-radius: 0.4rem;\n}\n\n.produtos-section[_ngcontent-%COMP%]   .contador-resultados[_ngcontent-%COMP%]   hr[_ngcontent-%COMP%] {\n  border: 0;\n  border-top: 1px solid rgba(255, 255, 255, 0.26);\n  margin: 1.2rem 0 0;\n}\n\n.produtos-section[_ngcontent-%COMP%]     app-grid {\n  display: block;\n  width: 100%;\n}\n\n.produtos-section[_ngcontent-%COMP%]     app-grid .grid {\n  display: grid !important;\n  grid-template-columns: repeat(3, minmax(0, 1fr)) !important;\n  gap: 2.4rem 2rem !important;\n  width: 100% !important;\n}\n\n.produtos-section[_ngcontent-%COMP%]     app-card-produto .card-custom {\n  max-width: none !important;\n  border-radius: 0.6rem !important;\n  overflow: hidden;\n  box-shadow: none !important;\n  border: 0 !important;\n  background: transparent !important;\n  backdrop-filter: none !important;\n}\n\n.produtos-section[_ngcontent-%COMP%]     app-card-produto .card-custom .image {\n  aspect-ratio: unset;\n  border-radius: 0 0 0.6rem 0.6rem !important;\n  background: #f3f5f7;\n  border: 1px solid rgba(255, 255, 255, 0.18);\n  border-bottom: 0;\n  opacity: 1;\n}\n\n.produtos-section[_ngcontent-%COMP%]     app-card-produto .p-3 {\n  padding: 0 0.2rem 0 !important;\n  background: transparent !important;\n}\n\n.produtos-section[_ngcontent-%COMP%]     app-card-produto .p-3 h3 {\n  color: #ffffff !important;\n  font-size: 2rem !important;\n  line-height: 1.3 !important;\n  text-shadow: none !important;\n}\n\n.produtos-section[_ngcontent-%COMP%]     app-card-produto .p-3 .font-normal, \n.produtos-section[_ngcontent-%COMP%]     app-card-produto .p-3 .text-sm, \n.produtos-section[_ngcontent-%COMP%]     app-card-produto .p-3 span, \n.produtos-section[_ngcontent-%COMP%]     app-card-produto .p-3 .user {\n  color: #ffffff !important;\n  font-size: 1.2rem !important;\n}\n\n.produtos-section[_ngcontent-%COMP%]     .grid-footer {\n  display: flex !important;\n  justify-content: center;\n  margin-top: 2.6rem;\n}\n\n.produtos-section[_ngcontent-%COMP%]     .outline-button .p-button {\n  background: transparent !important;\n  color: #ffffff !important;\n  border: 1px solid rgba(255, 255, 255, 0.7) !important;\n  border-radius: 999px !important;\n  padding: 0.9rem 2.8rem !important;\n  box-shadow: none !important;\n  width: 13rem;\n}\n\n.produtos-section[_ngcontent-%COMP%]     .outline-button .p-button:hover {\n  background: rgba(255, 255, 255, 0.08) !important;\n  border-color: rgba(255, 255, 255, 0.9) !important;\n}\n\n.resultado[_ngcontent-%COMP%]     app-grid {\n  display: block;\n  width: 100%;\n}\n\n.resultado[_ngcontent-%COMP%]:not(.produtos-section)     .grid-footer {\n  display: none !important;\n}\n\n@media (max-width: 1024px) {\n  .resultado[_ngcontent-%COMP%]     app-grid .grid {\n    grid-template-columns: repeat(2, 1fr) !important;\n  }\n}\n@media (max-width: 600px) {\n  .resultado[_ngcontent-%COMP%]     app-grid .grid {\n    grid-template-columns: 1fr !important;\n  }\n}\n\n\n\n.content[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%]     app-solicitacao-dados, \n.content[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%]     app-orgaos, \n.content[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%]     app-noticias, \n.content[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%]     app-buscar-adicional {\n  display: block;\n  width: 100%;\n}\n\n@media (max-width: 767px) {\n  .content[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%] {\n    max-width: 39rem;\n    margin: 2.4rem auto;\n    padding: 0 1.6rem;\n    gap: 3rem;\n  }\n  .filter-tag[_ngcontent-%COMP%] {\n    white-space: normal;\n    word-break: break-word;\n    overflow-wrap: anywhere;\n    max-width: 100%;\n    flex-shrink: 1;\n  }\n  .section[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n    width: 100%;\n    max-width: 39rem;\n    height: auto;\n    margin-top: 3.2rem;\n    align-items: center;\n    text-align: center;\n  }\n  .header[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n    width: 100%;\n    height: auto;\n    line-height: 1.05;\n    font-size: 3.2rem;\n  }\n  .header[_ngcontent-%COMP%]   .subtitle[_ngcontent-%COMP%] {\n    font-size: 1.6rem;\n    line-height: 1.5;\n    color: #646464;\n  }\n  .resultado[_ngcontent-%COMP%] {\n    max-width: 39rem;\n    width: 100%;\n    margin: 0 auto;\n    padding: 0;\n  }\n  [_nghost-%COMP%]     app-grid, \n   [_nghost-%COMP%]     app-grid > * {\n    max-width: 100% !important;\n    width: 100% !important;\n  }\n  .resultados-filtros[_ngcontent-%COMP%] {\n    overflow-x: hidden;\n  }\n}\n@media (max-width: 1024px) {\n  .content[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%] {\n    margin-top: 6rem;\n    margin-bottom: 2rem;\n    padding-left: 2rem;\n    padding-right: 2rem;\n  }\n  .header[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n    font-size: clamp(3.2rem, 5vw, 5.2rem);\n  }\n  .produtos-section[_ngcontent-%COMP%]     app-grid .grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;\n  }\n}\n@media (max-width: 640px) {\n  .produtos-section[_ngcontent-%COMP%] {\n    padding: 2rem 1.4rem 2.4rem;\n  }\n  .produtos-section[_ngcontent-%COMP%]   .contador-resultados[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 2.2rem;\n  }\n  .produtos-section[_ngcontent-%COMP%]     app-grid .grid {\n    grid-template-columns: 1fr !important;\n  }\n}\n.produtos-section[_ngcontent-%COMP%] {\n  width: 100vw;\n  max-width: none;\n  margin-left: calc(50% - 50vw);\n  margin-right: calc(50% - 50vw);\n  background: linear-gradient(180deg, #03814F 0%, #013C25 100%);\n  padding: 8rem 3.2rem 8rem;\n  box-sizing: border-box;\n  border-radius: 0;\n  position: relative;\n}\n\n.produtos-section[_ngcontent-%COMP%]   .contador-resultados[_ngcontent-%COMP%] {\n  color: #fff;\n  margin-bottom: 2.4rem;\n}\n\n.produtos-section[_ngcontent-%COMP%]   .contador-resultados[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 0.8rem;\n  color: #fff;\n  font-size: 2.8rem;\n  font-weight: 700;\n  line-height: 1.2;\n}\n\n.produtos-section[_ngcontent-%COMP%]   .contador-resultados[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  width: 5rem;\n  height: 0.4rem;\n  background: #fff;\n  border-radius: 0.4rem;\n}\n\n.produtos-section[_ngcontent-%COMP%]   .contador-resultados[_ngcontent-%COMP%]   hr[_ngcontent-%COMP%] {\n  border: 0;\n  border-top: 1px solid #D8E1E9;\n  margin: 1.2rem 0 0;\n}\n\n.produtos-section[_ngcontent-%COMP%]     app-grid .grid {\n  gap: 2.2rem;\n}\n\n.produtos-section[_ngcontent-%COMP%]     .card-custom {\n  border-radius: 0.6rem;\n  overflow: hidden;\n  box-shadow: 0 0.8rem 2rem rgba(0, 0, 0, 0.08);\n}\n\n.resultados-filtros[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 124.8rem;\n  margin: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n\n.contador-resultados[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n  font-weight: 600;\n  color: #333;\n  text-align: left;\n  margin-bottom: 1rem;\n}\n\n.filtros-aplicados[_ngcontent-%COMP%] {\n  padding: 2rem;\n  border-radius: 0.8rem;\n  display: flex;\n  flex-direction: column;\n  gap: 1.5rem;\n}\n\n.filtros-linha[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 3rem;\n  flex-wrap: wrap;\n}\n\n.filtro-grupo[_ngcontent-%COMP%] {\n  background: #ebebeb;\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n\n.filtro-label[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 600;\n  color: #333;\n  white-space: nowrap;\n  margin-left: 1rem;\n}\n\n.filtro-tags[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.8rem;\n  flex-wrap: wrap;\n  align-items: center;\n}\n\n.filter-tag[_ngcontent-%COMP%] {\n  background: #d1d1d6;\n  color: #495057;\n  padding: 0.6rem 1rem;\n  border-radius: 2rem;\n  font-size: 1.3rem;\n  font-weight: 500;\n  display: inline-flex;\n  align-items: center;\n  gap: 1rem;\n  border: 1px solid #dee2e6;\n  width: auto;\n  position: relative;\n  overflow: visible;\n  white-space: nowrap;\n  margin-right: 1.5rem;\n  margin-left: 0.5rem;\n  flex-shrink: 0;\n}\n\n.remove-tag[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: #6c757d;\n  font-size: 1.8rem;\n  font-weight: bold;\n  cursor: pointer;\n  padding: 0;\n  margin: 0;\n  line-height: 1;\n  width: 1.8rem;\n  height: 1.8rem;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  transition: all 0.2s ease;\n  flex-shrink: 0;\n  position: relative;\n  margin-left: 0.5rem;\n}\n\n.remove-tag[_ngcontent-%COMP%]:hover {\n  background: #dc3545;\n  color: white;\n}\n\n@media (max-width: 767px) {\n  .resultados-filtros[_ngcontent-%COMP%] {\n    max-width: 39rem;\n    width: 100%;\n    margin: 0 auto;\n    padding: 0 1.6rem;\n  }\n  .filter-tag[_ngcontent-%COMP%] {\n    font-size: 1.2rem;\n    padding: 0.5rem 0.8rem;\n    width: auto;\n    max-width: 100%;\n    white-space: normal;\n    word-break: break-word;\n    flex-shrink: 1;\n    margin-right: 0.5rem;\n    margin-left: 0.3rem;\n  }\n  .contador-resultados[_ngcontent-%COMP%] {\n    font-size: 1.4rem;\n    text-align: center;\n    margin-bottom: 1.6rem;\n  }\n  .filtros-aplicados[_ngcontent-%COMP%] {\n    padding: 1.6rem;\n    gap: 1.2rem;\n  }\n  .filtros-linha[_ngcontent-%COMP%] {\n    flex-direction: column;\n    gap: 1.2rem;\n  }\n  .filtro-grupo[_ngcontent-%COMP%] {\n    width: 100%;\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 0.8rem;\n  }\n  .filtro-tags[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .filter-tag[_ngcontent-%COMP%] {\n    font-size: 1.2rem;\n    padding: 0.5rem 0.8rem;\n    width: auto;\n    margin-right: 1rem;\n    margin-left: 0.3rem;\n    flex-shrink: 0;\n  }\n  .remove-tag[_ngcontent-%COMP%] {\n    font-size: 1.6rem;\n    width: 1.6rem;\n    height: 1.6rem;\n    margin-left: 0.3rem;\n  }\n}\n@media (max-width: 1024px) {\n  .resultados-filtros[_ngcontent-%COMP%] {\n    width: 100%;\n    max-width: 100rem;\n    margin: 2rem auto;\n    padding: 0 2rem;\n  }\n  .filtros-linha[_ngcontent-%COMP%] {\n    gap: 2rem;\n  }\n  .filtro-grupo[_ngcontent-%COMP%] {\n    gap: 0.8rem;\n  }\n}\n.pagination-wrapper[_ngcontent-%COMP%] {\n  width: 100%;\n  margin: 4rem 0 0 0;\n}\n\n  .p-carousel-item {\n  flex: 0 0 auto !important;\n}\n\n  .p-carousel-items-container {\n  justify-content: flex-start !important;\n}\n\n.favoritos-section[_ngcontent-%COMP%]     .p-carousel-prev.p-disabled, \n.favoritos-section[_ngcontent-%COMP%]     .p-carousel-next.p-disabled {\n  visibility: hidden;\n  pointer-events: none;\n}\n\n.favoritos-section[_ngcontent-%COMP%]     .grid-footer {\n  display: none !important;\n}\n\n.favoritos-carousel[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 24px;\n  overflow-x: auto;\n  overflow-y: hidden;\n  padding-bottom: 12px;\n  scroll-behavior: smooth;\n}\n\n.favorito-card[_ngcontent-%COMP%] {\n  flex: 0 0 380px;\n}\n\n.pagination[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 0.8rem;\n}\n\n.pg-btn[_ngcontent-%COMP%] {\n  width: 4rem;\n  height: 4rem;\n  border: 1px solid #d1d5db;\n  background: #ffffff;\n  border-radius: 0.6rem;\n  cursor: pointer;\n  font-size: 1.6rem;\n  color: #374151;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: all 0.2s ease;\n}\n.pg-btn[_ngcontent-%COMP%]:hover:not([disabled]) {\n  background: #f9fafb;\n  border-color: #9ca3af;\n}\n.pg-btn[disabled][_ngcontent-%COMP%] {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n\n.pg-btn-produtos[_ngcontent-%COMP%] {\n  background: transparent;\n  color: #fff;\n}\n\n.pg-page[_ngcontent-%COMP%] {\n  width: 4rem;\n  height: 4rem;\n  border: 1px solid #d1d5db;\n  background: #ffffff;\n  border-radius: 0.6rem;\n  font-size: 1.6rem;\n  font-weight: 600;\n  cursor: pointer;\n  color: #374151;\n  transition: all 0.2s ease;\n}\n.pg-page[_ngcontent-%COMP%]:hover {\n  background: #f9fafb;\n  border-color: #9ca3af;\n}\n.pg-page.is-active[_ngcontent-%COMP%] {\n  background: #038e57;\n  border-color: #038e57;\n  color: #ffffff;\n}\n\n.pg-ellipsis[_ngcontent-%COMP%] {\n  color: #9ca3af;\n  font-size: 1.6rem;\n  padding: 0 0.4rem;\n}\n\n.aviso-pagina[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 124.8rem;\n  margin: 0 auto 1.6rem;\n  padding: 1.2rem 1.6rem;\n  border-radius: 0.8rem;\n  background: #f1f5f3;\n  color: #36434d;\n  font-size: 1.4rem;\n}\n\n.loading-catalogos[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 124.8rem;\n  min-height: 24rem;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 1.6rem;\n  margin: 0;\n  color: #02524a;\n  font-size: 1.6rem;\n  font-weight: 600;\n}\n\n[_nghost-%COMP%]     .loading-spinner {\n  width: 5rem;\n  height: 5rem;\n}\n\n@media (max-width: 767px) {\n  .loading-catalogos[_ngcontent-%COMP%] {\n    max-width: 39rem;\n    width: 100%;\n    min-height: 18rem;\n    margin: 0 auto;\n    padding: 0 1.6rem;\n    font-size: 1.4rem;\n  }\n}"]
    });
  }
}

/***/ },

/***/ 59925
/*!************************************************************************!*\
  !*** ./src/app/pages/portal/components/noticias/noticias.component.ts ***!
  \************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NoticiasComponent: () => (/* binding */ NoticiasComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _shared_components_grid_grid_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../shared/components/grid/grid.component */ 52239);
/* harmony import */ var _shared_components_card_noticia_card_noticia_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../shared/components/card-noticia/card-noticia.component */ 17735);



function NoticiasComponent_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "app-card-noticia", 11);
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("urlLogo", item_r1.urlLogo)("title", item_r1.title)("content", item_r1.content)("date", item_r1.date)("user", item_r1.user)("viewed", item_r1.viewed);
  }
}
class NoticiasComponent {
  constructor() {
    this.columns = 4;
    this.rows = 1;
    this.total = 4;
    this.noticiasView = [];
    this.items = [{
      urlLogo: 'assets/demo/images/base-cidadao.png',
      title: 'Cadastro Base do Cidadão e Cadastro Base Empresa',
      content: 'Fontes de dados únicas, íntegras e padronizadas para todos os órgãos do Estado de Goiás.'
      // date: "20/10/2023",
      // user: "Welvis",
      // viewed: "8 min",
    }, {
      urlLogo: 'assets/demo/images/novo-portal.png',
      title: 'Novo Portal de Dados Estadual',
      content: 'Ampliação da busca, filtros e acesso seguro às informações.'
    }, {
      urlLogo: 'assets/demo/images/padrao-corporativo.png',
      title: 'Padrão Corporativo para Painéis de BI',
      content: 'Diretrizes visuais, modelos reutilizáveis e uma base unificada de metadados para os painéis de BI, fortalecendo a governança e rastreabilidade das informações.'
    }, {
      urlLogo: 'assets/demo/images/tecnologias.png',
      title: 'Atualizações de Hardware e Software do Banco de Dados',
      content: 'Compliance com as práticas do fabricante Oracle, garantindo segurança e integridade dos dados.'
    }, {
      urlLogo: 'assets/demo/images/plataforma-ia.png',
      title: 'Plataforma de IA de Goiás',
      content: 'Arquitetura centralizada projetada para unificar o acesso a Grandes Modelos de Linguagem (LLMs).'
    }];
  }
  ngOnInit() {
    this.noticiasView = this.items.slice(0, 4);
  }
  verTodos() {
    this.noticiasView = this.items;
    this.total = this.items.length;
    this.rows = Math.max(1, Math.ceil(this.total / 4));
  }
  static {
    this.ɵfac = function NoticiasComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || NoticiasComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: NoticiasComponent,
      selectors: [["app-noticias"]],
      standalone: false,
      decls: 14,
      vars: 4,
      consts: [[1, "container"], [1, "container-noticias"], [1, "header"], [1, "section-title"], [1, "title"], [1, "info", 3, "click"], [1, "border-bottom"], [1, "subline"], [1, "line"], [1, "resultado"], [3, "columns", "rows", "items", "total"], [3, "urlLogo", "title", "content", "date", "user", "viewed"]],
      template: function NoticiasComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5, "Not\u00EDcias em Destaque");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function NoticiasComponent_Template_div_click_6_listener() {
            return ctx.verTodos();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](7, "Ver todas not\u00EDcias");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](8, "div", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](9, "div", 7)(10, "div", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "div", 9)(12, "app-grid", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](13, NoticiasComponent_ng_template_13_Template, 1, 6, "ng-template");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](12);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("columns", ctx.columns)("rows", ctx.rows)("items", ctx.noticiasView)("total", ctx.total);
        }
      },
      dependencies: [_shared_components_grid_grid_component__WEBPACK_IMPORTED_MODULE_1__.GridComponent, _shared_components_card_noticia_card_noticia_component__WEBPACK_IMPORTED_MODULE_2__.CardNoticiaComponent],
      styles: ["@charset \"UTF-8\";\n.container[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  gap: 1rem;\n}\n\n.container-noticias[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 124.8rem;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n}\n\n.container-noticias[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 4.9rem;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n}\n\n.container-noticias[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%] {\n  height: 4.9rem;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n\n.container-noticias[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  font-size: 2.4rem;\n  font-weight: 700;\n  color: #36434d;\n  line-height: 120%;\n}\n\n.container-noticias[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  font-size: 1.6rem;\n  font-weight: 400;\n  color: #36434d;\n  line-height: 120%;\n  cursor: pointer;\n}\n\n.container-noticias[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .border-bottom[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 0.4rem;\n  display: flex;\n  flex-direction: column;\n}\n\n.container-noticias[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .border-bottom[_ngcontent-%COMP%]   .subline[_ngcontent-%COMP%] {\n  width: 4.4rem;\n  height: 0.3rem;\n  background-color: #038e57;\n}\n\n.container-noticias[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .border-bottom[_ngcontent-%COMP%]   .line[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 0.1rem;\n  background-color: #d8e1e9;\n}\n\n.resultado[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 124.8rem;\n  margin-top: 4rem;\n  margin-bottom: 0;\n}\n\n\n\n\n\n[_nghost-%COMP%]     app-grid .grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 2rem;\n  justify-items: stretch; \n\n  align-items: stretch; \n\n}\n\n[_nghost-%COMP%]     app-grid .grid > * {\n  height: 100%; \n\n}\n\n[_nghost-%COMP%]     app-card-noticia {\n  width: 100%;\n  height: 100%; \n\n  display: block;\n}\n\n\n\n\n\n@media (max-width: 1024px) {\n  .container-noticias[_ngcontent-%COMP%] {\n    width: 100%;\n    max-width: 82.1rem;\n    margin: 0 auto;\n    padding: 0 2rem;\n  }\n  .container-noticias[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%], \n   .container-noticias[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .border-bottom[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .resultado[_ngcontent-%COMP%] {\n    width: 100%;\n    max-width: 82.1rem;\n    margin: 2rem auto 3rem auto;\n  }\n  [_nghost-%COMP%]     app-grid .grid {\n    grid-template-columns: repeat(2, 1fr) !important;\n    gap: 1.6rem !important;\n    justify-items: stretch !important;\n    align-items: stretch !important;\n  }\n  [_nghost-%COMP%]     app-card-noticia {\n    width: 100% !important;\n    height: 100% !important;\n    max-width: none !important;\n  }\n}\n\n\n\n\n@media (max-width: 767px) {\n  [_nghost-%COMP%]     app-grid .grid, \n   [_nghost-%COMP%]     app-grid .cards {\n    display: grid !important;\n    grid-template-columns: 1fr !important;\n    gap: 1.6rem !important;\n    justify-items: stretch !important;\n    align-items: stretch !important;\n    padding: 0 !important;\n  }\n  [_nghost-%COMP%]     app-grid .grid > *, \n   [_nghost-%COMP%]     app-grid .cards > * {\n    width: 100% !important;\n    height: 100% !important;\n    margin: 0 auto !important;\n  }\n  [_nghost-%COMP%]     app-card-noticia {\n    width: 100% !important;\n    height: 100% !important;\n    margin: 0 auto !important;\n  }\n  .container-noticias[_ngcontent-%COMP%] {\n    width: 100%;\n    max-width: 100%;\n    margin: 0 auto;\n    padding: 0 1.6rem;\n    gap: 2rem;\n  }\n  .container-noticias[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .container-noticias[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%] {\n    width: 100%;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 0.8rem;\n  }\n  .container-noticias[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n    font-size: clamp(18px, 4.4vw, 20px);\n    line-height: 1.35;\n    text-align: center;\n  }\n  .container-noticias[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%]   .info[_ngcontent-%COMP%] {\n    margin: 0 auto;\n  }\n  .container-noticias[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .border-bottom[_ngcontent-%COMP%] {\n    width: 100%;\n    position: relative;\n    justify-content: center;\n  }\n  .container-noticias[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .border-bottom[_ngcontent-%COMP%]   .line[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n\n\n\n\n@media (max-width: 480px) {\n  .container-noticias[_ngcontent-%COMP%] {\n    padding: 0 1rem;\n  }\n}"]
    });
  }
}

/***/ },

/***/ 71959
/*!********************************************************************!*\
  !*** ./src/app/pages/portal/components/orgaos/orgaos.component.ts ***!
  \********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OrgaosComponent: () => (/* binding */ OrgaosComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var src_app_modules_core_services_orgao_orgao_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/modules/core/services/orgao/orgao.service */ 46277);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var _shared_components_grid_grid_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../shared/components/grid/grid.component */ 52239);
/* harmony import */ var _shared_components_card_orgao_card_orgao_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../shared/components/card-orgao/card-orgao.component */ 34361);





function OrgaosComponent_div_8_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "app-card-orgao", 10);
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("urlLogo", item_r3.caminhoLogoTipo)("title", item_r3.nome)("description", item_r3.descUnidadeAdmCompl);
  }
}
function OrgaosComponent_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 8)(1, "app-grid", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("showMore", function OrgaosComponent_div_8_Template_app_grid_showMore_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r1.showMore($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](2, OrgaosComponent_div_8_ng_template_2_Template, 1, 3, "ng-template");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("columns", ctx_r1.columns)("rows", ctx_r1.rows)("items", ctx_r1.itemsView)("total", ctx_r1.total);
  }
}
class OrgaosComponent {
  constructor(orgaoService) {
    this.orgaoService = orgaoService;
    this.columns = 4;
    this.rows = 2;
    this.total = 12;
  }
  ngOnInit() {
    this.listarAcessados();
  }
  listarAcessados() {
    this.orgaoService.listarAcessados().subscribe(data => {
      this.items = data;
      this.total = this.items.length;
      this.itemsView = this.items.slice(0, this.rows * this.columns);
    }, error => {
      console.error('Error fetching more accessed órgãos', error);
    });
  }
  showMore(event) {
    this.rows++;
    this.itemsView = this.items.slice(0, this.rows * this.columns);
  }
  static {
    this.ɵfac = function OrgaosComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || OrgaosComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_modules_core_services_orgao_orgao_service__WEBPACK_IMPORTED_MODULE_1__.OrgaoService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: OrgaosComponent,
      selectors: [["app-orgaos"]],
      standalone: false,
      decls: 9,
      vars: 1,
      consts: [[1, "container"], [1, "container-orgaos"], [1, "header"], [1, "title"], [1, "border-bottom"], [1, "subline"], [1, "line"], ["class", "resultado", 4, "ngIf"], [1, "resultado"], [3, "showMore", "columns", "rows", "items", "total"], [3, "urlLogo", "title", "description"]],
      template: function OrgaosComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](4, "\u00D3rg\u00E3os mais acessados");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](6, "div", 5)(7, "div", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](8, OrgaosComponent_div_8_Template, 3, 4, "div", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.itemsView);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.NgIf, _shared_components_grid_grid_component__WEBPACK_IMPORTED_MODULE_3__.GridComponent, _shared_components_card_orgao_card_orgao_component__WEBPACK_IMPORTED_MODULE_4__.CardOrgaoComponent],
      styles: [".container[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  gap: 1rem;\n}\n\n.container-orgaos[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 124.8rem;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n}\n.container-orgaos[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 4.9rem;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n}\n.container-orgaos[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 700;\n  color: #36434d;\n  line-height: 120%;\n}\n.container-orgaos[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .border-bottom[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 0.4rem;\n  display: flex;\n  flex-direction: column;\n}\n.container-orgaos[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .border-bottom[_ngcontent-%COMP%]   .subline[_ngcontent-%COMP%] {\n  width: 4.4rem;\n  height: 0.3rem;\n  background-color: #038e57;\n}\n.container-orgaos[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .border-bottom[_ngcontent-%COMP%]   .line[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 0.1rem;\n  background-color: #d8e1e9;\n}\n\n.resultado[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 124.8rem;\n  margin-top: 2rem;\n  margin-bottom: 0;\n}\n\n[_nghost-%COMP%]     app-grid .grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 2rem;\n  justify-items: center;\n}\n\n[_nghost-%COMP%]     app-card-orgao {\n  width: 100%;\n  max-width: none;\n}\n\n@media (max-width: 1024px) {\n  .container-orgaos[_ngcontent-%COMP%] {\n    width: 100%;\n    max-width: 82.1rem;\n    margin: 0 auto;\n    padding: 0 2rem;\n  }\n  .container-orgaos[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .container-orgaos[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .border-bottom[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .resultado[_ngcontent-%COMP%] {\n    width: 100%;\n    max-width: 82.1rem;\n    margin: 2rem auto 3rem auto;\n  }\n  [_nghost-%COMP%]     app-grid .grid {\n    display: grid !important;\n    grid-template-columns: repeat(2, 1fr) !important;\n    gap: 1.6rem !important;\n    justify-items: center !important;\n    padding: 0;\n  }\n  [_nghost-%COMP%]     app-card-orgao {\n    width: 100% !important;\n    max-width: 35rem !important;\n  }\n}\n@media (max-width: 767px) {\n  .container-orgaos[_ngcontent-%COMP%] {\n    width: 100%;\n    max-width: 100%;\n    margin: 0 auto;\n    padding: 0 1.6rem;\n  }\n  .container-orgaos[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .container-orgaos[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n    font-size: 2rem;\n    line-height: 120%;\n    text-align: center;\n  }\n  .container-orgaos[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .border-bottom[_ngcontent-%COMP%] {\n    width: 100%;\n    display: flex;\n    justify-content: center;\n  }\n  .container-orgaos[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .border-bottom[_ngcontent-%COMP%]   .subline[_ngcontent-%COMP%] {\n    margin: 0 auto;\n  }\n  .resultado[_ngcontent-%COMP%] {\n    width: 100%;\n    max-width: 100%;\n    margin: 2rem auto 3rem auto;\n    padding: 0;\n  }\n  [_nghost-%COMP%]     app-grid .grid {\n    display: grid !important;\n    grid-template-columns: 1fr !important;\n    gap: 1.2rem !important;\n    justify-items: center !important;\n    padding: 0 !important;\n  }\n  [_nghost-%COMP%]     app-card-orgao {\n    width: 100% !important;\n    max-width: 32rem !important;\n    margin: 0 auto !important;\n  }\n  [_nghost-%COMP%]     app-card-orgao .card-custom {\n    margin: 0 auto;\n  }\n  .container-orgaos[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .border-bottom[_ngcontent-%COMP%]   .line[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n@media (max-width: 480px) {\n  .container-orgaos[_ngcontent-%COMP%] {\n    padding: 0 1rem;\n  }\n  [_nghost-%COMP%]     app-card-orgao {\n    max-width: 28rem !important;\n  }\n}"]
    });
  }
}

/***/ },

/***/ 82607
/*!**************************************************************************************!*\
  !*** ./src/app/pages/portal/components/produto-detalhe/produto-detalhe.component.ts ***!
  \**************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ProdutoDetalheComponent: () => (/* binding */ ProdutoDetalheComponent)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 18530);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 27468);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 7673);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 99437);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs */ 96354);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs */ 44668);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs */ 25558);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs */ 96697);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! rxjs */ 56977);
/* harmony import */ var src_app_modules_core_enums_perfil_enum__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! src/app/modules/core/enums/perfil.enum */ 42646);
/* harmony import */ var src_app_shared_utils_imagem_recurso_principal_util__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! src/app/shared/utils/imagem-recurso-principal.util */ 72441);
/* harmony import */ var src_app_shared_utils_data_atualizacao_util__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! src/app/shared/utils/data-atualizacao.util */ 50544);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/router */ 83087);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/router */ 49870);
/* harmony import */ var src_app_modules_core_services_produto_produto_service__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! src/app/modules/core/services/produto/produto.service */ 20601);
/* harmony import */ var src_app_modules_core_services_conjunto_dados_conjunto_dados_service__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! src/app/modules/core/services/conjunto-dados/conjunto-dados.service */ 34083);
/* harmony import */ var src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! src/app/modules/core/services/usuario/usuario.service */ 885);
/* harmony import */ var src_app_modules_core_services_departamento_departamento_service__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! src/app/modules/core/services/departamento/departamento.service */ 9079);
/* harmony import */ var src_app_modules_core_services_buscar_solicitacao_dados_buscar_solicitacao_dados__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! src/app/modules/core/services/buscar-solicitacao-dados/buscar-solicitacao-dados */ 22662);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var _shared_components_card_detalhe_usuario_card_detalhe_usuario_component__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../shared/components/card-detalhe-usuario/card-detalhe-usuario.component */ 64045);
/* harmony import */ var _shared_components_card_detalhe_orgao_card_detalhe_orgao_component__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../shared/components/card-detalhe-orgao/card-detalhe-orgao.component */ 4181);
/* harmony import */ var _shared_components_breadcrumbs_breadcrumbs_component__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../shared/components/breadcrumbs/breadcrumbs.component */ 14125);
/* harmony import */ var _shared_components_access_request_dialog_access_request_dialog_component__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../shared/components/access-request-dialog/access-request-dialog.component */ 28493);
/* harmony import */ var _shared_components_recurso_meta_recurso_meta_component__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../../../shared/components/recurso-meta/recurso-meta.component */ 62789);
/* harmony import */ var primeng_progressspinner__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! primeng/progressspinner */ 7515);
/* harmony import */ var _noticias_noticias_component__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../noticias/noticias.component */ 59925);



















const _c0 = () => [1, 2, 3];
const _c1 = a0 => ["/portal/produto", a0];
function ProdutoDetalheComponent_output_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "output", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](1, "p-progressSpinner", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](3, "Carregando produto...");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
  }
}
function ProdutoDetalheComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "div", 5)(1, "div", 6)(2, "div", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](3, "app-breadcrumbs", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](4, "div", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](5, "i", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](6, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](7, "Produto indispon\u00EDvel");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](8, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](9, "Este produto n\u00E3o existe ou n\u00E3o est\u00E1 dispon\u00EDvel para o seu perfil.");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](10, "a", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](11, "Voltar para a p\u00E1gina inicial");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("items", ctx_r0.breadcrumbItems);
  }
}
function ProdutoDetalheComponent_ng_container_2_div_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "div", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](1, "img", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]().ngIf;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("src", ctx_r0.logoCabecalho, _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵsanitizeUrl"])("alt", "Logo " + ((item_r2.orgao == null ? null : item_r2.orgao.nome) || item_r2.nomeProdutoColecao));
  }
}
function ProdutoDetalheComponent_ng_container_2_div_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "div", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](1, "img", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]().ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("src", item_r2.midiaCapa.url, _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵsanitizeUrl"])("alt", "Capa do produto " + item_r2.nomeProdutoColecao);
  }
}
function ProdutoDetalheComponent_ng_container_2_div_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "div", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](1, "img", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("src", ctx_r0.imagemCapaPadrao, _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵsanitizeUrl"]);
  }
}
function ProdutoDetalheComponent_ng_container_2_div_26_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](0, "div", 44);
  }
  if (rf & 2) {
    const item_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]().ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("innerHTML", item_r2.infoDescricao, _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵsanitizeHtml"]);
  }
}
function ProdutoDetalheComponent_ng_container_2_output_32_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "div", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](1, "div", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](2, "div", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](3, "div", 50)(4, "div", 51)(5, "div", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
  }
}
function ProdutoDetalheComponent_ng_container_2_output_32_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "output", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](1, ProdutoDetalheComponent_ng_container_2_output_32_div_1_Template, 6, 0, "div", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngForOf", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpureFunction0"](1, _c0));
  }
}
function ProdutoDetalheComponent_ng_container_2_p_33_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "p", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](1, " Nenhum conjunto de dados vinculado a este produto. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
}
function ProdutoDetalheComponent_ng_container_2_div_34_article_1_span_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "span", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](1, "i", 71);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const conjunto_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]().$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵclassProp"]("tipo-acesso--amplo", ctx_r0.isAmplo(conjunto_r4));
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngClass", ctx_r0.isAmplo(conjunto_r4) ? "pi-lock-open" : "pi-lock");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate1"](" ", conjunto_r4.tipoAcesso, " ");
  }
}
function ProdutoDetalheComponent_ng_container_2_div_34_article_1_span_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "span", 72);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](2, "uppercase");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const formato_r5 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](2, 1, formato_r5));
  }
}
function ProdutoDetalheComponent_ng_container_2_div_34_article_1_p_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "p", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const conjunto_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](conjunto_r4.orgao);
  }
}
function ProdutoDetalheComponent_ng_container_2_div_34_article_1_p_10_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const conjunto_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate2"]("", conjunto_r4.dataLabel, " ", conjunto_r4.data, "");
  }
}
function ProdutoDetalheComponent_ng_container_2_div_34_article_1_p_10_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](2, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](4, "titlecase");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const conjunto_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate1"](" ", conjunto_r4.data ? "- por" : "Por", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](4, 2, conjunto_r4.gestor));
  }
}
function ProdutoDetalheComponent_ng_container_2_div_34_article_1_p_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "p", 74);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](1, ProdutoDetalheComponent_ng_container_2_div_34_article_1_p_10_ng_container_1_Template, 2, 2, "ng-container", 2)(2, ProdutoDetalheComponent_ng_container_2_div_34_article_1_p_10_ng_container_2_Template, 5, 4, "ng-container", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const conjunto_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", conjunto_r4.data);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", conjunto_r4.gestor);
  }
}
function ProdutoDetalheComponent_ng_container_2_div_34_article_1_button_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "button", 75);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("click", function ProdutoDetalheComponent_ng_container_2_div_34_article_1_button_12_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r6);
      const conjunto_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]().$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](ctx_r0.abrirSolicitacao(conjunto_r4));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](1, " Solicitar Acesso ");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
}
function ProdutoDetalheComponent_ng_container_2_div_34_article_1_span_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "span", 76);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](1, "i", 77);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](2, " Solicita\u00E7\u00E3o em an\u00E1lise ");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
}
function ProdutoDetalheComponent_ng_container_2_div_34_article_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "article", 56)(1, "div", 57)(2, "img", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("error", function ProdutoDetalheComponent_ng_container_2_div_34_article_1_Template_img_error_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r3);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](ctx_r0.onImagemError($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](3, "div", 59)(4, "div", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](5, ProdutoDetalheComponent_ng_container_2_div_34_article_1_span_5_Template, 3, 4, "span", 61)(6, ProdutoDetalheComponent_ng_container_2_div_34_article_1_span_6_Template, 3, 3, "span", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](7, "h4", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](9, ProdutoDetalheComponent_ng_container_2_div_34_article_1_p_9_Template, 2, 1, "p", 64)(10, ProdutoDetalheComponent_ng_container_2_div_34_article_1_p_10_Template, 3, 2, "p", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](11, "div", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](12, ProdutoDetalheComponent_ng_container_2_div_34_article_1_button_12_Template, 2, 0, "button", 67)(13, ProdutoDetalheComponent_ng_container_2_div_34_article_1_span_13_Template, 3, 0, "span", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](14, "button", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("click", function ProdutoDetalheComponent_ng_container_2_div_34_article_1_Template_button_click_14_listener() {
      const conjunto_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r3).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](ctx_r0.verConjunto(conjunto_r4));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](15, " Ver Conjunto ");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const conjunto_r4 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("src", conjunto_r4.imagem, _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵsanitizeUrl"])("alt", conjunto_r4.nome);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", conjunto_r4.tipoAcesso);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngForOf", conjunto_r4.formatos);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](conjunto_r4.nome);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", conjunto_r4.orgao);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", conjunto_r4.data || conjunto_r4.gestor);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", ctx_r0.exibirSolicitarAcesso(conjunto_r4));
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", ctx_r0.solicitacaoEmAnalise(conjunto_r4));
  }
}
function ProdutoDetalheComponent_ng_container_2_div_34_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "div", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](1, ProdutoDetalheComponent_ng_container_2_div_34_article_1_Template, 16, 9, "article", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngForOf", ctx_r0.conjuntosPaginados)("ngForTrackBy", ctx_r0.trackById);
  }
}
function ProdutoDetalheComponent_ng_container_2_nav_35_ng_container_4_span_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "span", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](1, "\u2026");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
}
function ProdutoDetalheComponent_ng_container_2_nav_35_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](1, ProdutoDetalheComponent_ng_container_2_nav_35_ng_container_4_span_1_Template, 2, 0, "span", 83);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](2, "button", 84);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("click", function ProdutoDetalheComponent_ng_container_2_nav_35_ng_container_4_Template_button_click_2_listener() {
      const p_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r8).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](ctx_r0.irParaPagina(p_r9));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const p_r9 = ctx.$implicit;
    const i_r10 = ctx.index;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", i_r10 > 0 && p_r9 - ctx_r0.paginasVisiveis[i_r10 - 1] > 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵclassProp"]("is-active", p_r9 === ctx_r0.paginaConjuntos);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵattribute"]("aria-current", p_r9 === ctx_r0.paginaConjuntos ? "page" : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate1"](" ", p_r9, " ");
  }
}
function ProdutoDetalheComponent_ng_container_2_nav_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "nav", 78)(1, "div", 79)(2, "button", 80);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("click", function ProdutoDetalheComponent_ng_container_2_nav_35_Template_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r7);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](ctx_r0.irParaPagina(ctx_r0.paginaConjuntos - 1));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](3, " \u2039 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](4, ProdutoDetalheComponent_ng_container_2_nav_35_ng_container_4_Template, 4, 5, "ng-container", 81);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](5, "button", 82);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("click", function ProdutoDetalheComponent_ng_container_2_nav_35_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r7);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](ctx_r0.irParaPagina(ctx_r0.paginaConjuntos + 1));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](6, " \u203A ");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("disabled", ctx_r0.paginaConjuntos === 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngForOf", ctx_r0.paginasVisiveis);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("disabled", ctx_r0.paginaConjuntos === ctx_r0.totalPaginasConjuntos);
  }
}
function ProdutoDetalheComponent_ng_container_2_section_36_a_8_p_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "p", 99);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const sugestao_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](sugestao_r12.orgao);
  }
}
function ProdutoDetalheComponent_ng_container_2_section_36_a_8_p_7_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](1, " - por ");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](2, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const sugestao_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](sugestao_r12.autor);
  }
}
function ProdutoDetalheComponent_ng_container_2_section_36_a_8_p_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "p", 100);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](2, ProdutoDetalheComponent_ng_container_2_section_36_a_8_p_7_ng_container_2_Template, 4, 1, "ng-container", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const sugestao_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate1"](" Criado em ", sugestao_r12.data, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", sugestao_r12.autor);
  }
}
function ProdutoDetalheComponent_ng_container_2_section_36_a_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "a", 94)(1, "div", 95)(2, "img", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("error", function ProdutoDetalheComponent_ng_container_2_section_36_a_8_Template_img_error_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r11);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](ctx_r0.onImagemError($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](3, "div", 96)(4, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](6, ProdutoDetalheComponent_ng_container_2_section_36_a_8_p_6_Template, 2, 1, "p", 97)(7, ProdutoDetalheComponent_ng_container_2_section_36_a_8_p_7_Template, 3, 2, "p", 98);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const sugestao_r12 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpureFunction1"](6, _c1, sugestao_r12.id));
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("src", sugestao_r12.imagem, _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵsanitizeUrl"])("alt", sugestao_r12.nome);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](sugestao_r12.nome);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", sugestao_r12.orgao);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", sugestao_r12.data);
  }
}
function ProdutoDetalheComponent_ng_container_2_section_36_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "section", 86)(1, "div", 87)(2, "h2", 88);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](3, "Voc\u00EA tamb\u00E9m pode gostar");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](4, "div", 89);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](5, "div", 90)(6, "div", 91);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](7, "div", 92);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](8, ProdutoDetalheComponent_ng_container_2_section_36_a_8_Template, 8, 8, "a", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngForOf", ctx_r0.sugestoes)("ngForTrackBy", ctx_r0.trackById);
  }
}
function ProdutoDetalheComponent_ng_container_2_app_access_request_dialog_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "app-access-request-dialog", 101);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("visibleChange", function ProdutoDetalheComponent_ng_container_2_app_access_request_dialog_38_Template_app_access_request_dialog_visibleChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r13);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](ctx_r0.onSolicitacaoVisivel($event));
    })("submitRequest", function ProdutoDetalheComponent_ng_container_2_app_access_request_dialog_38_Template_app_access_request_dialog_submitRequest_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r13);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](ctx_r0.onSolicitacaoEnviada());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("visible", ctx_r0.solicitacaoVisivel)("dataset", ctx_r0.solicitacao.dataset)("orgao", ctx_r0.solicitacao.orgao)("camposFormulario", ctx_r0.solicitacao.camposFormulario)("solicitanteNome", ctx_r0.solicitanteNome)("solicitanteSobrenome", ctx_r0.solicitanteSobrenome)("idConjuntoDado", ctx_r0.solicitacao.idConjuntoDado)("idOrgao", ctx_r0.solicitacao.idOrgao)("isEncarregado", ctx_r0.solicitacao.isEncarregado);
  }
}
function ProdutoDetalheComponent_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](1, "header", 12)(2, "div", 13)(3, "div", 14)(4, "span", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](6, "h1", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](8, ProdutoDetalheComponent_ng_container_2_div_8_Template, 2, 2, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](9, ProdutoDetalheComponent_ng_container_2_div_9_Template, 2, 2, "div", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](10, ProdutoDetalheComponent_ng_container_2_div_10_Template, 2, 1, "div", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](11, "div", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](12, "div", 5)(13, "div", 6)(14, "div", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](15, "app-breadcrumbs", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](16, "div", 21)(17, "aside", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](18, "app-card-detalhe-usuario", 23)(19, "app-card-detalhe-orgao", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](20, "main", 25)(21, "div", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](22, "app-recurso-meta", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](23, "div", 28)(24, "h2", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](25);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](26, ProdutoDetalheComponent_ng_container_2_div_26_Template, 1, 1, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](27, "section", 31)(28, "h3", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](29, " Conjuntos de Dados ");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](30, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](31);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](32, ProdutoDetalheComponent_ng_container_2_output_32_Template, 2, 2, "output", 33)(33, ProdutoDetalheComponent_ng_container_2_p_33_Template, 2, 0, "p", 34)(34, ProdutoDetalheComponent_ng_container_2_div_34_Template, 2, 2, "div", 35)(35, ProdutoDetalheComponent_ng_container_2_nav_35_Template, 7, 3, "nav", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](36, ProdutoDetalheComponent_ng_container_2_section_36_Template, 9, 2, "section", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](37, "app-noticias");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](38, ProdutoDetalheComponent_ng_container_2_app_access_request_dialog_38_Template, 1, 9, "app-access-request-dialog", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const item_r2 = ctx.ngIf;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵstyleProp"]("color", ctx_r0.corTextoCabecalho);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵclassProp"]("cabecalho--com-capa", !!(item_r2.midiaCapa == null ? null : item_r2.midiaCapa.url));
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"]((item_r2.orgao == null ? null : item_r2.orgao.sigla) || (item_r2.orgao == null ? null : item_r2.orgao.nome));
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](item_r2.nomeProdutoColecao);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", ctx_r0.logoCabecalho);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", item_r2.midiaCapa == null ? null : item_r2.midiaCapa.url);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", !(item_r2.midiaCapa == null ? null : item_r2.midiaCapa.url));
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("items", ctx_r0.breadcrumbItems);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("info", "Gestor do Produto")("titulo", ctx_r0.gestorNome)("descricaoCargo", ctx_r0.gestorCargo)("urlLogo", ctx_r0.gestorFoto);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("info", "Disponibilizado por")("titulo", (item_r2.orgao == null ? null : item_r2.orgao.nome) || (item_r2.orgao == null ? null : item_r2.orgao.sigla) || "\u2014")("urlLogo", ctx_r0.logoOrgao)("items", ctx_r0.itensOrgao)("permission", true)("exibirAcoes", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("publishedAt", ctx_r0.dataPublicacao);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](item_r2.nomeProdutoColecao);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", item_r2.infoDescricao);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate1"]("(", ctx_r0.totalConjuntos, ")");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", ctx_r0.carregandoConjuntos);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", !ctx_r0.carregandoConjuntos && !ctx_r0.totalConjuntos);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", !ctx_r0.carregandoConjuntos && ctx_r0.conjuntosPaginados.length);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", ctx_r0.totalConjuntos > ctx_r0.pageSize);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", ctx_r0.sugestoes.length);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", ctx_r0.solicitacao);
  }
}
const COR_PADRAO = '#038e57';
const IMAGEM_CONJUNTO_PADRAO = 'assets/images/imagem-padrao.png';
const IMAGEM_FALLBACK = 'assets/images/padrao-catalogo.svg';
const LOGOTIPO_PADRAO = 'assets/images/produto-logotipo-padrao.png';
const CLASSIFICACAO_AMPLO = 1;
const CLASSIFICACAO_ESPECIFICO = 4;
const CLASSIFICACOES = {
  1: 'Amplo',
  2: 'Institucional',
  3: 'Institucional - Dados Pessoais',
  4: 'Específico'
};
class ProdutoDetalheComponent {
  get produtoPersonalizado() {
    return this.corPersonalizada;
  }
  get corProdutoVar() {
    return this.corProduto;
  }
  constructor(route, router, produtoService, conjuntoDadosService, usuarioService, departamentoService, buscarSolicitacaoDadosService) {
    this.route = route;
    this.router = router;
    this.produtoService = produtoService;
    this.conjuntoDadosService = conjuntoDadosService;
    this.usuarioService = usuarioService;
    this.departamentoService = departamentoService;
    this.buscarSolicitacaoDadosService = buscarSolicitacaoDadosService;
    this.pageSize = 5;
    this.imagemPadraoOrgao = 'assets/images/padrao-orgao.png';
    this.imagemCapaPadrao = 'assets/images/produto-padrao.png';
    this.idProduto = null;
    this.produto = null;
    this.isLoading = true;
    this.indisponivel = false;
    this.corProduto = COR_PADRAO;
    this.corPersonalizada = false;
    this.corTextoCabecalho = '#ffffff';
    this.logoCabecalho = '';
    this.logoOrgao = '';
    this.breadcrumbItems = [];
    this.gestorNome = '—';
    this.gestorCargo = null;
    this.gestorFoto = '';
    this.itensOrgao = [];
    /** Cards da página atual (o detalhe de cada conjunto é buscado só quando a página é exibida) */
    this.conjuntosPaginados = [];
    this.carregandoConjuntos = false;
    this.paginaConjuntos = 1;
    this.vinculosOrdenados = [];
    this.cacheConjuntos = new Map();
    this.cancelarPagina$ = new rxjs__WEBPACK_IMPORTED_MODULE_0__.Subject();
    this.sugestoes = [];
    this.solicitacao = null;
    this.solicitacaoVisivel = false;
    this.solicitanteNome = '';
    this.solicitanteSobrenome = '';
    this.usuarioLogado = null;
    this.solicitacoesEmAnalise = new Set();
    this.catalogoBasico$ = null;
    this.destroy$ = new rxjs__WEBPACK_IMPORTED_MODULE_0__.Subject();
    this.cancelarCarga$ = new rxjs__WEBPACK_IMPORTED_MODULE_0__.Subject();
  }
  ngOnInit() {
    this.route.paramMap.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_8__.takeUntil)(this.destroy$)).subscribe(params => {
      const id = Number(params.get('id'));
      this.idProduto = Number.isInteger(id) && id > 0 ? id : null;
      this.carregar();
    });
  }
  ngOnDestroy() {
    this.cancelarPagina$.next();
    this.cancelarPagina$.complete();
    this.cancelarCarga$.next();
    this.cancelarCarga$.complete();
    this.destroy$.next();
    this.destroy$.complete();
  }
  get isAdmin() {
    return Number(this.usuarioLogado?.infoPerfil) === src_app_modules_core_enums_perfil_enum__WEBPACK_IMPORTED_MODULE_9__.PerfilUsuario.ADMINISTRADOR;
  }
  get totalConjuntos() {
    return this.vinculosOrdenados.length;
  }
  get totalPaginasConjuntos() {
    return Math.max(1, Math.ceil(this.totalConjuntos / this.pageSize));
  }
  get paginasVisiveis() {
    const total = this.totalPaginasConjuntos;
    const atual = this.paginaConjuntos;
    if (total <= 5) {
      return Array.from({
        length: total
      }, (_, i) => i + 1);
    }
    return Array.from(new Set([1, total, atual - 1, atual, atual + 1])).filter(p => p >= 1 && p <= total).sort((a, b) => a - b);
  }
  get dataPublicacao() {
    return this.paraData(this.produto?.dataCriacaoProduto ?? null);
  }
  irParaPagina(pagina) {
    const destino = Math.min(this.totalPaginasConjuntos, Math.max(1, pagina));
    if (destino === this.paginaConjuntos && this.conjuntosPaginados.length) {
      return;
    }
    this.paginaConjuntos = destino;
    this.carregarPaginaConjuntos();
  }
  carregar() {
    this.cancelarCarga$.next();
    this.resetarEstado();
    if (this.idProduto === null) {
      this.finalizarIndisponivel();
      return;
    }
    (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.forkJoin)({
      usuario: this.usuarioService.getUsuario().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_3__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.of)(null))),
      produto: this.produtoService.detalhar(this.idProduto).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_3__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.of)(null)))
    }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_8__.takeUntil)(this.cancelarCarga$)).subscribe(({
      usuario,
      produto
    }) => {
      this.usuarioLogado = usuario;
      this.definirSolicitante(usuario?.nome);
      if (!produto || !this.podeVisualizar(produto, usuario)) {
        this.finalizarIndisponivel();
        return;
      }
      this.produto = produto;
      this.aplicarCabecalho(produto);
      this.isLoading = false;
      this.carregarGestor(produto);
      this.carregarOrgao(produto);
      this.carregarSolicitacoesEmAnalise();
      this.carregarConjuntos(produto.conjuntosDados ?? []);
      this.carregarSugestoes(produto);
    });
  }
  resetarEstado() {
    this.isLoading = true;
    this.indisponivel = false;
    this.produto = null;
    this.cancelarPagina$.next();
    this.vinculosOrdenados = [];
    this.cacheConjuntos.clear();
    this.conjuntosPaginados = [];
    this.carregandoConjuntos = false;
    this.catalogoBasico$ = null;
    this.sugestoes = [];
    this.paginaConjuntos = 1;
    this.corProduto = COR_PADRAO;
    this.corPersonalizada = false;
    this.corTextoCabecalho = '#ffffff';
    this.logoCabecalho = '';
    this.logoOrgao = '';
    this.gestorNome = '—';
    this.gestorCargo = null;
    this.gestorFoto = '';
    this.itensOrgao = [];
    this.solicitacao = null;
    this.solicitacaoVisivel = false;
  }
  finalizarIndisponivel() {
    this.isLoading = false;
    this.indisponivel = true;
    this.breadcrumbItems = [{
      label: 'Produtos'
    }, {
      label: 'Produto indisponível'
    }];
  }
  podeVisualizar(produto, usuario) {
    const status = String(produto.statPublicacao ?? '').toUpperCase();
    if (status === 'PUBLICADO') {
      return true;
    }
    if (status !== 'PRIVADO' || !usuario) {
      return false;
    }
    const perfil = Number(usuario.infoPerfil);
    if (perfil === src_app_modules_core_enums_perfil_enum__WEBPACK_IMPORTED_MODULE_9__.PerfilUsuario.ADMINISTRADOR) {
      return true;
    }
    if (perfil !== src_app_modules_core_enums_perfil_enum__WEBPACK_IMPORTED_MODULE_9__.PerfilUsuario.GESTOR_DE_PRODUTO) {
      return false;
    }
    const cpfUsuario = this.somenteDigitos(usuario.cpf);
    return [produto.usuarioMantenedor, produto.usuarioCriador].some(responsavel => !!responsavel && (responsavel.id != null && responsavel.id === usuario.id || !!cpfUsuario && this.somenteDigitos(responsavel.cpf) === cpfUsuario));
  }
  aplicarCabecalho(produto) {
    const cor = (produto.infoCor ?? '').replace('#', '').trim();
    const corValida = /^[0-9a-fA-F]{6}$/.test(cor) && cor.toUpperCase() !== 'FFFFFF';
    this.corProduto = corValida ? `#${cor}` : COR_PADRAO;
    this.corPersonalizada = corValida;
    this.corTextoCabecalho = this.corTextoContraste(this.corProduto);
    this.logoCabecalho = produto.midiaLogotipo?.url?.trim() || LOGOTIPO_PADRAO;
    const orgao = produto.orgao?.nome || produto.orgao?.sigla || 'Órgão';
    this.breadcrumbItems = [{
      label: orgao
    }, {
      label: produto.nomeProdutoColecao
    }];
    this.itensOrgao = [{
      label: 'Atualizado em:',
      value: this.formatarData((0,src_app_shared_utils_data_atualizacao_util__WEBPACK_IMPORTED_MODULE_11__.dataAtualizacaoEfetiva)(produto.dataAtualizacaoProduto, produto.dataCriacaoProduto)) || 'Sem atualização'
    }];
  }
  carregarGestor(produto) {
    const gestor = produto.usuarioMantenedor ?? produto.usuarioCriador;
    this.gestorNome = this.primeiroESegundoNome(gestor?.nome) || '—';
    // Se o detalhe do produto já trouxer foto/cargo do mantenedor, usa direto
    this.gestorFoto = gestor?.caminhoFoto ?? '';
    this.gestorCargo = gestor?.descricaoCargo ?? null;
    const cpfGestor = this.somenteDigitos(gestor?.cpf);
    const usuario = this.usuarioLogado;
    if (cpfGestor.length !== 11 || !usuario || this.somenteDigitos(usuario.cpf) !== cpfGestor) {
      return;
    }
    this.gestorFoto = usuario.caminhoFoto || this.gestorFoto;
    this.gestorCargo = usuario.descricaoCargo || this.gestorCargo;
  }
  carregarOrgao(produto) {
    const idOrgao = produto.orgao?.id;
    if (!idOrgao) {
      return;
    }
    this.departamentoService.listarDepartamento().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_7__.take)(1), (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.of)([])), (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.takeUntil)(this.cancelarCarga$)).subscribe(departamentos => {
      const departamento = (departamentos ?? []).find(d => d.id === idOrgao);
      this.logoOrgao = departamento?.caminhoLogoTipo ?? '';
      if (!this.logoCabecalho) {
        this.logoCabecalho = this.logoOrgao;
      }
    });
  }
  carregarSolicitacoesEmAnalise() {
    this.buscarSolicitacaoDadosService.obterSolicitacoesPorStatus('EM_ANALISE').pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_7__.take)(1), (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.of)(null)), (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.takeUntil)(this.cancelarCarga$)).subscribe(resposta => {
      this.solicitacoesEmAnalise.clear();
      (resposta?.solicitacoes ?? []).forEach(s => {
        if (s?.idConjuntoDado != null) {
          this.solicitacoesEmAnalise.add(Number(s.idConjuntoDado));
        }
      });
    });
  }
  carregarConjuntos(vinculados) {
    this.vinculosOrdenados = [...vinculados].sort((a, b) => (a.numeroOrdem ?? 0) - (b.numeroOrdem ?? 0));
    this.paginaConjuntos = 1;
    this.carregarPaginaConjuntos();
  }
  /** Busca o detalhe apenas dos conjuntos da página atual (até pageSize, em paralelo) e guarda em cache. */
  carregarPaginaConjuntos() {
    this.cancelarPagina$.next();
    const inicio = (this.paginaConjuntos - 1) * this.pageSize;
    const vinculosPagina = this.vinculosOrdenados.slice(inicio, inicio + this.pageSize);
    const pendentes = vinculosPagina.filter(vinculo => !this.cacheConjuntos.has(vinculo.id));
    const montarPagina = () => vinculosPagina.map(vinculo => this.cacheConjuntos.get(vinculo.id)).filter(card => !!card);
    if (!pendentes.length) {
      this.conjuntosPaginados = montarPagina();
      this.carregandoConjuntos = false;
      return;
    }
    this.carregandoConjuntos = true;
    (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.forkJoin)(pendentes.map(vinculo => this.carregarConjunto(vinculo))).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_8__.takeUntil)(this.cancelarPagina$), (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.takeUntil)(this.cancelarCarga$)).subscribe(cards => {
      cards.forEach(card => this.cacheConjuntos.set(card.id, card));
      this.conjuntosPaginados = montarPagina();
      this.carregandoConjuntos = false;
    });
  }
  carregarConjunto(vinculo) {
    return this.conjuntoDadosService.buscarDetalhes(String(vinculo.id)).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.map)(detalhe => this.mapearConjunto(vinculo, detalhe)), (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.catchError)(() => this.obterCatalogoBasico().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.map)(catalogo => {
      const basico = catalogo.find(item => String(item?.id) === String(vinculo.id)) ?? null;
      return this.mapearConjuntoBasico(vinculo, basico);
    }), (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.of)(this.mapearConjuntoBasico(vinculo, null))))));
  }
  obterCatalogoBasico() {
    if (!this.catalogoBasico$) {
      this.catalogoBasico$ = this.conjuntoDadosService.listarCatalogoBasico().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_5__.shareReplay)(1));
    }
    return this.catalogoBasico$;
  }
  mapearConjunto(vinculo, detalhe) {
    const classificacaoId = detalhe.statClassificacao?.id ?? null;
    const formatos = Array.from(new Set((detalhe.recursos ?? []).map(recurso => recurso.tipoTecnologia?.nome?.trim()).filter(formato => !!formato)));
    return {
      id: vinculo.id,
      nome: detalhe.infoTitulo || detalhe.infoNome || vinculo.titulo || vinculo.nome,
      imagem: detalhe.infoUrl?.trim() || (0,src_app_shared_utils_imagem_recurso_principal_util__WEBPACK_IMPORTED_MODULE_10__.obterImagemRecursoPrincipal)(detalhe.recursos),
      orgao: detalhe.orgaoMantenedor?.nome?.trim() || vinculo.nomeOrgao || detalhe.organizacaoAdministrativa?.nome || '',
      idOrgao: detalhe.departamento?.id ?? vinculo.idOrgao ?? null,
      classificacaoId,
      tipoAcesso: detalhe.statClassificacao?.descricao || (classificacaoId ? CLASSIFICACOES[classificacaoId] : '') || '',
      formatos,
      ...this.rotuloData(detalhe.dataAtualizacao, detalhe.dataCriacao),
      gestor: detalhe.nomeGestorDado || detalhe.usuario?.nome || '',
      usuarioTemAcesso: !!detalhe.usuarioTemAcesso,
      camposFormulario: detalhe.camposFormulario ?? []
    };
  }
  mapearConjuntoBasico(vinculo, basico) {
    const classificacaoId = basico?.classificacao != null ? Number(basico.classificacao) : null;
    return {
      id: vinculo.id,
      nome: basico?.infoTitulo || basico?.nombre || vinculo.titulo || vinculo.nome,
      imagem: basico?.infoUrl?.trim?.() || basico?.imagemUrl?.trim?.() || IMAGEM_CONJUNTO_PADRAO,
      orgao: vinculo.nomeOrgao || basico?.nomeOrganizacao || '',
      idOrgao: vinculo.idOrgao ?? null,
      classificacaoId,
      tipoAcesso: classificacaoId ? CLASSIFICACOES[classificacaoId] ?? '' : '',
      formatos: [],
      ...this.rotuloData(basico?.dataAtualizacao, basico?.dataCriacao),
      gestor: basico?.nomeGestorDado || basico?.nomeCriador || basico?.nomeUsuario || '',
      usuarioTemAcesso: false,
      camposFormulario: []
    };
  }
  rotuloData(atualizacao, criacao) {
    if (atualizacao) {
      return {
        dataLabel: 'Atualizado em',
        data: this.formatarData(atualizacao)
      };
    }
    if (criacao) {
      return {
        dataLabel: 'Criado em',
        data: this.formatarData(criacao)
      };
    }
    return {
      dataLabel: '',
      data: ''
    };
  }
  carregarSugestoes(produto) {
    const idOrgao = produto.orgao?.id;
    if (!idOrgao) {
      return;
    }
    this.produtoService.listarProdutosConjuntoDado(0, 100, undefined, idOrgao).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.map)(pagina => [...new Set((pagina?.content ?? []).map(item => item.idProdutoColecao).filter(id => Number.isInteger(id) && id > 0 && id !== produto.id))]), (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.switchMap)(ids => ids.length ? (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.forkJoin)(ids.slice(0, 9).map(id => this.produtoService.detalhar(id).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_3__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.of)(null))))) : (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.of)([])), (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.of)([])), (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.takeUntil)(this.cancelarCarga$)).subscribe(detalhes => {
      this.sugestoes = detalhes.filter(d => !!d && d.orgao?.id === idOrgao && this.podeVisualizar(d, this.usuarioLogado)).slice(0, 3).map(d => ({
        id: d.id,
        nome: d.nomeProdutoColecao,
        imagem: d.midiaCapa?.url || d.midiaLogotipo?.url || IMAGEM_CONJUNTO_PADRAO,
        orgao: d.orgao?.sigla || d.orgao?.nome || '',
        data: this.formatarData(d.dataCriacaoProduto),
        autor: this.primeiroESegundoNome(d.usuarioMantenedor?.nome || d.usuarioCriador?.nome)
      }));
    });
  }
  exibirSolicitarAcesso(conjunto) {
    return conjunto.classificacaoId !== CLASSIFICACAO_AMPLO && !conjunto.usuarioTemAcesso && !this.isAdmin && !this.solicitacoesEmAnalise.has(conjunto.id);
  }
  solicitacaoEmAnalise(conjunto) {
    return this.solicitacoesEmAnalise.has(conjunto.id) && !conjunto.usuarioTemAcesso;
  }
  isAmplo(conjunto) {
    return conjunto.classificacaoId === CLASSIFICACAO_AMPLO;
  }
  abrirSolicitacao(conjunto) {
    this.solicitacao = {
      idConjuntoDado: conjunto.id,
      idOrgao: conjunto.idOrgao,
      dataset: conjunto.nome,
      orgao: this.usuarioLogado?.nomeOrgao || conjunto.orgao,
      camposFormulario: conjunto.camposFormulario,
      isEncarregado: conjunto.classificacaoId === CLASSIFICACAO_ESPECIFICO
    };
    this.solicitacaoVisivel = true;
  }
  onSolicitacaoVisivel(visivel) {
    this.solicitacaoVisivel = visivel;
    if (!visivel) {
      this.solicitacao = null;
    }
  }
  onSolicitacaoEnviada() {
    if (this.solicitacao) {
      this.solicitacoesEmAnalise.add(this.solicitacao.idConjuntoDado);
    }
    this.solicitacaoVisivel = false;
    this.solicitacao = null;
  }
  verConjunto(conjunto) {
    this.router.navigate(['/portal/dado', conjunto.id]);
  }
  onImagemError(event) {
    const img = event.target;
    if (!img.src.includes(IMAGEM_CONJUNTO_PADRAO)) {
      img.src = IMAGEM_CONJUNTO_PADRAO;
    } else {
      img.src = IMAGEM_FALLBACK;
      img.onerror = null;
    }
  }
  trackById(_index, item) {
    return item.id;
  }
  definirSolicitante(nomeCompleto) {
    const nome = (nomeCompleto ?? '').trim();
    if (!nome || !/[a-zA-ZÀ-ÿ]/.test(nome)) {
      return;
    }
    const [primeiro, ...resto] = nome.split(/\s+/);
    this.solicitanteNome = primeiro;
    this.solicitanteSobrenome = resto.join(' ');
  }
  primeiroESegundoNome(nome) {
    return (nome ?? '').trim().split(/\s+/).filter(parte => !!parte).slice(0, 2).map(parte => parte.charAt(0).toUpperCase() + parte.slice(1).toLowerCase()).join(' ');
  }
  somenteDigitos(valor) {
    return (valor ?? '').replace(/\D/g, '');
  }
  corTextoContraste(hex) {
    const valor = hex.replace('#', '');
    const [r, g, b] = [0, 2, 4].map(i => parseInt(valor.substring(i, i + 2), 16) / 255);
    const luminancia = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return luminancia > 0.6 ? '#18181b' : '#ffffff';
  }
  paraData(valor) {
    if (!valor) {
      return null;
    }
    const partes = valor.substring(0, 10).split(/[-/]/);
    if (partes.length === 3) {
      const [a, b, c] = partes.map(Number);
      const dataConvertida = partes[0].length === 4 ? new Date(a, b - 1, c) : new Date(c, b - 1, a);
      if (!isNaN(dataConvertida.getTime())) {
        return dataConvertida;
      }
    }
    const data = new Date(valor);
    return isNaN(data.getTime()) ? null : data;
  }
  formatarData(valor) {
    const data = this.paraData(valor ?? null);
    if (!data) {
      return '';
    }
    const dia = String(data.getDate()).padStart(2, '0');
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    return `${dia}/${mes}/${data.getFullYear()}`;
  }
  static {
    this.ɵfac = function ProdutoDetalheComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ProdutoDetalheComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_13__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_13__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdirectiveInject"](src_app_modules_core_services_produto_produto_service__WEBPACK_IMPORTED_MODULE_15__.ProdutoService), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdirectiveInject"](src_app_modules_core_services_conjunto_dados_conjunto_dados_service__WEBPACK_IMPORTED_MODULE_16__.ConjuntoDadosService), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdirectiveInject"](src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_17__.UsuarioService), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdirectiveInject"](src_app_modules_core_services_departamento_departamento_service__WEBPACK_IMPORTED_MODULE_18__.DepartamentoService), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdirectiveInject"](src_app_modules_core_services_buscar_solicitacao_dados_buscar_solicitacao_dados__WEBPACK_IMPORTED_MODULE_19__.BuscarSolicitacaoDadosService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdefineComponent"]({
      type: ProdutoDetalheComponent,
      selectors: [["app-produto-detalhe"]],
      hostVars: 4,
      hostBindings: function ProdutoDetalheComponent_HostBindings(rf, ctx) {
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵstyleProp"]("--cor-produto", ctx.corProdutoVar);
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵclassProp"]("produto-personalizado", ctx.produtoPersonalizado);
        }
      },
      standalone: false,
      decls: 3,
      vars: 3,
      consts: [["class", "estado-carregando", "aria-live", "polite", 4, "ngIf"], ["class", "content", 4, "ngIf"], [4, "ngIf"], ["aria-live", "polite", 1, "estado-carregando"], ["strokeWidth", "4", "styleClass", "w-6rem h-6rem", "animationDuration", ".8s"], [1, "content"], [1, "section"], [1, "breadcrumb-row"], [3, "items"], ["role", "alert", 1, "estado-indisponivel"], ["aria-hidden", "true", 1, "pi", "pi-lock"], ["routerLink", "/portal/home", 1, "btn-voltar"], [1, "cabecalho"], [1, "cabecalho__conteudo"], [1, "cabecalho__textos"], [1, "cabecalho__orgao"], [1, "cabecalho__titulo"], ["class", "cabecalho__logo", 4, "ngIf"], ["class", "cabecalho__banner", 4, "ngIf"], ["class", "capa-padrao", 4, "ngIf"], ["aria-hidden", "true", 1, "capa-padrao__divisor"], [1, "main-content"], [1, "left-column"], [3, "info", "titulo", "descricaoCargo", "urlLogo"], [3, "info", "titulo", "urlLogo", "items", "permission", "exibirAcoes"], [1, "right-column"], [1, "meta"], [3, "publishedAt"], [1, "informacao", "texto-quebra"], [1, "titulo"], ["class", "descricao texto-quebra", 3, "innerHTML", 4, "ngIf"], ["aria-labelledby", "titulo-conjuntos", 1, "informacao"], ["id", "titulo-conjuntos", 1, "subtitulo"], ["class", "conjuntos-carregando", "aria-live", "polite", 4, "ngIf"], ["class", "sem-conjuntos", 4, "ngIf"], ["class", "conjuntos-lista", 4, "ngIf"], ["class", "pagination-wrapper", "aria-label", "Pagina\u00E7\u00E3o dos conjuntos de dados", 4, "ngIf"], ["class", "sugestoes", "aria-labelledby", "titulo-sugestoes", 4, "ngIf"], [3, "visible", "dataset", "orgao", "camposFormulario", "solicitanteNome", "solicitanteSobrenome", "idConjuntoDado", "idOrgao", "isEncarregado", "visibleChange", "submitRequest", 4, "ngIf"], [1, "cabecalho__logo"], [3, "src", "alt"], [1, "cabecalho__banner"], [1, "capa-padrao"], ["alt", "", "aria-hidden", "true", 1, "capa-padrao__imagem", 3, "src"], [1, "descricao", "texto-quebra", 3, "innerHTML"], ["aria-live", "polite", 1, "conjuntos-carregando"], ["class", "sk-card", 4, "ngFor", "ngForOf"], [1, "sk-card"], [1, "sk", "sk--img"], [1, "sk-info"], [1, "sk", "sk--line", "sk--w40"], [1, "sk", "sk--line", "sk--w75"], [1, "sk", "sk--line", "sk--w55"], [1, "sem-conjuntos"], [1, "conjuntos-lista"], ["class", "conjunto-card", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "conjunto-card"], [1, "conjunto-card__imagem"], [3, "error", "src", "alt"], [1, "conjunto-card__info"], [1, "conjunto-card__meta"], ["class", "tipo-acesso", 3, "tipo-acesso--amplo", 4, "ngIf"], ["class", "formato", 4, "ngFor", "ngForOf"], [1, "conjunto-card__titulo"], ["class", "conjunto-card__orgao", 4, "ngIf"], ["class", "conjunto-card__data", 4, "ngIf"], [1, "conjunto-card__acoes"], ["type", "button", "class", "btn btn--primario", 3, "click", 4, "ngIf"], ["class", "em-analise", 4, "ngIf"], ["type", "button", 1, "btn", "btn--secundario", 3, "click"], [1, "tipo-acesso"], ["aria-hidden", "true", 1, "pi", 3, "ngClass"], [1, "formato"], [1, "conjunto-card__orgao"], [1, "conjunto-card__data"], ["type", "button", 1, "btn", "btn--primario", 3, "click"], [1, "em-analise"], ["aria-hidden", "true", 1, "pi", "pi-clock"], ["aria-label", "Pagina\u00E7\u00E3o dos conjuntos de dados", 1, "pagination-wrapper"], [1, "pagination"], ["type", "button", "aria-label", "P\u00E1gina anterior", 1, "pg-btn", 3, "click", "disabled"], [4, "ngFor", "ngForOf"], ["type", "button", "aria-label", "Pr\u00F3xima p\u00E1gina", 1, "pg-btn", 3, "click", "disabled"], ["class", "pg-ellipsis", 4, "ngIf"], ["type", "button", 1, "pg-page", 3, "click"], [1, "pg-ellipsis"], ["aria-labelledby", "titulo-sugestoes", 1, "sugestoes"], [1, "secao-cabecalho"], ["id", "titulo-sugestoes", 1, "secao-cabecalho__titulo"], [1, "secao-cabecalho__linha"], [1, "subline"], [1, "line"], [1, "sugestoes-grid"], ["class", "sugestao-card", 3, "routerLink", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "sugestao-card", 3, "routerLink"], [1, "sugestao-card__imagem"], [1, "sugestao-card__info"], ["class", "sugestao-card__orgao", 4, "ngIf"], ["class", "sugestao-card__data", 4, "ngIf"], [1, "sugestao-card__orgao"], [1, "sugestao-card__data"], [3, "visibleChange", "submitRequest", "visible", "dataset", "orgao", "camposFormulario", "solicitanteNome", "solicitanteSobrenome", "idConjuntoDado", "idOrgao", "isEncarregado"]],
      template: function ProdutoDetalheComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](0, ProdutoDetalheComponent_output_0_Template, 4, 0, "output", 0)(1, ProdutoDetalheComponent_div_1_Template, 12, 1, "div", 1)(2, ProdutoDetalheComponent_ng_container_2_Template, 39, 30, "ng-container", 2);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", ctx.isLoading);
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", !ctx.isLoading && ctx.indisponivel);
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngIf", !ctx.isLoading && ctx.produto);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_20__.NgClass, _angular_common__WEBPACK_IMPORTED_MODULE_20__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_20__.NgIf, _angular_router__WEBPACK_IMPORTED_MODULE_14__.RouterLink, _shared_components_card_detalhe_usuario_card_detalhe_usuario_component__WEBPACK_IMPORTED_MODULE_21__.CardDetalheUsuarioComponent, _shared_components_card_detalhe_orgao_card_detalhe_orgao_component__WEBPACK_IMPORTED_MODULE_22__.CardDetalheOrgaoComponent, _shared_components_breadcrumbs_breadcrumbs_component__WEBPACK_IMPORTED_MODULE_23__.BreadcrumbsComponent, _shared_components_access_request_dialog_access_request_dialog_component__WEBPACK_IMPORTED_MODULE_24__.AccessRequestDialogComponent, _shared_components_recurso_meta_recurso_meta_component__WEBPACK_IMPORTED_MODULE_25__.RecursoMetaComponent, primeng_progressspinner__WEBPACK_IMPORTED_MODULE_26__.ProgressSpinner, _noticias_noticias_component__WEBPACK_IMPORTED_MODULE_27__.NoticiasComponent, _angular_common__WEBPACK_IMPORTED_MODULE_20__.UpperCasePipe, _angular_common__WEBPACK_IMPORTED_MODULE_20__.TitleCasePipe],
      styles: ["[_nghost-%COMP%] {\n  --cor-produto: #038e57;\n  display: block;\n  width: 100%;\n}\n\n.estado-carregando[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  min-height: 40rem;\n  gap: 2rem;\n}\n.estado-carregando[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  color: #6b7280;\n}\n\n.cabecalho[_ngcontent-%COMP%] {\n  width: 100%;\n  background: var(--cor-produto);\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n  box-sizing: border-box;\n  gap: 0;\n}\n.cabecalho__conteudo[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 4rem 5rem;\n  box-sizing: border-box;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 3.2rem;\n}\n.cabecalho__textos[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.8rem;\n  min-width: 0;\n}\n.cabecalho__orgao[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 600;\n  opacity: 0.9;\n}\n.cabecalho__titulo[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 4rem;\n  font-weight: 700;\n  line-height: 120%;\n  color: inherit;\n  overflow-wrap: anywhere;\n}\n.cabecalho__logo[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  width: 12rem;\n  height: 12rem;\n  border-radius: 1.2rem;\n  background: #ffffff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  box-sizing: border-box;\n  box-shadow: 0 0.4rem 1.2rem rgba(0, 0, 0, 0.12);\n}\n.cabecalho__logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.cabecalho__banner[_ngcontent-%COMP%] {\n  width: 100%;\n  height: calc(clamp(28rem, 38vw, 48.5rem) + 7.2rem);\n}\n.cabecalho__banner[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n\n.capa-padrao[_ngcontent-%COMP%] {\n  width: 100%;\n  background: #efefef;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 48.5rem;\n  padding: 4rem 1.6rem;\n  box-sizing: border-box;\n}\n.capa-padrao__imagem[_ngcontent-%COMP%] {\n  display: block;\n  max-width: 100%;\n  max-height: 100%;\n  object-fit: contain;\n}\n.capa-padrao__divisor[_ngcontent-%COMP%] {\n  width: 100%;\n  border-top: 10px solid var(--cor-produto);\n}\n\n.content[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n\n.content[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%] {\n  width: 125rem;\n  max-width: calc(100% - 3.2rem);\n  margin: 3rem 0 5rem;\n  display: flex;\n  flex-direction: column;\n  gap: 3rem;\n}\n\n.breadcrumb-row[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 2.5rem;\n  display: flex;\n  align-items: center;\n}\n\n.main-content[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 2rem;\n  width: 100%;\n}\n\n.left-column[_ngcontent-%COMP%] {\n  width: 39.5rem;\n  flex-shrink: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2.4rem;\n}\n\n.right-column[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2.4rem;\n  padding: 1rem;\n}\n\n.texto-quebra[_ngcontent-%COMP%] {\n  max-width: 100%;\n  white-space: normal;\n  overflow-wrap: anywhere;\n  word-break: break-word;\n}\n\n.informacao[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.2rem;\n  width: 100%;\n  min-width: 0;\n}\n.informacao[_ngcontent-%COMP%]   .titulo[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 2.8rem;\n  font-weight: 700;\n  line-height: 120%;\n  color: var(--cor-produto);\n}\n.informacao[_ngcontent-%COMP%]   .descricao[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  line-height: 150%;\n  color: #26272b;\n  text-align: justify;\n}\n.informacao[_ngcontent-%COMP%]   .subtitulo[_ngcontent-%COMP%] {\n  margin: 1.2rem 0 0;\n  font-size: 1.8rem;\n  font-weight: 700;\n  color: #18181b;\n}\n.informacao[_ngcontent-%COMP%]   .subtitulo[_ngcontent-%COMP%]   .contador[_ngcontent-%COMP%] {\n  color: var(--cor-produto);\n}\n\n.sem-conjuntos[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.4rem;\n  color: #6b7280;\n}\n\n.conjuntos-lista[_ngcontent-%COMP%], \n.conjuntos-carregando[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.6rem;\n}\n\n.conjunto-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1.6rem;\n  padding: 1.2rem;\n  border: 0.1rem solid #d8e1e9;\n  border-radius: 0.8rem;\n  background: #ffffff;\n  transition: box-shadow 0.2s ease;\n}\n.conjunto-card[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 0.4rem 1.2rem rgba(0, 0, 0, 0.08);\n}\n.conjunto-card__imagem[_ngcontent-%COMP%] {\n  width: 16rem;\n  height: 10rem;\n  flex-shrink: 0;\n  border-radius: 0.6rem;\n  overflow: hidden;\n  background: #e8edf1;\n}\n.conjunto-card__imagem[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n.conjunto-card__info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0.4rem;\n}\n.conjunto-card__meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.8rem;\n}\n.conjunto-card__titulo[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.6rem;\n  font-weight: 700;\n  color: #18181b;\n  overflow-wrap: anywhere;\n}\n.conjunto-card__orgao[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.2rem;\n  font-weight: 600;\n  color: #36434d;\n  text-transform: uppercase;\n}\n.conjunto-card__data[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.2rem;\n  color: #6b7280;\n}\n.conjunto-card__data[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #36434d;\n  font-weight: 600;\n}\n.conjunto-card__acoes[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n  gap: 0.8rem;\n  flex-shrink: 0;\n  min-width: 16rem;\n}\n\n.tipo-acesso[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  font-size: 1.2rem;\n  font-weight: 600;\n  color: #dd4540;\n}\n.tipo-acesso--amplo[_ngcontent-%COMP%] {\n  color: #038e57;\n}\n.tipo-acesso[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n}\n\n.formato[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  height: 2.2rem;\n  padding: 0 0.8rem;\n  border-radius: 10rem;\n  background: #e6f4ee;\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: #37474f;\n}\n\n.btn[_ngcontent-%COMP%] {\n  height: 3.6rem;\n  padding: 0 1.6rem;\n  border-radius: 0.4rem;\n  font-family: inherit;\n  font-size: 1.4rem;\n  font-weight: 600;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: filter 0.2s, background-color 0.2s;\n}\n.btn--primario[_ngcontent-%COMP%] {\n  border: 0.1rem solid var(--cor-produto);\n  background: var(--cor-produto);\n  color: #ffffff;\n}\n.btn--primario[_ngcontent-%COMP%]:hover {\n  filter: brightness(0.92);\n}\n.btn--secundario[_ngcontent-%COMP%] {\n  border: 0.1rem solid var(--cor-produto);\n  background: #ffffff;\n  color: var(--cor-produto);\n}\n.btn--secundario[_ngcontent-%COMP%]:hover {\n  background: #f5f7fa;\n}\n.btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 0.2rem solid var(--cor-produto);\n  outline-offset: 0.2rem;\n}\n\n.em-analise[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.6rem;\n  height: 3.6rem;\n  font-size: 1.3rem;\n  font-weight: 600;\n  color: #b45309;\n}\n\n.pagination-wrapper[_ngcontent-%COMP%] {\n  width: 100%;\n  margin: 1.6rem 0 0;\n}\n\n.pagination[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 0.8rem;\n}\n\n.pg-btn[_ngcontent-%COMP%], \n.pg-page[_ngcontent-%COMP%] {\n  width: 4rem;\n  height: 4rem;\n  border: 1px solid #d1d5db;\n  background: #ffffff;\n  border-radius: 0.6rem;\n  font-size: 1.6rem;\n  color: #374151;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n\n.pg-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.pg-btn[_ngcontent-%COMP%]:hover:not([disabled]) {\n  background: #f9fafb;\n  border-color: #9ca3af;\n}\n.pg-btn[disabled][_ngcontent-%COMP%] {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n\n.pg-page[_ngcontent-%COMP%] {\n  font-weight: 600;\n}\n.pg-page[_ngcontent-%COMP%]:hover {\n  background: #f9fafb;\n  border-color: #9ca3af;\n}\n.pg-page.is-active[_ngcontent-%COMP%] {\n  background: var(--cor-produto);\n  border-color: var(--cor-produto);\n  color: #ffffff;\n}\n\n.pg-ellipsis[_ngcontent-%COMP%] {\n  color: #9ca3af;\n  font-size: 1.6rem;\n  padding: 0 0.4rem;\n}\n\n.secao-cabecalho[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.2rem;\n  margin-bottom: 2.4rem;\n}\n.secao-cabecalho__titulo[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 2.4rem;\n  font-weight: 700;\n  color: #36434d;\n}\n.secao-cabecalho__linha[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  height: 0.3rem;\n}\n.secao-cabecalho__linha[_ngcontent-%COMP%]   .line[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 0;\n  width: 100%;\n  height: 0.1rem;\n  background: #d8e1e9;\n}\n.secao-cabecalho__linha[_ngcontent-%COMP%]   .subline[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 0;\n  width: 4.4rem;\n  height: 0.3rem;\n  background: var(--cor-produto);\n}\n\n.sugestoes-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 2rem;\n}\n\n.sugestao-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  color: inherit;\n  text-decoration: none;\n  border: 0.1rem solid #d8e1e9;\n  border-radius: 0.7rem;\n  overflow: hidden;\n  background: #ffffff;\n  cursor: pointer;\n  transition: box-shadow 0.2s ease;\n}\n.sugestao-card[_ngcontent-%COMP%]:hover, .sugestao-card[_ngcontent-%COMP%]:focus-visible {\n  outline: none;\n  box-shadow: 0 0.4rem 1.2rem rgba(0, 0, 0, 0.1);\n}\n.sugestao-card__imagem[_ngcontent-%COMP%] {\n  height: 20rem;\n  background: #e8edf1;\n}\n.sugestao-card__imagem[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n.sugestao-card__info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.4rem;\n  padding: 1.2rem 1.4rem 1.6rem;\n}\n.sugestao-card__info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.6rem;\n  font-weight: 700;\n  color: #18181b;\n}\n.sugestao-card__orgao[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.2rem;\n  font-weight: 600;\n  color: #36434d;\n  text-transform: uppercase;\n}\n.sugestao-card__data[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.2rem;\n  color: #6b7280;\n}\n\n.estado-indisponivel[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 1.2rem;\n  padding: 6rem 1.6rem;\n  text-align: center;\n  color: #6b7280;\n}\n.estado-indisponivel[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 4rem;\n  color: #8c9aab;\n}\n.estado-indisponivel[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 2.4rem;\n  color: #18181b;\n}\n.estado-indisponivel[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.4rem;\n}\n\n.btn-voltar[_ngcontent-%COMP%] {\n  margin-top: 1.2rem;\n  font-size: 1.4rem;\n  font-weight: 600;\n  color: #038e57;\n  text-decoration: none;\n}\n.btn-voltar[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n\n@keyframes _ngcontent-%COMP%_shimmer {\n  0% {\n    background-position: -80rem 0;\n  }\n  100% {\n    background-position: 80rem 0;\n  }\n}\n.sk[_ngcontent-%COMP%] {\n  background: linear-gradient(90deg, #e4e9ef 25%, #f0f4f7 50%, #e4e9ef 75%);\n  background-size: 160rem 100%;\n  animation: _ngcontent-%COMP%_shimmer 1.6s ease-in-out infinite;\n  border-radius: 0.4rem;\n}\n\n.sk-card[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1.6rem;\n  padding: 1.2rem;\n  border: 0.1rem solid #d8e1e9;\n  border-radius: 0.8rem;\n}\n\n.sk-info[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  gap: 0.8rem;\n}\n\n.sk--img[_ngcontent-%COMP%] {\n  width: 16rem;\n  height: 10rem;\n  flex-shrink: 0;\n}\n\n.sk--line[_ngcontent-%COMP%] {\n  height: 1.4rem;\n}\n\n.sk--w40[_ngcontent-%COMP%] {\n  width: 40%;\n}\n\n.sk--w55[_ngcontent-%COMP%] {\n  width: 55%;\n}\n\n.sk--w75[_ngcontent-%COMP%] {\n  width: 75%;\n}\n\n@media (max-width: 1024px) {\n  .sugestoes-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (max-width: 900px) {\n  .main-content[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .left-column[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .right-column[_ngcontent-%COMP%] {\n    padding: 0;\n  }\n}\n@media (max-width: 768px) {\n  .cabecalho__conteudo[_ngcontent-%COMP%] {\n    padding: 2.4rem 1.6rem;\n  }\n  .cabecalho__titulo[_ngcontent-%COMP%] {\n    font-size: 2.8rem;\n  }\n  .cabecalho__logo[_ngcontent-%COMP%] {\n    width: 8rem;\n    height: 8rem;\n  }\n  .cabecalho__banner[_ngcontent-%COMP%] {\n    height: calc(clamp(28rem, 38vw, 48.5rem) + 5.6rem);\n  }\n  .conjunto-card[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .conjunto-card__imagem[_ngcontent-%COMP%] {\n    width: 100%;\n    height: 16rem;\n  }\n  .conjunto-card__acoes[_ngcontent-%COMP%] {\n    min-width: 0;\n  }\n  .sugestoes-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.produto-personalizado[_nghost-%COMP%]   .conjunto-card[_ngcontent-%COMP%] {\n  border-color: var(--cor-produto);\n}\n.produto-personalizado[_nghost-%COMP%]     app-card-detalhe-usuario .usuario-card, \n.produto-personalizado[_nghost-%COMP%]     app-card-detalhe-orgao .orgao-card {\n  border-color: var(--cor-produto);\n}"]
    });
  }
}

/***/ },

/***/ 50535
/*!**************************************************************************************!*\
  !*** ./src/app/pages/portal/components/resultado-busca/resultado-busca.component.ts ***!
  \**************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ResultadoBuscaComponent: () => (/* binding */ ResultadoBuscaComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 49870);
/* harmony import */ var src_app_local_mock_data__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/local/mock-data */ 42491);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 83087);
// Tela "Resultado de busca" (Figma, Gestor de Produto), com os ajustes de Requisitos:
// Área Temática e Tipo de Acesso, sem formato dos dados, sem contadores nos filtros.








const _c0 = a0 => ["/portal/produto", a0];
const _c1 = a0 => ["/portal/dado", a0];
function ResultadoBuscaComponent_p_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "p", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"]("Buscando por \u201C", ctx_r0.termo, "\u201D em todos os produtos e conjuntos de dados.");
  }
}
function ResultadoBuscaComponent_label_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "label")(1, "input", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("change", function ResultadoBuscaComponent_label_39_Template_input_change_1_listener() {
      const o_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r2).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r0.alternar("orgaos", o_r3));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const o_r3 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("checked", ctx_r0.marcados.orgaos.includes(o_r3));
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", o_r3, " ");
  }
}
function ResultadoBuscaComponent_button_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "button", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function ResultadoBuscaComponent_button_40_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r4);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r0.todosOrgaos = !ctx_r0.todosOrgaos);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", ctx_r0.todosOrgaos ? "Ver menos \u00F3rg\u00E3os" : "Ver todos os \u00F3rg\u00E3os", " ");
  }
}
function ResultadoBuscaComponent_label_44_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "label")(1, "input", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("change", function ResultadoBuscaComponent_label_44_Template_input_change_1_listener() {
      const a_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r5).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r0.alternar("areas", a_r6));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const a_r6 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("checked", ctx_r0.marcados.areas.includes(a_r6));
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", a_r6, " ");
  }
}
function ResultadoBuscaComponent_label_48_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "label")(1, "input", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("change", function ResultadoBuscaComponent_label_48_Template_input_change_1_listener() {
      const t_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r7).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r0.alternar("acessos", t_r8));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r8 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("checked", ctx_r0.marcados.acessos.includes(t_r8));
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", t_r8, " ");
  }
}
function ResultadoBuscaComponent_ng_container_58_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" para \u201C", ctx_r0.termo, "\u201D");
  }
}
function ResultadoBuscaComponent_p_75_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "p", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1, "Nenhum resultado encontrado. Tente outro termo ou limpe os filtros.");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
}
function ResultadoBuscaComponent_article_77_ng_container_3_span_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const f_r12 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](f_r12);
  }
}
function ResultadoBuscaComponent_article_77_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](1, "div", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](2, "img", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](3, "div", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](4, ResultadoBuscaComponent_article_77_ng_container_3_span_4_Template, 2, 1, "span", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](5, "div", 41)(6, "span", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](7, "i", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](9, "lowercase");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](10, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](11, "i", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](13, "i", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](15, "h3")(16, "a", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function ResultadoBuscaComponent_article_77_ng_container_3_Template_a_click_16_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r11);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"]($event.stopPropagation());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](18, "p", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](19);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](20, "p", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](21);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](22, "p", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](23);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](24, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](25, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](26);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const r_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", r_r10.formatos);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](9, 11, r_r10.acessos[0]), "");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", r_r10.curtidas, " \u00A0 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", r_r10.visualizacoes, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpureFunction1"](16, _c0, r_r10.id));
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](r_r10.titulo);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](r_r10.orgaos[0]);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate2"]("", r_r10.conjuntos, " ", r_r10.conjuntos === 1 ? "conjunto de dados" : "conjuntos de dados", "");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"]("Atualizado em ", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind2"](24, 13, r_r10.data, "dd/MM/yyyy"), " - por ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](r_r10.autor);
  }
}
function ResultadoBuscaComponent_article_77_ng_container_4_span_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const f_r14 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](f_r14);
  }
}
function ResultadoBuscaComponent_article_77_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](1, "h3")(2, "a", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function ResultadoBuscaComponent_article_77_ng_container_4_Template_a_click_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r13);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"]($event.stopPropagation());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](4, "p", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](6, "p", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](8, "div", 52)(9, "div", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](10, ResultadoBuscaComponent_article_77_ng_container_4_span_10_Template, 2, 1, "span", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](11, "span", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](12, "Ver dados \u2192");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const r_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpureFunction1"](5, _c1, r_r10.id));
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](r_r10.titulo);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](r_r10.orgaos[0]);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](r_r10.descricao);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", r_r10.formatos);
  }
}
function ResultadoBuscaComponent_article_77_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "article", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function ResultadoBuscaComponent_article_77_Template_article_click_0_listener() {
      const r_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r9).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r0.abrir(r_r10));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](1, "span", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](3, ResultadoBuscaComponent_article_77_ng_container_3_Template, 27, 18, "ng-container", 22)(4, ResultadoBuscaComponent_article_77_ng_container_4_Template, 13, 7, "ng-container", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const r_r10 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](r_r10.tipo === "produto" ? "PRODUTO" : "CONJUNTO DE DADOS");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", r_r10.tipo === "produto");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", r_r10.tipo === "conjunto");
  }
}
function ResultadoBuscaComponent_div_78_nav_3_button_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "button", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function ResultadoBuscaComponent_div_78_nav_3_button_3_Template_button_click_0_listener() {
      const p_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r16).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r0.pagina = p_r17);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const p_r17 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵclassProp"]("ativa", p_r17 === ctx_r0.pagina);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](p_r17);
  }
}
function ResultadoBuscaComponent_div_78_nav_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "nav", 57)(1, "button", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function ResultadoBuscaComponent_div_78_nav_3_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r15);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r0.pagina = ctx_r0.pagina - 1);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2, "Anterior");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](3, ResultadoBuscaComponent_div_78_nav_3_button_3_Template, 2, 3, "button", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](4, "button", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function ResultadoBuscaComponent_div_78_nav_3_Template_button_click_4_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r15);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r0.pagina = ctx_r0.pagina + 1);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](5, "Pr\u00F3xima");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("disabled", ctx_r0.pagina === 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", ctx_r0.paginas);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("disabled", ctx_r0.pagina === ctx_r0.paginas.length);
  }
}
function ResultadoBuscaComponent_div_78_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 55)(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](3, ResultadoBuscaComponent_div_78_nav_3_Template, 6, 3, "nav", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate3"]("Exibindo ", (ctx_r0.pagina - 1) * ctx_r0.porPagina + 1, "\u2013", ctx_r0.ultimo, " de ", ctx_r0.lista.length, " resultados");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r0.paginas.length > 1);
  }
}
const simples = texto => (texto ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const unicos = lista => Array.from(new Set(lista.filter(Boolean)));
const juntar = listas => listas.reduce((todas, l) => todas.concat(l), []);
const semFiltros = () => ({
  tipos: {
    produto: true,
    conjunto: true
  },
  orgaos: [],
  areas: [],
  acessos: []
});
function doConjunto(c) {
  return {
    tipo: 'conjunto',
    id: c.id,
    titulo: c.titulo ?? c.infoNome ?? '',
    descricao: c.infoDescricao ?? '',
    orgaos: unicos([c.nomeOrgao ?? c.departamento?.nome]),
    areas: unicos((c.areasTematicas ?? []).map(a => a.nome)),
    acessos: unicos([c.classificacaoDescricao ?? c.statClassificacao?.descricao]),
    formatos: unicos((c.recursos ?? []).map(r => r.tipoTecnologia?.nome === 'API' ? 'API' : r.infoFormato)),
    data: c.dataAtualizacao ?? c.dataCriacao ?? '',
    autor: c.nomeGestorDado ?? '',
    curtidas: c.curtidas ?? 0,
    visualizacoes: c.visualizacoes ?? 0
  };
}
function montar() {
  const conjuntos = src_app_local_mock_data__WEBPACK_IMPORTED_MODULE_3__.CONJUNTOS.filter(c => c.statPublicacao !== 'RASCUNHO');
  const produtos = src_app_local_mock_data__WEBPACK_IMPORTED_MODULE_3__.PRODUTOS.map(p => {
    const partes = conjuntos.filter(c => c.produtoColecao?.id === p.id).map(doConjunto);
    return {
      tipo: 'produto',
      id: p.id,
      titulo: p.nome,
      descricao: p.infoDescricao ?? '',
      orgaos: unicos(juntar(partes.map(x => x.orgaos))),
      areas: unicos(juntar(partes.map(x => x.areas))),
      acessos: unicos(juntar(partes.map(x => x.acessos))),
      formatos: unicos(juntar(partes.map(x => x.formatos))).slice(0, 3),
      data: p.dataAtualizacaoProduto ?? p.dataCriacaoProduto ?? '',
      autor: p.usuarioMantenedor?.nome ?? '',
      curtidas: partes.reduce((s, x) => s + x.curtidas, 0),
      visualizacoes: partes.reduce((s, x) => s + x.visualizacoes, 0),
      conjuntos: partes.length
    };
  });
  return produtos.concat(conjuntos.map(doConjunto));
}
class ResultadoBuscaComponent {
  constructor(rota, router) {
    this.rota = rota;
    this.router = router;
    this.porPagina = 6;
    this.texto = '';
    this.termo = '';
    this.aba = 'todos';
    this.ordenacao = 'recentes';
    this.pagina = 1;
    this.buscaOrgao = '';
    this.todosOrgaos = false;
    /** O que está marcado na lateral; só vale depois de "Aplicar filtros". */
    this.marcados = semFiltros();
    this.aplicados = semFiltros();
    this.todos = [];
  }
  ngOnInit() {
    this.todos = montar();
    this.assinatura = this.rota.queryParamMap.subscribe(p => {
      this.termo = (p.get('q') ?? '').trim();
      this.texto = this.termo;
      this.aba = 'todos';
      this.limpar();
    });
  }
  ngOnDestroy() {
    this.assinatura?.unsubscribe();
  }
  get encontrados() {
    const termo = simples(this.termo);
    return this.todos.filter(r => simples([r.titulo, r.descricao, ...r.orgaos, ...r.areas].join(' ')).includes(termo));
  }
  get filtrados() {
    const f = this.aplicados;
    const passa = (marcados, valores) => !marcados.length || valores.some(v => marcados.includes(v));
    return this.encontrados.filter(r => f.tipos[r.tipo] && passa(f.orgaos, r.orgaos) && passa(f.areas, r.areas) && passa(f.acessos, r.acessos));
  }
  contar(aba) {
    return this.filtrados.filter(r => aba === 'todos' || r.tipo === aba).length;
  }
  get lista() {
    return this.filtrados.filter(r => this.aba === 'todos' || r.tipo === this.aba).sort((a, b) => this.ordenacao === 'acessados' ? b.visualizacoes - a.visualizacoes : b.data.localeCompare(a.data));
  }
  get visiveis() {
    return this.lista.slice((this.pagina - 1) * this.porPagina, this.pagina * this.porPagina);
  }
  get paginas() {
    return Array.from({
      length: Math.ceil(this.lista.length / this.porPagina)
    }, (_, i) => i + 1);
  }
  get ultimo() {
    return Math.min(this.pagina * this.porPagina, this.lista.length);
  }
  opcoes(grupo) {
    return unicos(juntar(this.todos.map(r => r[grupo]))).sort((a, b) => a.localeCompare(b));
  }
  get orgaosVisiveis() {
    const busca = simples(this.buscaOrgao);
    const achados = this.opcoes('orgaos').filter(o => simples(o).includes(busca));
    return this.todosOrgaos || busca ? achados : achados.slice(0, 3);
  }
  alternar(grupo, valor) {
    const atual = this.marcados[grupo];
    this.marcados[grupo] = atual.includes(valor) ? atual.filter(v => v !== valor) : [...atual, valor];
  }
  aplicar() {
    this.aplicados = JSON.parse(JSON.stringify(this.marcados));
    this.pagina = 1;
  }
  limpar() {
    this.marcados = semFiltros();
    this.buscaOrgao = '';
    this.aplicar();
  }
  mudarAba(aba) {
    this.aba = aba;
    this.pagina = 1;
  }
  pesquisar() {
    this.router.navigate(['/portal/busca'], {
      queryParams: {
        q: this.texto.trim() || null
      }
    });
  }
  abrir(r) {
    this.router.navigate(['/portal', r.tipo === 'produto' ? 'produto' : 'dado', r.id]);
  }
  static {
    this.ɵfac = function ResultadoBuscaComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ResultadoBuscaComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_5__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_5__.Router));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
      type: ResultadoBuscaComponent,
      selectors: [["app-resultado-busca"]],
      decls: 79,
      vars: 27,
      consts: [[1, "topo"], [1, "miolo"], ["aria-label", "Trilha", 1, "trilha"], ["routerLink", "/portal/home"], [1, "chamada"], [1, "busca", 3, "ngSubmit"], ["name", "q", "aria-label", "Buscar", "placeholder", "O que voc\u00EA est\u00E1 procurando?", 3, "ngModelChange", "ngModel"], ["type", "submit"], ["aria-hidden", "true", 1, "pi", "pi-search"], ["class", "aviso", 4, "ngIf"], [1, "miolo", "corpo"], ["aria-label", "Filtros de busca", 1, "filtros"], [1, "filtros-topo"], ["type", "button", 1, "link", 3, "click"], ["type", "checkbox", 3, "ngModelChange", "ngModel"], ["placeholder", "Buscar \u00F3rg\u00E3o", "aria-label", "Buscar \u00F3rg\u00E3o", 1, "busca-orgao", 3, "ngModelChange", "ngModel"], [4, "ngFor", "ngForOf"], ["type", "button", "class", "link", 3, "click", 4, "ngIf"], ["type", "button", 1, "aplicar", 3, "click"], [1, "dica"], [1, "resultados"], [1, "resultados-topo"], [4, "ngIf"], [1, "ordenar"], [3, "ngModelChange", "ngModel"], ["value", "recentes"], ["value", "acessados"], ["role", "tablist", 1, "abas"], ["type", "button", "role", "tab", 3, "click"], ["class", "vazio", 4, "ngIf"], [1, "grade"], ["class", "card", 3, "click", 4, "ngFor", "ngForOf"], ["class", "paginacao", 4, "ngIf"], [1, "aviso"], ["type", "checkbox", 3, "change", "checked"], [1, "vazio"], [1, "card", 3, "click"], [1, "selo"], [1, "painel"], ["src", "assets/images/imagem-painel.png", "alt", ""], [1, "formatos", "sobre"], [1, "numeros"], [1, "acesso"], ["aria-hidden", "true", 1, "pi", "pi-lock-open"], ["aria-hidden", "true", 1, "pi", "pi-heart-fill"], ["aria-hidden", "true", 1, "pi", "pi-eye"], [3, "click", "routerLink"], [1, "orgao-produto"], [1, "quantidade"], [1, "atualizado"], [1, "orgao"], [1, "descricao"], [1, "rodape"], [1, "formatos"], [1, "ver"], [1, "paginacao"], ["aria-label", "Pagina\u00E7\u00E3o", 4, "ngIf"], ["aria-label", "Pagina\u00E7\u00E3o"], ["type", "button", 3, "click", "disabled"], ["type", "button", 3, "ativa", "click", 4, "ngFor", "ngForOf"], ["type", "button", 3, "click"]],
      template: function ResultadoBuscaComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "section", 0)(1, "div", 1)(2, "nav", 2)(3, "a", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](4, "P\u00E1gina inicial");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](5, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](6, "/");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](7, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](8, "Resultado de busca");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](9, "h1");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](10, "Resultado de busca");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](11, "p", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](12, "Encontre produtos e conjuntos de dados do estado de Goi\u00E1s.");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](13, "form", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("ngSubmit", function ResultadoBuscaComponent_Template_form_ngSubmit_13_listener() {
            return ctx.pesquisar();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](14, "input", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayListener"]("ngModelChange", function ResultadoBuscaComponent_Template_input_ngModelChange_14_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayBindingSet"](ctx.texto, $event) || (ctx.texto = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](15, "button", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](16, "i", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](17, " Pesquisar");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](18, ResultadoBuscaComponent_p_18_Template, 2, 1, "p", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](19, "div", 10)(20, "aside", 11)(21, "div", 12)(22, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](23, "Filtros");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](24, "button", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function ResultadoBuscaComponent_Template_button_click_24_listener() {
            return ctx.limpar();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](25, "Limpar");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](26, "fieldset")(27, "legend");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](28, "Tipo de resultado");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](29, "label")(30, "input", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayListener"]("ngModelChange", function ResultadoBuscaComponent_Template_input_ngModelChange_30_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayBindingSet"](ctx.marcados.tipos.produto, $event) || (ctx.marcados.tipos.produto = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](31, " Produtos");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](32, "label")(33, "input", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayListener"]("ngModelChange", function ResultadoBuscaComponent_Template_input_ngModelChange_33_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayBindingSet"](ctx.marcados.tipos.conjunto, $event) || (ctx.marcados.tipos.conjunto = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](34, " Conjuntos de dados");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](35, "fieldset")(36, "legend");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](37, "\u00D3rg\u00E3o respons\u00E1vel");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](38, "input", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayListener"]("ngModelChange", function ResultadoBuscaComponent_Template_input_ngModelChange_38_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayBindingSet"](ctx.buscaOrgao, $event) || (ctx.buscaOrgao = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](39, ResultadoBuscaComponent_label_39_Template, 3, 2, "label", 16)(40, ResultadoBuscaComponent_button_40_Template, 2, 1, "button", 17);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](41, "fieldset")(42, "legend");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](43, "\u00C1rea Tem\u00E1tica");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](44, ResultadoBuscaComponent_label_44_Template, 3, 2, "label", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](45, "fieldset")(46, "legend");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](47, "Tipo de Acesso");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](48, ResultadoBuscaComponent_label_48_Template, 3, 2, "label", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](49, "button", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function ResultadoBuscaComponent_Template_button_click_49_listener() {
            return ctx.aplicar();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](50, "Aplicar filtros");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](51, "p", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](52, "Combine os filtros para refinar sua busca.");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](53, "section", 20)(54, "div", 21)(55, "div")(56, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](57);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](58, ResultadoBuscaComponent_ng_container_58_Template, 2, 1, "ng-container", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](59, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](60);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](61, "label", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](62, " Ordenar por: ");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](63, "select", 24);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayListener"]("ngModelChange", function ResultadoBuscaComponent_Template_select_ngModelChange_63_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayBindingSet"](ctx.ordenacao, $event) || (ctx.ordenacao = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("ngModelChange", function ResultadoBuscaComponent_Template_select_ngModelChange_63_listener() {
            return ctx.pagina = 1;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](64, "option", 25);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](65, "Mais recentes");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](66, "option", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](67, "Mais acessados");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](68, "div", 27)(69, "button", 28);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function ResultadoBuscaComponent_Template_button_click_69_listener() {
            return ctx.mudarAba("todos");
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](70);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](71, "button", 28);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function ResultadoBuscaComponent_Template_button_click_71_listener() {
            return ctx.mudarAba("produto");
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](72);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](73, "button", 28);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function ResultadoBuscaComponent_Template_button_click_73_listener() {
            return ctx.mudarAba("conjunto");
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](74);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](75, ResultadoBuscaComponent_p_75_Template, 2, 0, "p", 29);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](76, "div", 30);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](77, ResultadoBuscaComponent_article_77_Template, 5, 3, "article", 31);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](78, ResultadoBuscaComponent_div_78_Template, 4, 4, "div", 32);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](14);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayProperty"]("ngModel", ctx.texto);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.termo);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](12);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayProperty"]("ngModel", ctx.marcados.tipos.produto);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayProperty"]("ngModel", ctx.marcados.tipos.conjunto);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayProperty"]("ngModel", ctx.buscaOrgao);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", ctx.orgaosVisiveis);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", !ctx.buscaOrgao);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", ctx.opcoes("areas"));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", ctx.opcoes("acessos"));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](9);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate2"]("", ctx.lista.length, " ", ctx.lista.length === 1 ? "resultado" : "resultados", "");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.termo);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate2"]("", ctx.contar("produto"), " produtos \u2022 ", ctx.contar("conjunto"), " conjuntos de dados");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayProperty"]("ngModel", ctx.ordenacao);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵclassProp"]("ativa", ctx.aba === "todos");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"]("Todos (", ctx.contar("todos"), ")");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵclassProp"]("ativa", ctx.aba === "produto");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"]("Produtos (", ctx.contar("produto"), ")");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵclassProp"]("ativa", ctx.aba === "conjunto");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"]("Conjuntos de dados (", ctx.contar("conjunto"), ")");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", !ctx.lista.length);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", ctx.visiveis);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.lista.length);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_0__.LowerCasePipe, _angular_common__WEBPACK_IMPORTED_MODULE_0__.DatePipe, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_1__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_1__["ɵNgSelectMultipleOption"], _angular_forms__WEBPACK_IMPORTED_MODULE_1__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.CheckboxControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.SelectControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.NgForm, _angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule, _angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterLink],
      styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  font-family: \"Inter\", sans-serif;\n  line-height: 1.45;\n  color: #646464;\n}\n\nh1[_ngcontent-%COMP%], h2[_ngcontent-%COMP%], h3[_ngcontent-%COMP%], p[_ngcontent-%COMP%] {\n  margin: 0;\n}\n\nbutton[_ngcontent-%COMP%], input[_ngcontent-%COMP%], select[_ngcontent-%COMP%] {\n  font-family: inherit;\n}\n\nbutton[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n\nbutton[_ngcontent-%COMP%]:disabled {\n  cursor: default;\n  opacity: 0.45;\n}\n\n.miolo[_ngcontent-%COMP%] {\n  max-width: 1248px;\n  margin: 0 auto;\n  padding: 0 24px;\n  box-sizing: content-box;\n}\n\n.topo[_ngcontent-%COMP%] {\n  background: #e6f4ee;\n  padding: 26px 0 32px;\n}\n.topo[_ngcontent-%COMP%]   .trilha[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  font-size: 14px;\n  color: #02653e;\n}\n.topo[_ngcontent-%COMP%]   .trilha[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: inherit;\n}\n.topo[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin-top: 24px;\n  font-size: 36px;\n  font-weight: 700;\n  color: #013c25;\n}\n.topo[_ngcontent-%COMP%]   .chamada[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  font-size: 16px;\n  color: #013c25;\n}\n.topo[_ngcontent-%COMP%]   .aviso[_ngcontent-%COMP%] {\n  margin-top: 20px;\n  font-size: 14px;\n  color: #02653e;\n}\n\n.busca[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4px;\n  max-width: 836px;\n  margin-top: 30px;\n  padding: 2px;\n  background: #f5f5f5;\n  border: 2px solid #c5d3de;\n  border-radius: 4px;\n}\n.busca[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  border: 0;\n  background: transparent;\n  padding: 0 20px;\n  font-size: 14px;\n  color: #232323;\n}\n.busca[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  height: 48px;\n  padding: 0 28px;\n  border: 0;\n  border-radius: 4px;\n  background: #f7b719;\n  font-size: 16px;\n  font-weight: 500;\n  color: #232323;\n}\n\n.corpo[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 32px;\n  padding-top: 40px;\n  padding-bottom: 64px;\n}\n\n.filtros[_ngcontent-%COMP%] {\n  flex: 0 0 269px;\n  box-sizing: border-box;\n  padding: 19px;\n  background: #fdfdfd;\n  border: 1px solid #d9d9d9;\n  border-radius: 4px;\n}\n.filtros[_ngcontent-%COMP%]   .filtros-topo[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding-bottom: 16px;\n  border-bottom: 1px solid #efefef;\n}\n.filtros[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 600;\n  color: #013c25;\n}\n.filtros[_ngcontent-%COMP%]   fieldset[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 0 0 20px;\n  border: 0;\n  border-bottom: 1px solid #efefef;\n}\n.filtros[_ngcontent-%COMP%]   legend[_ngcontent-%COMP%] {\n  float: left;\n  width: 100%;\n  padding: 20px 0 16px;\n  font-size: 14px;\n  font-weight: 600;\n  color: #013c25;\n}\n.filtros[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  clear: both;\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 7px 0;\n  font-size: 14px;\n  cursor: pointer;\n}\n.filtros[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%] {\n  flex: 0 0 18px;\n  width: 18px;\n  height: 18px;\n  margin: 0;\n  accent-color: #03814f;\n}\n.filtros[_ngcontent-%COMP%]   .busca-orgao[_ngcontent-%COMP%] {\n  clear: both;\n  box-sizing: border-box;\n  width: 100%;\n  height: 40px;\n  margin-bottom: 14px;\n  padding: 0 11px;\n  background: #fafafa;\n  border: 1px solid #d9d9d9;\n  border-radius: 4px;\n  font-size: 13px;\n}\n.filtros[_ngcontent-%COMP%]   .link[_ngcontent-%COMP%] {\n  clear: both;\n}\n.filtros[_ngcontent-%COMP%]   .aplicar[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 44px;\n  margin-top: 24px;\n  border: 0;\n  border-radius: 4px;\n  background: #03814f;\n  color: #fdfdfd;\n  font-size: 14px;\n  font-weight: 600;\n}\n.filtros[_ngcontent-%COMP%]   .dica[_ngcontent-%COMP%] {\n  margin-top: 24px;\n  font-size: 12px;\n}\n\n.link[_ngcontent-%COMP%] {\n  display: block;\n  padding: 6px 0 0;\n  border: 0;\n  background: none;\n  font-size: 13px;\n  font-weight: 600;\n  color: #02653e;\n}\n\n.resultados[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n\n.resultados-topo[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 16px;\n}\n.resultados-topo[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 24px;\n  font-weight: 600;\n  color: #013c25;\n}\n.resultados-topo[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  font-size: 14px;\n}\n\n.ordenar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  height: 44px;\n  padding: 0 8px 0 13px;\n  background: #fdfdfd;\n  border: 1px solid #d9d9d9;\n  border-radius: 4px;\n  font-size: 14px;\n  white-space: nowrap;\n}\n.ordenar[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  border: 0;\n  background: transparent;\n  font-size: 14px;\n  color: #646464;\n  cursor: pointer;\n}\n\n.abas[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  margin: 18px 0 24px;\n  border-bottom: 1px solid #efefef;\n}\n.abas[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  padding: 8px 16px 14px;\n  border: 0;\n  border-bottom: 3px solid transparent;\n  background: none;\n  font-size: 14px;\n  color: #646464;\n}\n.abas[_ngcontent-%COMP%]   button.ativa[_ngcontent-%COMP%] {\n  border-bottom-color: #03814f;\n  font-weight: 600;\n  color: #02653e;\n}\n\n.grade[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 24px;\n}\n\n.card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  padding: 18px 23px 20px;\n  background: #fdfdfd;\n  border: 1px solid #d9d9d9;\n  border-radius: 4px;\n  cursor: pointer;\n}\n.card[_ngcontent-%COMP%]:hover {\n  border-color: #03814f;\n}\n.card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin-top: 16px;\n  font-size: 20px;\n  font-weight: 600;\n  color: #013c25;\n}\n.card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: inherit;\n  text-decoration: none;\n}\n\n.selo[_ngcontent-%COMP%], .formatos[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  padding: 5px 10px;\n  border-radius: 3px;\n  background: #e6f4ee;\n  font-size: 11px;\n  font-weight: 600;\n  color: #02653e;\n}\n\n.formatos[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n\n.painel[_ngcontent-%COMP%] {\n  position: relative;\n  align-self: stretch;\n  margin-top: 20px;\n}\n.painel[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 220px;\n  object-fit: cover;\n  border-radius: 7px;\n}\n.painel[_ngcontent-%COMP%]   .sobre[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 10px;\n  right: 7px;\n  gap: 4px;\n}\n.painel[_ngcontent-%COMP%]   .sobre[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  border-radius: 100px;\n  color: #36434d;\n}\n\n.numeros[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-self: stretch;\n  margin-top: 10px;\n  font-size: 13px;\n  color: #838383;\n}\n.numeros[_ngcontent-%COMP%]   .acesso[_ngcontent-%COMP%] {\n  color: #038e57;\n}\n\n.orgao-produto[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  font-size: 14px;\n  font-weight: 500;\n  color: #000;\n}\n\n.quantidade[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  font-size: 14px;\n  font-weight: 600;\n  color: #02653e;\n}\n\n.atualizado[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  font-size: 14px;\n  color: #36434d;\n}\n\n.orgao[_ngcontent-%COMP%] {\n  margin-top: 12px;\n  font-size: 12px;\n  font-weight: 500;\n  color: #02653e;\n}\n\n.descricao[_ngcontent-%COMP%] {\n  margin: 12px 0 24px;\n  font-size: 14px;\n}\n\n.rodape[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n  align-self: stretch;\n  margin-top: auto;\n}\n\n.ver[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: #02653e;\n  white-space: nowrap;\n}\n\n.vazio[_ngcontent-%COMP%] {\n  padding: 40px 0;\n  text-align: center;\n  font-size: 14px;\n}\n\n.paginacao[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n  margin-top: 32px;\n  font-size: 14px;\n}\n.paginacao[_ngcontent-%COMP%]   nav[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.paginacao[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  min-width: 40px;\n  height: 40px;\n  padding: 0 14px;\n  background: #fdfdfd;\n  border: 1px solid #d9d9d9;\n  border-radius: 4px;\n  font-size: 13px;\n  color: #02653e;\n}\n.paginacao[_ngcontent-%COMP%]   button.ativa[_ngcontent-%COMP%] {\n  background: #03814f;\n  border-color: #03814f;\n  color: #fdfdfd;\n  font-weight: 600;\n}\n\n@media (max-width: 1024px) {\n  .grade[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n@media (max-width: 768px) {\n  .corpo[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .filtros[_ngcontent-%COMP%] {\n    flex-basis: auto;\n  }\n  .resultados-topo[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n}"]
    });
  }
}

/***/ },

/***/ 4845
/*!*******************************************************!*\
  !*** ./src/app/pages/portal/portal-routing.module.ts ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PortalRoutingModule: () => (/* binding */ PortalRoutingModule)
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/router */ 49870);
/* harmony import */ var _components_home_home_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./components/home/home.component */ 92791);
/* harmony import */ var _components_dados_detalhe_dados_detalhe_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/dados-detalhe/dados-detalhe.component */ 67199);
/* harmony import */ var _components_produto_detalhe_produto_detalhe_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./components/produto-detalhe/produto-detalhe.component */ 82607);
/* harmony import */ var _components_resultado_busca_resultado_busca_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./components/resultado-busca/resultado-busca.component */ 50535);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 17705);







const routes = [{
  path: 'busca',
  component: _components_resultado_busca_resultado_busca_component__WEBPACK_IMPORTED_MODULE_4__.ResultadoBuscaComponent
}, {
  path: 'home',
  component: _components_home_home_component__WEBPACK_IMPORTED_MODULE_1__.HomeComponent
}, {
  path: 'dado/:id',
  component: _components_dados_detalhe_dados_detalhe_component__WEBPACK_IMPORTED_MODULE_2__.DadosDetalheComponent
}, {
  path: 'produto/:id',
  component: _components_produto_detalhe_produto_detalhe_component__WEBPACK_IMPORTED_MODULE_3__.ProdutoDetalheComponent
}, {
  path: '',
  redirectTo: 'home',
  pathMatch: 'full'
}];
class PortalRoutingModule {
  static {
    this.ɵfac = function PortalRoutingModule_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || PortalRoutingModule)();
    };
  }
  static {
    this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineNgModule"]({
      type: PortalRoutingModule
    });
  }
  static {
    this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjector"]({
      imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule.forChild(routes), _angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
    });
  }
}
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵsetNgModuleScope"](PortalRoutingModule, {
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule],
    exports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  });
})();

/***/ },

/***/ 30100
/*!***********************************************!*\
  !*** ./src/app/pages/portal/portal.module.ts ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PortalModule: () => (/* binding */ PortalModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var _portal_routing_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./portal-routing.module */ 4845);
/* harmony import */ var _components_home_home_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/home/home.component */ 92791);
/* harmony import */ var _components_filter_filter_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./components/filter/filter.component */ 20233);
/* harmony import */ var primeng_multiselect__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! primeng/multiselect */ 56296);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/shared/shared.module */ 93887);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ngx-translate/core */ 68018);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! primeng/button */ 81141);
/* harmony import */ var primeng_calendar__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! primeng/calendar */ 61003);
/* harmony import */ var _components_buscar_buscar_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./components/buscar/buscar.component */ 52765);
/* harmony import */ var _components_orgaos_orgaos_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./components/orgaos/orgaos.component */ 71959);
/* harmony import */ var _components_buscar_adicional_buscar_adicional_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./components/buscar-adicional/buscar-adicional.component */ 72463);
/* harmony import */ var primeng_dropdown__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! primeng/dropdown */ 88150);
/* harmony import */ var _components_noticias_noticias_component__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./components/noticias/noticias.component */ 59925);
/* harmony import */ var primeng_dialog__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! primeng/dialog */ 86781);
/* harmony import */ var primeng_inputtext__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! primeng/inputtext */ 22242);
/* harmony import */ var primeng_textarea__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! primeng/textarea */ 70063);
/* harmony import */ var _components_buscar_adicional_modal_busca_avancada_modal_busca_avancada_modal_component__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ./components/buscar-adicional/modal/busca-avancada-modal/busca-avancada-modal.component */ 50033);
/* harmony import */ var _components_dados_detalhe_dados_detalhe_component__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ./components/dados-detalhe/dados-detalhe.component */ 67199);
/* harmony import */ var _components_conjunto_sugestoes_conjunto_sugestoes_component__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ./components/conjunto-sugestoes/conjunto-sugestoes.component */ 51719);
/* harmony import */ var _components_produto_detalhe_produto_detalhe_component__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ./components/produto-detalhe/produto-detalhe.component */ 82607);
/* harmony import */ var primeng_progressspinner__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! primeng/progressspinner */ 7515);
/* harmony import */ var primeng_carousel__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! primeng/carousel */ 16743);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @angular/core */ 17705);

























class PortalModule {
  static {
    this.ɵfac = function PortalModule_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || PortalModule)();
    };
  }
  static {
    this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵdefineNgModule"]({
      type: PortalModule
    });
  }
  static {
    this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵdefineInjector"]({
      imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _portal_routing_module__WEBPACK_IMPORTED_MODULE_1__.PortalRoutingModule, src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_6__.SharedModule, primeng_button__WEBPACK_IMPORTED_MODULE_8__.ButtonModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_7__.TranslateModule, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule, primeng_multiselect__WEBPACK_IMPORTED_MODULE_4__.MultiSelectModule, primeng_calendar__WEBPACK_IMPORTED_MODULE_9__.CalendarModule, primeng_dropdown__WEBPACK_IMPORTED_MODULE_13__.DropdownModule, primeng_dialog__WEBPACK_IMPORTED_MODULE_15__.DialogModule, primeng_inputtext__WEBPACK_IMPORTED_MODULE_16__.InputTextModule, primeng_textarea__WEBPACK_IMPORTED_MODULE_17__.TextareaModule, primeng_progressspinner__WEBPACK_IMPORTED_MODULE_22__.ProgressSpinnerModule, primeng_carousel__WEBPACK_IMPORTED_MODULE_23__.CarouselModule]
    });
  }
}
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵsetNgModuleScope"](PortalModule, {
    declarations: [_components_home_home_component__WEBPACK_IMPORTED_MODULE_2__.HomeComponent, _components_filter_filter_component__WEBPACK_IMPORTED_MODULE_3__.FilterComponent, _components_buscar_buscar_component__WEBPACK_IMPORTED_MODULE_10__.BuscarComponent, _components_orgaos_orgaos_component__WEBPACK_IMPORTED_MODULE_11__.OrgaosComponent, _components_buscar_adicional_buscar_adicional_component__WEBPACK_IMPORTED_MODULE_12__.BuscarAdicionalComponent, _components_noticias_noticias_component__WEBPACK_IMPORTED_MODULE_14__.NoticiasComponent, _components_buscar_adicional_modal_busca_avancada_modal_busca_avancada_modal_component__WEBPACK_IMPORTED_MODULE_18__.BuscaAvancadaModalComponent, _components_dados_detalhe_dados_detalhe_component__WEBPACK_IMPORTED_MODULE_19__.DadosDetalheComponent, _components_conjunto_sugestoes_conjunto_sugestoes_component__WEBPACK_IMPORTED_MODULE_20__.ConjuntoSugestoesComponent, _components_produto_detalhe_produto_detalhe_component__WEBPACK_IMPORTED_MODULE_21__.ProdutoDetalheComponent],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _portal_routing_module__WEBPACK_IMPORTED_MODULE_1__.PortalRoutingModule, src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_6__.SharedModule, primeng_button__WEBPACK_IMPORTED_MODULE_8__.ButtonModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_7__.TranslateModule, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule, primeng_multiselect__WEBPACK_IMPORTED_MODULE_4__.MultiSelectModule, primeng_calendar__WEBPACK_IMPORTED_MODULE_9__.CalendarModule, primeng_dropdown__WEBPACK_IMPORTED_MODULE_13__.DropdownModule, primeng_dialog__WEBPACK_IMPORTED_MODULE_15__.DialogModule, primeng_inputtext__WEBPACK_IMPORTED_MODULE_16__.InputTextModule, primeng_textarea__WEBPACK_IMPORTED_MODULE_17__.TextareaModule, primeng_progressspinner__WEBPACK_IMPORTED_MODULE_22__.ProgressSpinnerModule, primeng_carousel__WEBPACK_IMPORTED_MODULE_23__.CarouselModule]
  });
})();

/***/ },

/***/ 50544
/*!*******************************************************!*\
  !*** ./src/app/shared/utils/data-atualizacao.util.ts ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   dataAtualizacaoEfetiva: () => (/* binding */ dataAtualizacaoEfetiva)
/* harmony export */ });
/**
 * Normaliza uma data da API para comparação até os segundos
 * (ignora milissegundos/fuso e o separador "T").
 */
function normalizarInstante(valor) {
  return valor.trim().replace('T', ' ').replace(/(\d{2}:\d{2}:\d{2})[.,]\d+/, '$1').replace(/(Z|[+-]\d{2}:?\d{2})$/, '');
}
/** A data traz horário (ex.: "2026-11-10T10:00:00" ou "10/11/2026 17:16:44"), não só o dia. */
function possuiHorario(valor) {
  return /\d{1,2}:\d{2}/.test(valor);
}
function dataAtualizacaoEfetiva(atualizacao, criacao) {
  if (!atualizacao?.trim()) {
    return null;
  }
  if (criacao?.trim() && possuiHorario(atualizacao) && possuiHorario(criacao) && normalizarInstante(atualizacao) === normalizarInstante(criacao)) {
    return null;
  }
  return atualizacao;
}

/***/ }

}]);