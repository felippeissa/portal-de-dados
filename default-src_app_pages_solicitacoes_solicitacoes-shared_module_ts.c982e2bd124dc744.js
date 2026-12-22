"use strict";
(self["webpackChunkultima_cli"] = self["webpackChunkultima_cli"] || []).push([["default-src_app_pages_solicitacoes_solicitacoes-shared_module_ts"],{

/***/ 36512
/*!***********************************************************************************!*\
  !*** ./src/app/modules/core/services/aprovar-rejeitar/aprovarRejeitar.service.ts ***!
  \***********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AprovarRejeitarService: () => (/* binding */ AprovarRejeitarService)
/* harmony export */ });
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common/http */ 58989);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 17705);




class AprovarRejeitarService {
  constructor(http) {
    this.http = http;
    this.apiUrl = src_environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.apiAprovarRejeitar;
  }
  aprovarSolicitacao(solicitacaoId, idConjuntoDado, justificativa) {
    const payload = {
      status: 'APROVADA',
      justificativa: justificativa || `Permissão ao conjunto de dados concedida com sucesso.`,
      idConjuntoDado
    };
    return this.processar(idConjuntoDado, payload);
  }
  rejeitarSolicitacao(solicitacaoId, idConjuntoDado, justificativa) {
    if (!justificativa || justificativa.trim().length === 0) {
      throw new Error('Justificativa é obrigatória para rejeição');
    }
    const payload = {
      status: 'REJEITADA',
      justificativa: justificativa.trim(),
      idConjuntoDado
    };
    return this.processar(idConjuntoDado, payload);
  }
  processar(idConjuntoDado, payload) {
    const headers = new _angular_common_http__WEBPACK_IMPORTED_MODULE_0__.HttpHeaders({
      'Content-Type': 'application/json'
    });
    const url = `${this.apiUrl}/${idConjuntoDado}`;
    return this.http.post(url, payload, {
      headers
    });
  }
  static {
    this.ɵfac = function AprovarRejeitarService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || AprovarRejeitarService)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_0__.HttpClient));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
      token: AprovarRejeitarService,
      factory: AprovarRejeitarService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ },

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

/***/ 4680
/*!***********************************************************************************************************************************!*\
  !*** ./src/app/pages/solicitacoes/components/solicitacoes/modal/detalhe-solicitacao-modal/detalhe-solicitacao-modal.component.ts ***!
  \***********************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DetalheSolicitacaoModalComponent: () => (/* binding */ DetalheSolicitacaoModalComponent)
/* harmony export */ });
/* harmony import */ var _justificativa_rejeicao_modal_justificativa_rejeicao_modal_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../justificativa-rejeicao-modal/justificativa-rejeicao-modal.component */ 55208);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var primeng_dynamicdialog__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! primeng/dynamicdialog */ 32100);
/* harmony import */ var primeng_api__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! primeng/api */ 5779);
/* harmony import */ var src_app_modules_core_services_aprovar_rejeitar_aprovarRejeitar_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/modules/core/services/aprovar-rejeitar/aprovarRejeitar.service */ 36512);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! primeng/button */ 81141);
/* harmony import */ var primeng_tag__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! primeng/tag */ 20935);








const _c0 = a0 => ({
  "grid-three-columns": a0
});
const _c1 = a0 => ({
  "date-right": a0
});
function DetalheSolicitacaoModalComponent_div_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 11)(1, "label", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2, "Respons\u00E1vel pela solicita\u00E7\u00E3o");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "div", 13)(4, "span", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r0.solicitacao.nomeAprovador);
  }
}
function DetalheSolicitacaoModalComponent_div_33_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 11)(1, "label", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2, "Processada em");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "div", 13)(4, "span", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r0.solicitacao.dataRetorno);
  }
}
function DetalheSolicitacaoModalComponent_div_34_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 11)(1, "label", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2, "Justificativa da Rejei\u00E7\u00E3o");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "div", 27)(4, "p", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", ctx_r0.solicitacao.descricaoUltimoEvento, " ");
  }
}
function DetalheSolicitacaoModalComponent_ng_container_41_ng_container_1_ng_container_5_span_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "span", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const campo_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](campo_r3.descricao);
  }
}
function DetalheSolicitacaoModalComponent_ng_container_41_ng_container_1_ng_container_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "button", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function DetalheSolicitacaoModalComponent_ng_container_41_ng_container_1_ng_container_5_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r2);
      const campo_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r0.abrirArquivo(campo_r3.valor));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2, " BAIXAR ARQUIVO ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](3, DetalheSolicitacaoModalComponent_ng_container_41_ng_container_1_ng_container_5_span_3_Template, 2, 1, "span", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const campo_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", campo_r3.descricao);
  }
}
function DetalheSolicitacaoModalComponent_ng_container_41_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "div", 28)(2, "h3", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3, "Arquivo da Solicita\u00E7\u00E3o");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](4, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](5, DetalheSolicitacaoModalComponent_ng_container_41_ng_container_1_ng_container_5_Template, 4, 1, "ng-container", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const campo_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]().$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", campo_r3.valor)("ngIfElse", ctx_r0.arquivoNaoEnviadoTop);
  }
}
function DetalheSolicitacaoModalComponent_ng_container_41_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](1, DetalheSolicitacaoModalComponent_ng_container_41_ng_container_1_Template, 6, 2, "ng-container", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const campo_r3 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", campo_r3.tipo === "UPLOAD_ARQUIVO" && campo_r3.valor);
  }
}
function DetalheSolicitacaoModalComponent_div_42_ng_container_4_div_1_span_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "span", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
}
function DetalheSolicitacaoModalComponent_div_42_ng_container_4_div_1_span_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "span", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const campo_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", campo_r4.descricaoAjuda || campo_r4.descricao, " ");
  }
}
function DetalheSolicitacaoModalComponent_div_42_ng_container_4_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 11)(1, "div", 38)(2, "label", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](4, DetalheSolicitacaoModalComponent_div_42_ng_container_4_div_1_span_4_Template, 2, 0, "span", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](5, "label", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](6, "input", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](7, DetalheSolicitacaoModalComponent_div_42_ng_container_4_div_1_span_7_Template, 2, 1, "span", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const campo_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]().$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", campo_r4.label, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", campo_r4.obrigatorio);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("checked", ctx_r0.valorBooleano(campo_r4.valor));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", campo_r4.descricaoAjuda || campo_r4.descricao);
  }
}
function DetalheSolicitacaoModalComponent_div_42_ng_container_4_div_2_span_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "span", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
}
function DetalheSolicitacaoModalComponent_div_42_ng_container_4_div_2_div_7_span_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "span", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const campo_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](campo_r4.maxCaracteres);
  }
}
function DetalheSolicitacaoModalComponent_div_42_ng_container_4_div_2_div_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 46)(1, "span", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](3, DetalheSolicitacaoModalComponent_div_42_ng_container_4_div_2_div_7_span_3_Template, 2, 1, "span", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const campo_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](campo_r4.descricao);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", campo_r4.maxCaracteres);
  }
}
function DetalheSolicitacaoModalComponent_div_42_ng_container_4_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 11)(1, "label", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](3, DetalheSolicitacaoModalComponent_div_42_ng_container_4_div_2_span_3_Template, 2, 0, "span", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "div", 13)(5, "span", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](7, DetalheSolicitacaoModalComponent_div_42_ng_container_4_div_2_div_7_Template, 4, 2, "div", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    let tmp_6_0;
    const campo_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", campo_r4.label, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", campo_r4.obrigatorio);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"]((tmp_6_0 = campo_r4.valor) !== null && tmp_6_0 !== undefined ? tmp_6_0 : "\u2014");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", campo_r4.descricao || campo_r4.maxCaracteres);
  }
}
function DetalheSolicitacaoModalComponent_div_42_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](1, DetalheSolicitacaoModalComponent_div_42_ng_container_4_div_1_Template, 8, 4, "div", 15)(2, DetalheSolicitacaoModalComponent_div_42_ng_container_4_div_2_Template, 8, 4, "div", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const campo_r4 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", campo_r4.tipo !== "UPLOAD_ARQUIVO" && (campo_r4.tipo === "BOOLEANO" || campo_r4.tipo === "SIM_NAO"));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", campo_r4.tipo !== "UPLOAD_ARQUIVO" && campo_r4.tipo !== "BOOLEANO" && campo_r4.tipo !== "SIM_NAO" && campo_r4.valor !== null && campo_r4.valor !== undefined && campo_r4.valor !== "");
  }
}
function DetalheSolicitacaoModalComponent_div_42_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 35)(1, "h3", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2, "Campos Preenchidos");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "div", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](4, DetalheSolicitacaoModalComponent_div_42_ng_container_4_Template, 3, 2, "ng-container", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngForOf", ctx_r0.solicitacao.camposPreenchidos);
  }
}
function DetalheSolicitacaoModalComponent_ng_container_44_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "p-button", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("onClick", function DetalheSolicitacaoModalComponent_ng_container_44_Template_p_button_onClick_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r5);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r0.rejeitar());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](2, "p-button", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("onClick", function DetalheSolicitacaoModalComponent_ng_container_44_Template_p_button_onClick_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r5);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r0.aprovar());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("loading", ctx_r0.isProcessing);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("loading", ctx_r0.isProcessing);
  }
}
function DetalheSolicitacaoModalComponent_ng_container_45_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "p-button", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("onClick", function DetalheSolicitacaoModalComponent_ng_container_45_Template_p_button_onClick_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r6);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r0.fechar());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainerEnd"]();
  }
}
class DetalheSolicitacaoModalComponent {
  // ✅ Getter para verificar se a solicitação foi rejeitada
  get isRejeitada() {
    return this.solicitacao?.status === 'REJEITADA';
  }
  get temCamposNaoUpload() {
    return this.solicitacao?.camposPreenchidos?.some(c => c.tipo !== 'UPLOAD_ARQUIVO') ?? false;
  }
  valorBooleano(valor) {
    if (typeof valor === 'boolean') {
      return valor;
    }
    if (typeof valor === 'string') {
      return valor.toLowerCase() === 'true' || valor.toLowerCase() === 'sim';
    }
    return false;
  }
  constructor(ref, config, dialogService, messageService, aprovarRejeitarService) {
    this.ref = ref;
    this.config = config;
    this.dialogService = dialogService;
    this.messageService = messageService;
    this.aprovarRejeitarService = aprovarRejeitarService;
    this.isProcessing = false;
    this.isReadOnly = false;
    this.TIPO_CAMPO_ORDER = {
      UPLOAD_ARQUIVO: 0,
      TEXTO_CURTO: 1,
      TEXTO_LONGO: 2,
      NUMERO: 3,
      EMAIL: 4,
      DATA: 5,
      SIM_NAO: 6,
      BOOLEANO: 6
    };
    this.solicitacao = this.config.data?.solicitacao;
  }
  ngOnInit() {
    console.log('DetalheSolicitacaoModalComponent initialized with data:', this.solicitacao);
    this.validateSolicitacao();
    this.checkClassificacaoReadOnly();
    this.solicitacao.camposPreenchidos = this.mapCamposFormulario(this.solicitacao.camposFormularioComResposta ?? []);
  }
  mapCamposFormulario(campos) {
    return campos.map(c => ({
      id: c.idCampoFormulario,
      label: c.nomeCampo,
      tipo: c.tipoCampo,
      valor: c.valorCampo,
      obrigatorio: c.indiCampoObrigatorio === 'S',
      descricao: c.descCampo || undefined,
      descricaoAjuda: c.descTextoExplicativo || undefined,
      maxCaracteres: c.numrMaximoCaractere ?? undefined,
      urlTemplate: c.descUrlArquivoTemplate ?? undefined,
      tiposArquivoAceito: c.tipoArquivoAceito?.length ? c.tipoArquivoAceito : undefined
    })).sort((a, b) => {
      const ia = this.TIPO_CAMPO_ORDER[a.tipo] ?? 99;
      const ib = this.TIPO_CAMPO_ORDER[b.tipo] ?? 99;
      return ia - ib;
    });
  }
  checkClassificacaoReadOnly() {
    const idClassificacao = this.solicitacao.idClassificacao;
    const status = this.solicitacao.status;
    const classificacoesEditaveis = [2, 3, 4];
    const podeEditar = classificacoesEditaveis.includes(idClassificacao) && status === 'EM_ANALISE';
    this.isReadOnly = !podeEditar;
  }
  getClassificacaoSeverity() {
    const classificacao = this.solicitacao.statClassificacao?.toLowerCase();
    const severityMap = {
      específico: 'warning',
      especifico: 'warning',
      institucional: 'warning',
      geral: 'info',
      confidencial: 'danger'
    };
    return severityMap[classificacao] || 'warning';
  }
  aprovar() {
    if (this.isProcessing) {
      return;
    }
    this.isProcessing = true;
    const solicitacaoId = this.solicitacao.id;
    const idConjuntoDado = this.solicitacao.idConjuntoDado;
    this.aprovarRejeitarService.aprovarSolicitacao(solicitacaoId, idConjuntoDado).subscribe({
      next: response => {
        this.handleSuccess(response, 'APROVADA');
      },
      error: error => {
        this.handleError(error, 'aprovar');
      }
    });
  }
  rejeitar() {
    if (this.isProcessing) {
      return;
    }
    this.justificativaModalRef = this.dialogService.open(_justificativa_rejeicao_modal_justificativa_rejeicao_modal_component__WEBPACK_IMPORTED_MODULE_0__.JustificativaRejeicaoModalComponent, {
      showHeader: false,
      width: '550px',
      contentStyle: {
        'max-height': '90vh',
        overflow: 'hidden',
        padding: '0'
      },
      baseZIndex: 10001,
      styleClass: 'custom-modal-justificativa',
      dismissableMask: false
    });
    this.justificativaModalRef.onClose.subscribe(result => {
      if (result?.confirmado && result?.justificativa) {
        this.processarRejeicao(result.justificativa);
      }
    });
  }
  processarRejeicao(justificativa) {
    this.isProcessing = true;
    const solicitacaoId = this.solicitacao.id;
    const idConjuntoDado = this.solicitacao.idConjuntoDado;
    this.aprovarRejeitarService.rejeitarSolicitacao(solicitacaoId, idConjuntoDado, justificativa).subscribe({
      next: response => {
        this.handleSuccess(response, 'REJEITADA');
      },
      error: error => {
        this.handleError(error, 'rejeitar');
      }
    });
  }
  handleSuccess(response, action) {
    this.isProcessing = false;
    const mensagens = {
      APROVADA: {
        severity: 'success',
        summary: 'Sucesso',
        detail: 'Solicitação aprovada com sucesso!'
      },
      REJEITADA: {
        severity: 'info',
        summary: 'Rejeitada',
        detail: 'Solicitação rejeitada.'
      }
    };
    this.ref.close({
      action,
      solicitacaoId: this.solicitacao.id,
      response
    });
  }
  handleError(error, acao) {
    this.isProcessing = false;
    console.error(`Erro ao ${acao} solicitação:`, error);
    this.messageService.add({
      severity: 'error',
      summary: 'Erro',
      detail: error?.error?.mensagem || `Não foi possível ${acao} a solicitação. Tente novamente.`
    });
  }
  extrairNomeArquivo(url) {
    return url?.split('/').pop() || url;
  }
  abrirArquivo(url) {
    if (!url) {
      return;
    }
    const nomeArquivo = url.split('/').pop() || 'arquivo';
    fetch(url).then(res => res.blob()).then(blob => {
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = nomeArquivo;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(blobUrl);
    }).catch(() => window.open(url, '_blank'));
  }
  fechar() {
    this.ref.close(null);
  }
  validateSolicitacao() {
    if (!this.solicitacao) {
      console.error('Dados da solicitação não fornecidos');
      this.fechar();
    }
  }
  static {
    this.ɵfac = function DetalheSolicitacaoModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || DetalheSolicitacaoModalComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](primeng_dynamicdialog__WEBPACK_IMPORTED_MODULE_2__.DynamicDialogRef), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](primeng_dynamicdialog__WEBPACK_IMPORTED_MODULE_2__.DynamicDialogConfig), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](primeng_dynamicdialog__WEBPACK_IMPORTED_MODULE_2__.DialogService), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](primeng_api__WEBPACK_IMPORTED_MODULE_3__.MessageService), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](src_app_modules_core_services_aprovar_rejeitar_aprovarRejeitar_service__WEBPACK_IMPORTED_MODULE_4__.AprovarRejeitarService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
      type: DetalheSolicitacaoModalComponent,
      selectors: [["app-detalhe-solicitacao-modal"]],
      standalone: false,
      decls: 46,
      vars: 22,
      consts: [[1, "detalhe-modal"], [1, "modal-header"], [1, "modal-title"], [1, "pi", "pi-times-circle", "btn-close", 3, "click"], [1, "modal-body"], [1, "user-info"], [1, "user-avatar-wrapper"], ["aria-label", "avatar", 1, "user-avatar", 3, "src", "alt"], [1, "user-details"], [1, "user-name"], [1, "user-role"], [1, "field-section"], [1, "field-label"], [1, "field-content"], [1, "field-text"], ["class", "field-section", 4, "ngIf"], [1, "grid-fields", 3, "ngClass"], [1, "classification-wrapper"], ["styleClass", "classification-badge", 3, "value", "severity"], [1, "field-section", 3, "ngClass"], ["class", "field-section ", 4, "ngIf"], [1, "justification-content"], [1, "justification-text"], [4, "ngFor", "ngForOf"], ["class", "campos-preenchidos-section", 4, "ngIf"], [1, "modal-actions"], [4, "ngIf"], [1, "justification-content", "rejeitar"], [1, "arquivo-solicitacao-section"], [1, "arquivo-section-title"], [1, "arquivo-section-divider"], [4, "ngIf", "ngIfElse"], ["type", "button", 1, "btn-download", 3, "click"], ["class", "attachment-hint", 4, "ngIf"], [1, "attachment-hint"], [1, "campos-preenchidos-section"], [1, "section-divider-title"], [1, "campos-list"], [1, "campo-booleano-row"], ["class", "required", 4, "ngIf"], [1, "chk", "chk--switch"], ["type", "checkbox", "disabled", "", 3, "checked"], ["class", "field-hint", 4, "ngIf"], [1, "required"], [1, "field-hint"], ["class", "field-footer", 4, "ngIf"], [1, "field-footer"], ["class", "field-count", 4, "ngIf"], [1, "field-count"], ["label", "Rejeitar", "styleClass", "p-button-outlined btn-rejeitar", 3, "onClick", "loading"], ["label", "Aprovar", "styleClass", "p-button-success btn-aprovar", 3, "onClick", "loading"], ["label", "Ok", "styleClass", "p-button-success btn-ok", 3, "onClick"]],
      template: function DetalheSolicitacaoModalComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "h2", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3, "Detalhes");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "i", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function DetalheSolicitacaoModalComponent_Template_i_click_4_listener() {
            return ctx.fechar();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](5, "div", 4)(6, "div", 5)(7, "div", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](8, "img", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](9, "div", 8)(10, "h3", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](11);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](12, "p", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](13);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](14, "div", 11)(15, "label", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](16, "Conjunto");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](17, "div", 13)(18, "span", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](19);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](20, DetalheSolicitacaoModalComponent_div_20_Template, 6, 1, "div", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](21, "div", 16)(22, "div", 11)(23, "label", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](24, "Classifica\u00E7\u00E3o");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](25, "div", 17);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](26, "p-tag", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](27, "div", 19)(28, "label", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](29, "Data da Solicita\u00E7\u00E3o");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](30, "div", 13)(31, "span", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](32);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](33, DetalheSolicitacaoModalComponent_div_33_Template, 6, 1, "div", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](34, DetalheSolicitacaoModalComponent_div_34_Template, 6, 1, "div", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](35, "div", 11)(36, "label", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](37, "Justificativa Enviada");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](38, "div", 21)(39, "p", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](40);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](41, DetalheSolicitacaoModalComponent_ng_container_41_Template, 2, 1, "ng-container", 23)(42, DetalheSolicitacaoModalComponent_div_42_Template, 5, 1, "div", 24);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](43, "div", 25);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](44, DetalheSolicitacaoModalComponent_ng_container_44_Template, 3, 2, "ng-container", 26)(45, DetalheSolicitacaoModalComponent_ng_container_45_Template, 2, 0, "ng-container", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("src", ctx.solicitacao.fotoUsuario || "assets/images/foto-padrao.svg", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsanitizeUrl"])("alt", ctx.solicitacao.nomeUsuario);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx.solicitacao.nomeUsuario);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx.solicitacao.cargoUsuario);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx.solicitacao.tituloConjunto);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.solicitacao.status !== "EM_ANALISE");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngClass", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpureFunction1"](18, _c0, ctx.isReadOnly));
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("value", ctx.solicitacao.statClassificacao)("severity", ctx.getClassificacaoSeverity());
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngClass", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpureFunction1"](20, _c1, !ctx.isReadOnly));
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx.solicitacao.dataSolicitacao);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.isReadOnly && ctx.solicitacao.dataRetorno);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.isRejeitada && ctx.solicitacao.descricaoUltimoEvento);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", ctx.solicitacao.justificativa, " ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngForOf", ctx.solicitacao.camposPreenchidos);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.temCamposNaoUpload);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", !ctx.isReadOnly);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.isReadOnly);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.NgClass, _angular_common__WEBPACK_IMPORTED_MODULE_5__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_5__.NgIf, primeng_button__WEBPACK_IMPORTED_MODULE_6__.Button, primeng_tag__WEBPACK_IMPORTED_MODULE_7__.Tag],
      styles: [".detalhe-modal[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  width: 100%;\n  max-height: 90vh;\n  background: white;\n  overflow: hidden;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 32px;\n  border-bottom: 1px solid #D1D1D6;\n  background: white;\n  min-height: 72px;\n}\n@media (max-width: 576px) {\n  .detalhe-modal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%] {\n    padding: 24px 16px;\n    min-height: 64px;\n  }\n}\n.detalhe-modal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .modal-title[_ngcontent-%COMP%] {\n  font-family: \"Inter\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\n  font-size: 24px;\n  font-weight: 700;\n  color: #18181B;\n  margin: 0;\n  line-height: 1;\n  display: flex;\n  align-items: center;\n}\n@media (max-width: 576px) {\n  .detalhe-modal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .modal-title[_ngcontent-%COMP%] {\n    font-size: 20px;\n    line-height: 1;\n  }\n}\n.detalhe-modal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .btn-close[_ngcontent-%COMP%] {\n  font-size: 24px;\n  color: #6B7280;\n  cursor: pointer;\n  transition: color 0.2s ease;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   .btn-close[_ngcontent-%COMP%]:hover {\n  color: #18181B;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%] {\n  padding: 32px;\n  overflow-y: auto;\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n  width: 100%;\n}\n@media (max-width: 576px) {\n  .detalhe-modal[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%] {\n    padding: 24px 16px;\n    gap: 20px;\n  }\n}\n.detalhe-modal[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 6px;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: transparent;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: #d1d1d1;\n  border-radius: 3px;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover {\n  background: #b1b1b1;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .user-info[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 16px;\n  background: #FAFAFA;\n  border-radius: 8px;\n}\n@media (max-width: 576px) {\n  .detalhe-modal[_ngcontent-%COMP%]   .user-info[_ngcontent-%COMP%] {\n    padding: 12px;\n  }\n}\n.detalhe-modal[_ngcontent-%COMP%]   .user-info[_ngcontent-%COMP%]   .user-avatar-wrapper[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  width: 48px;\n  height: 48px;\n  border-radius: 50%;\n  overflow: hidden;\n  background: #F4F4F4;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .user-info[_ngcontent-%COMP%]   .user-avatar-wrapper[_ngcontent-%COMP%]   .user-avatar[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .user-info[_ngcontent-%COMP%]   .user-details[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .user-info[_ngcontent-%COMP%]   .user-details[_ngcontent-%COMP%]   .user-name[_ngcontent-%COMP%] {\n  font-family: \"Public Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\n  font-size: 16px;\n  font-weight: 700;\n  color: #18181B;\n  margin: 0 0 4px 0;\n  line-height: 1.3;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .user-info[_ngcontent-%COMP%]   .user-details[_ngcontent-%COMP%]   .user-role[_ngcontent-%COMP%] {\n  font-family: \"Public Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\n  font-size: 14px;\n  font-weight: 500;\n  color: #3F3F46;\n  margin: 0;\n  line-height: 1.3;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .field-section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .field-section.date-right[_ngcontent-%COMP%] {\n  grid-column: 3;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .field-section[_ngcontent-%COMP%]   .field-label[_ngcontent-%COMP%] {\n  font-family: \"Public Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\n  font-size: 14px;\n  font-weight: 600;\n  color: #18181B;\n  margin: 0;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .field-section[_ngcontent-%COMP%]   .field-content[_ngcontent-%COMP%] {\n  padding: 12px 16px;\n  background: #F4F4F4;\n  border: 1px solid #E4E4E7;\n  border-radius: 4px;\n  min-height: 44px;\n  display: flex;\n  align-items: center;\n  overflow: hidden;\n  width: 100%;\n  box-sizing: border-box;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .field-section[_ngcontent-%COMP%]   .field-content[_ngcontent-%COMP%]   .field-text[_ngcontent-%COMP%] {\n  font-family: \"Public Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\n  font-size: 14px;\n  font-weight: 400;\n  color: #3F3F46;\n  line-height: 1.5;\n  word-break: break-word;\n  overflow-wrap: break-word;\n  min-width: 0;\n  width: 100%;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .grid-fields[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 182px 182px;\n  gap: 16px;\n  align-items: start;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .grid-fields.grid-three-columns[_ngcontent-%COMP%] {\n  grid-template-columns: 1fr 182px 182px;\n}\n@media (max-width: 768px) {\n  .detalhe-modal[_ngcontent-%COMP%]   .grid-fields[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 12px;\n  }\n  .detalhe-modal[_ngcontent-%COMP%]   .grid-fields[_ngcontent-%COMP%]   .field-section.date-right[_ngcontent-%COMP%] {\n    grid-column: 1;\n  }\n  .detalhe-modal[_ngcontent-%COMP%]   .grid-fields.grid-three-columns[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.detalhe-modal[_ngcontent-%COMP%]   .grid-fields[_ngcontent-%COMP%]   .classification-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  min-height: 44px;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .grid-fields[_ngcontent-%COMP%]   .classification-wrapper[_ngcontent-%COMP%]     .classification-badge {\n  background: #F7E9C6;\n  border: 1px solid #F7B719;\n  color: #000;\n  font-weight: 700;\n  font-size: 12px;\n  padding: 6px 12px;\n  border-radius: 4px;\n  white-space: nowrap;\n  width: 100%;\n  display: flex;\n  justify-content: center;\n  font-family: \"Public Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .justification-content[_ngcontent-%COMP%] {\n  padding: 20px;\n  background: #F4F4F4;\n  border: 1px solid #E4E4E7;\n  border-radius: 4px;\n  min-height: 120px;\n  max-height: 200px;\n  overflow-y: auto;\n}\n@media (max-width: 576px) {\n  .detalhe-modal[_ngcontent-%COMP%]   .justification-content[_ngcontent-%COMP%] {\n    padding: 16px;\n    min-height: 100px;\n  }\n}\n.detalhe-modal[_ngcontent-%COMP%]   .justification-content[_ngcontent-%COMP%]   .justification-text[_ngcontent-%COMP%] {\n  font-family: \"Public Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\n  font-size: 14px;\n  font-weight: 400;\n  color: #3F3F46;\n  line-height: 1.6;\n  margin: 0;\n  white-space: pre-wrap;\n  word-break: break-word;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .justification-content[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 6px;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .justification-content[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: transparent;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .justification-content[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: #d1d1d1;\n  border-radius: 3px;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .rejeitar[_ngcontent-%COMP%] {\n  background-color: rgba(255, 56, 60, 0.2);\n}\n.detalhe-modal[_ngcontent-%COMP%]   .btn-download[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 14px;\n  background: #038E57;\n  color: white;\n  border: none;\n  border-radius: 4px;\n  font-size: 14px;\n  font-weight: 700;\n  letter-spacing: 0.5px;\n  cursor: pointer;\n  font-family: \"Public Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\n  transition: background 0.2s ease;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .btn-download[_ngcontent-%COMP%]:hover {\n  background: rgb(2.4724137931, 117.0275862069, 71.7);\n}\n.detalhe-modal[_ngcontent-%COMP%]   .attachment-hint[_ngcontent-%COMP%] {\n  font-family: \"Public Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\n  font-size: 12px;\n  color: #6B7280;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .extra-section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .extra-section[_ngcontent-%COMP%]   .extra-section-title[_ngcontent-%COMP%] {\n  font-family: \"Public Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\n  font-size: 18px;\n  font-weight: 700;\n  color: #18181B;\n  margin: 0;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .arquivo-solicitacao-section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .arquivo-section-title[_ngcontent-%COMP%] {\n  font-family: \"Public Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\n  font-weight: 500;\n  font-size: 18px;\n  line-height: 24px;\n  letter-spacing: 0;\n  color: #18181B;\n  margin: 0;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .arquivo-section-divider[_ngcontent-%COMP%] {\n  height: 1px;\n  background: #c7c7c7;\n  border: none;\n  margin: 0 0 4px 0;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .campos-preenchidos-section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .section-divider-title[_ngcontent-%COMP%] {\n  font-family: \"Public Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\n  font-size: 18px;\n  font-weight: 700;\n  color: #18181B;\n  margin: 0;\n  padding-bottom: 12px;\n  border-bottom: 1px solid #D1D1D6;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .campos-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .field-section[_ngcontent-%COMP%]   .required[_ngcontent-%COMP%] {\n  color: #EF4444;\n  margin-left: 2px;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .field-section[_ngcontent-%COMP%]   .campo-booleano-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .field-section[_ngcontent-%COMP%]   .field-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .field-section[_ngcontent-%COMP%]   .field-hint[_ngcontent-%COMP%] {\n  font-family: \"Public Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\n  font-size: 12px;\n  color: #6B7280;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .field-section[_ngcontent-%COMP%]   .field-count[_ngcontent-%COMP%] {\n  font-family: \"Public Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\n  font-size: 12px;\n  color: #6B7280;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .field-section[_ngcontent-%COMP%]   .chk[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.8rem;\n  margin: 0;\n  cursor: default;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .field-section[_ngcontent-%COMP%]   .chk[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%] {\n  appearance: none;\n  -webkit-appearance: none;\n  width: 3.5rem;\n  height: 2.1rem;\n  border-radius: 999px;\n  border: 0.1rem solid #d1d5db;\n  background: #e5e7eb;\n  position: relative;\n  transition: all 0.2s ease;\n  pointer-events: none;\n  flex-shrink: 0;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .field-section[_ngcontent-%COMP%]   .chk[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%]::after {\n  content: \"\";\n  position: absolute;\n  top: 0.2rem;\n  left: 0.2rem;\n  width: 1.7rem;\n  height: 1.7rem;\n  border-radius: 50%;\n  background: #fff;\n  transition: all 0.2s ease;\n  box-shadow: 0 0.1rem 0.2rem rgba(0, 0, 0, 0.18);\n}\n.detalhe-modal[_ngcontent-%COMP%]   .field-section[_ngcontent-%COMP%]   .chk[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%]:checked {\n  background: #038e57;\n  border-color: #038e57;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .field-section[_ngcontent-%COMP%]   .chk[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%]:checked::after {\n  left: 1.6rem;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .modal-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  gap: 12px;\n  padding-top: 8px;\n}\n@media (max-width: 576px) {\n  .detalhe-modal[_ngcontent-%COMP%]   .modal-actions[_ngcontent-%COMP%] {\n    flex-direction: column-reverse;\n    gap: 8px;\n  }\n}\n.detalhe-modal[_ngcontent-%COMP%]   .modal-actions[_ngcontent-%COMP%]     .p-button {\n  font-family: \"Public Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\n  font-size: 14px;\n  font-weight: 500;\n  padding: 10px 24px;\n  border-radius: 4px;\n  transition: all 0.2s ease;\n  min-width: 120px;\n}\n@media (max-width: 576px) {\n  .detalhe-modal[_ngcontent-%COMP%]   .modal-actions[_ngcontent-%COMP%]     .p-button {\n    width: 100%;\n    min-width: unset;\n  }\n}\n.detalhe-modal[_ngcontent-%COMP%]   .modal-actions[_ngcontent-%COMP%]     .p-button.btn-rejeitar {\n  border-color: #038E57;\n  color: #038E57;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .modal-actions[_ngcontent-%COMP%]     .p-button.btn-rejeitar:hover:not(:disabled) {\n  background: rgba(3, 142, 87, 0.05);\n  border-color: #038E57;\n  color: #038E57;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .modal-actions[_ngcontent-%COMP%]     .p-button.btn-aprovar, .detalhe-modal[_ngcontent-%COMP%]   .modal-actions[_ngcontent-%COMP%]     .p-button.btn-ok {\n  background: #038E57;\n  border-color: #038E57;\n}\n.detalhe-modal[_ngcontent-%COMP%]   .modal-actions[_ngcontent-%COMP%]     .p-button.btn-aprovar:hover:not(:disabled), .detalhe-modal[_ngcontent-%COMP%]   .modal-actions[_ngcontent-%COMP%]     .p-button.btn-ok:hover:not(:disabled) {\n  background: rgb(2.4724137931, 117.0275862069, 71.7);\n  border-color: rgb(2.4724137931, 117.0275862069, 71.7);\n}\n.detalhe-modal[_ngcontent-%COMP%]   .modal-actions[_ngcontent-%COMP%]     .p-button:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n\n.detalhe-modal[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_modalFadeIn 0.2s ease-out;\n}\n\n@keyframes _ngcontent-%COMP%_modalFadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(-10px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}"]
    });
  }
}

/***/ },

/***/ 55208
/*!*****************************************************************************************************************************************!*\
  !*** ./src/app/pages/solicitacoes/components/solicitacoes/modal/justificativa-rejeicao-modal/justificativa-rejeicao-modal.component.ts ***!
  \*****************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   JustificativaRejeicaoModalComponent: () => (/* binding */ JustificativaRejeicaoModalComponent)
/* harmony export */ });
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var primeng_dynamicdialog__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! primeng/dynamicdialog */ 32100);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! primeng/button */ 81141);






function JustificativaRejeicaoModalComponent_small_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "small", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1, " A justificativa \u00E9 obrigat\u00F3ria e deve ter no m\u00EDnimo 10 caracteres. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
}
class JustificativaRejeicaoModalComponent {
  constructor(fb, ref, config) {
    this.fb = fb;
    this.ref = ref;
    this.config = config;
    this.isProcessing = false;
    this.maxCaracteres = 500;
    this.initializeForm();
  }
  ngOnInit() {}
  /**
   * Inicializa o formulário com validações
   */
  initializeForm() {
    this.form = this.fb.group({
      justificativa: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_0__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.Validators.minLength(10), _angular_forms__WEBPACK_IMPORTED_MODULE_0__.Validators.maxLength(this.maxCaracteres)]]
    });
  }
  /**
   * Verifica se um campo é inválido e foi tocado
   */
  isFieldInvalid(fieldName) {
    const field = this.form.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }
  /**
   * Retorna a quantidade de caracteres digitados
   */
  get caracteresDigitados() {
    const justificativa = this.form.get('justificativa')?.value || '';
    return justificativa.length;
  }
  /**
   * Retorna a quantidade de caracteres restantes
   */
  get caracteresRestantes() {
    return this.maxCaracteres - this.caracteresDigitados;
  }
  /**
   * Confirma a rejeição com a justificativa fornecida
   */
  confirmar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.isProcessing = true;
    const justificativa = this.form.get('justificativa')?.value.trim();
    // Retorna a justificativa para o componente pai
    this.ref.close({
      confirmado: true,
      justificativa
    });
  }
  /**
   * Fecha a modal sem confirmar
   */
  fechar() {
    this.ref.close({
      confirmado: false
    });
  }
  static {
    this.ɵfac = function JustificativaRejeicaoModalComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || JustificativaRejeicaoModalComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_0__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](primeng_dynamicdialog__WEBPACK_IMPORTED_MODULE_2__.DynamicDialogRef), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](primeng_dynamicdialog__WEBPACK_IMPORTED_MODULE_2__.DynamicDialogConfig));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
      type: JustificativaRejeicaoModalComponent,
      selectors: [["app-justificativa-rejeicao-modal"]],
      standalone: false,
      decls: 24,
      vars: 11,
      consts: [[1, "justificativa-modal"], [1, "modal-header"], [1, "modal-title"], [1, "pi", "pi-times-circle", "btn-close", 3, "click"], [1, "modal-body"], [1, "info-message"], [1, "pi", "pi-info-circle"], [3, "formGroup"], [1, "field-section"], ["for", "justificativa", 1, "field-label"], [1, "required"], ["id", "justificativa", "formControlName", "justificativa", "rows", "6", "placeholder", "Descreva o motivo da rejei\u00E7\u00E3o...", 1, "justificativa-textarea"], ["class", "error-message", 4, "ngIf"], [1, "char-counter"], [1, "modal-actions"], ["label", "Cancelar", "styleClass", "p-button-outlined btn-cancelar", 3, "onClick", "disabled"], ["label", "Confirmar Rejei\u00E7\u00E3o", "styleClass", "p-button-danger btn-confirmar", 3, "onClick", "loading", "disabled"], [1, "error-message"]],
      template: function JustificativaRejeicaoModalComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "h2", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3, "Justificar Rejei\u00E7\u00E3o");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "i", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function JustificativaRejeicaoModalComponent_Template_i_click_4_listener() {
            return ctx.fechar();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](5, "div", 4)(6, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](7, "i", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](8, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](9, "Por favor, informe o motivo da rejei\u00E7\u00E3o desta solicita\u00E7\u00E3o.");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](10, "form", 7)(11, "div", 8)(12, "label", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](13, " Justificativa ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](14, "span", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](15, "*");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](16, "textarea", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](17, JustificativaRejeicaoModalComponent_small_17_Template, 2, 0, "small", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](18, "div", 13)(19, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](20);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](21, "div", 14)(22, "p-button", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("onClick", function JustificativaRejeicaoModalComponent_Template_p_button_onClick_22_listener() {
            return ctx.fechar();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](23, "p-button", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("onClick", function JustificativaRejeicaoModalComponent_Template_p_button_onClick_23_listener() {
            return ctx.confirmar();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](10);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("formGroup", ctx.form);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵclassProp"]("invalid", ctx.isFieldInvalid("justificativa"));
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.isFieldInvalid("justificativa"));
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵclassProp"]("near-limit", ctx.caracteresRestantes <= 50);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate2"](" ", ctx.caracteresDigitados, " / ", ctx.maxCaracteres, " caracteres ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("disabled", ctx.isProcessing);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("loading", ctx.isProcessing)("disabled", !ctx.form.valid);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_0__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_0__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.FormControlName, primeng_button__WEBPACK_IMPORTED_MODULE_4__.Button],
      styles: [".justificativa-modal[_ngcontent-%COMP%] {\n  font-family: \"Inter\", sans-serif;\n  background-color: #ffffff;\n  border-radius: 8px;\n  overflow: hidden;\n}\n\n.modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 2rem;\n  border-bottom: 1px solid #e5e7eb;\n  background-color: #ffffff;\n}\n.modal-header[_ngcontent-%COMP%]   .modal-title[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  font-weight: 600;\n  color: #111827;\n  margin: 0;\n}\n.modal-header[_ngcontent-%COMP%]   .btn-close[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  color: #6b7280;\n  cursor: pointer;\n  transition: color 0.2s ease;\n}\n.modal-header[_ngcontent-%COMP%]   .btn-close[_ngcontent-%COMP%]:hover {\n  color: #dc2626;\n}\n\n.modal-body[_ngcontent-%COMP%] {\n  padding: 2rem;\n}\n\n.info-message[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  padding: 1.2rem;\n  background-color: #fef3c7;\n  border: 1px solid #fbbf24;\n  border-radius: 6px;\n  margin-bottom: 2rem;\n}\n.info-message[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #f59e0b;\n  font-size: 2rem;\n  margin-top: 0.2rem;\n}\n.info-message[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #92400e;\n  font-size: 1.4rem;\n  line-height: 1.6;\n}\n\n.field-section[_ngcontent-%COMP%] {\n  margin-bottom: 2rem;\n}\n.field-section[_ngcontent-%COMP%]   .field-label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 1.4rem;\n  font-weight: 600;\n  color: #374151;\n  margin-bottom: 0.8rem;\n}\n.field-section[_ngcontent-%COMP%]   .field-label[_ngcontent-%COMP%]   .required[_ngcontent-%COMP%] {\n  color: #dc2626;\n  margin-left: 0.2rem;\n}\n.field-section[_ngcontent-%COMP%]   .justificativa-textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 1.2rem;\n  font-size: 1.4rem;\n  font-family: \"Inter\", sans-serif;\n  color: #111827;\n  border: 2px solid #d1d5db;\n  border-radius: 6px;\n  resize: vertical;\n  min-height: 12rem;\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.field-section[_ngcontent-%COMP%]   .justificativa-textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #3b82f6;\n  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);\n}\n.field-section[_ngcontent-%COMP%]   .justificativa-textarea.invalid[_ngcontent-%COMP%] {\n  border-color: #dc2626;\n}\n.field-section[_ngcontent-%COMP%]   .justificativa-textarea.invalid[_ngcontent-%COMP%]:focus {\n  box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);\n}\n.field-section[_ngcontent-%COMP%]   .justificativa-textarea[_ngcontent-%COMP%]::placeholder {\n  color: #9ca3af;\n}\n.field-section[_ngcontent-%COMP%]   .error-message[_ngcontent-%COMP%] {\n  display: block;\n  color: #dc2626;\n  font-size: 1.2rem;\n  margin-top: 0.6rem;\n  font-weight: 500;\n}\n.field-section[_ngcontent-%COMP%]   .char-counter[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  margin-top: 0.6rem;\n}\n.field-section[_ngcontent-%COMP%]   .char-counter[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  color: #6b7280;\n  font-weight: 500;\n}\n.field-section[_ngcontent-%COMP%]   .char-counter[_ngcontent-%COMP%]   span.near-limit[_ngcontent-%COMP%] {\n  color: #f59e0b;\n  font-weight: 600;\n}\n\n.modal-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 1.2rem;\n  padding-top: 1.6rem;\n  border-top: 1px solid #e5e7eb;\n}\n.modal-actions[_ngcontent-%COMP%]     .p-button {\n  font-size: 1.4rem;\n  font-weight: 600;\n  padding: 1rem 2rem;\n  border-radius: 6px;\n  transition: all 0.2s ease;\n}\n.modal-actions[_ngcontent-%COMP%]     .p-button.btn-cancelar {\n  border-color: #d1d5db;\n  color: #6b7280;\n}\n.modal-actions[_ngcontent-%COMP%]     .p-button.btn-cancelar:hover {\n  background-color: #f9fafb;\n  border-color: #9ca3af;\n  color: #374151;\n}\n.modal-actions[_ngcontent-%COMP%]     .p-button.btn-confirmar {\n  background-color: #dc2626;\n  border-color: #dc2626;\n}\n.modal-actions[_ngcontent-%COMP%]     .p-button.btn-confirmar:hover:not(:disabled) {\n  background-color: #b91c1c;\n  border-color: #b91c1c;\n}\n.modal-actions[_ngcontent-%COMP%]     .p-button.btn-confirmar:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n\n@media (max-width: 768px) {\n  .modal-header[_ngcontent-%COMP%] {\n    padding: 1.6rem;\n  }\n  .modal-header[_ngcontent-%COMP%]   .modal-title[_ngcontent-%COMP%] {\n    font-size: 1.8rem;\n  }\n  .modal-header[_ngcontent-%COMP%]   .btn-close[_ngcontent-%COMP%] {\n    font-size: 1.8rem;\n  }\n  .modal-body[_ngcontent-%COMP%] {\n    padding: 1.6rem;\n  }\n  .info-message[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n  .info-message[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n    font-size: 1.8rem;\n  }\n  .info-message[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    font-size: 1.3rem;\n  }\n  .modal-actions[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .modal-actions[_ngcontent-%COMP%]     .p-button {\n    width: 100%;\n  }\n}\n@media (max-width: 480px) {\n  .modal-header[_ngcontent-%COMP%] {\n    padding: 1.2rem;\n  }\n  .modal-header[_ngcontent-%COMP%]   .modal-title[_ngcontent-%COMP%] {\n    font-size: 1.6rem;\n  }\n  .modal-body[_ngcontent-%COMP%] {\n    padding: 1.2rem;\n  }\n  .field-section[_ngcontent-%COMP%]   .field-label[_ngcontent-%COMP%] {\n    font-size: 1.3rem;\n  }\n  .field-section[_ngcontent-%COMP%]   .justificativa-textarea[_ngcontent-%COMP%] {\n    font-size: 1.3rem;\n    padding: 1rem;\n  }\n}"]
    });
  }
}

/***/ },

/***/ 15519
/*!**************************************************************************************!*\
  !*** ./src/app/pages/solicitacoes/components/solicitacoes/solicitacoes.component.ts ***!
  \**************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SolicitacoesComponent: () => (/* binding */ SolicitacoesComponent)
/* harmony export */ });
/* harmony import */ var _modal_detalhe_solicitacao_modal_detalhe_solicitacao_modal_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./modal/detalhe-solicitacao-modal/detalhe-solicitacao-modal.component */ 4680);
/* harmony import */ var src_app_shared_utils_tipo_acesso_util__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/shared/utils/tipo-acesso.util */ 10373);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var primeng_dynamicdialog__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! primeng/dynamicdialog */ 32100);
/* harmony import */ var primeng_api__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! primeng/api */ 5779);
/* harmony import */ var src_app_modules_core_services_buscar_solicitacao_dados_buscar_solicitacao_dados__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/modules/core/services/buscar-solicitacao-dados/buscar-solicitacao-dados */ 22662);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var _shared_components_card_solicitacao_card_solicitacao_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../shared/components/card-solicitacao/card-solicitacao.component */ 54263);
/* harmony import */ var _shared_components_indicators_indicators_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../shared/components/indicators/indicators.component */ 9719);
/* harmony import */ var _shared_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../../shared/components/pagination/pagination.component */ 94815);
/* harmony import */ var primeng_dropdown__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! primeng/dropdown */ 88150);
/* harmony import */ var primeng_toast__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! primeng/toast */ 69998);
/* harmony import */ var primeng_progressspinner__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! primeng/progressspinner */ 7515);














function SolicitacoesComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "p-progressSpinner");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "Carregando solicita\u00E7\u00F5es...");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
}
function SolicitacoesComponent_ng_container_15_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "app-card-solicitacao", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("verDetalhe", function SolicitacoesComponent_ng_container_15_ng_container_2_Template_app_card_solicitacao_verDetalhe_1_listener() {
      const item_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r2.openSolicitacaoDetalhe(item_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("orgao", item_r2.orgao)("tituloConjunto", item_r2.tituloConjunto)("dataSolicitacao", item_r2.dataSolicitacao)("diasSolicitacao", item_r2.diasSolicitacao)("nomeGestorDado", item_r2.nomeGestorDadoResponsavel)("nomeAprovador", item_r2.nomeAprovador)("urlLogo", item_r2.caminhoLogoTipo)("nome", item_r2.nome)("cargo", item_r2.cargo)("justificativa", item_r2.justificativa)("statClassificacao", item_r2.statClassificacao)("idClassificacao", item_r2.idClassificacao)("status", item_r2.status);
  }
}
function SolicitacoesComponent_ng_container_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "div", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](2, SolicitacoesComponent_ng_container_15_ng_container_2_Template, 2, 13, "ng-container", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵstyleProp"]("grid-template-columns", "repeat(" + ctx_r2.columns + ", 1fr)");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r2.items)("ngForTrackBy", ctx_r2.trackById);
  }
}
function SolicitacoesComponent_ng_container_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "div", 18)(2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "Nenhuma solicita\u00E7\u00E3o encontrada com os filtros selecionados.");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
  }
}
function SolicitacoesComponent_app_pagination_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "app-pagination", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("pageChange", function SolicitacoesComponent_app_pagination_17_Template_app_pagination_pageChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r4);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r2.onPageChange($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("length", ctx_r2.total)("page", ctx_r2.page)("pageSize", ctx_r2.pageSize)("maxButtons", 7)("disabled", false)("loading", ctx_r2.carregandoSolicitacoes);
  }
}
class SolicitacoesComponent {
  trackById(_index, item) {
    return item?.id ?? _index;
  }
  constructor(fb, dialogService, messageService, buscarSolicitacaoService) {
    this.fb = fb;
    this.dialogService = dialogService;
    this.messageService = messageService;
    this.buscarSolicitacaoService = buscarSolicitacaoService;
    this.STATUS_OPTIONS = [{
      name: 'Todos',
      value: 'all'
    }, {
      name: 'Em Análise',
      value: 'EM_ANALISE'
    }, {
      name: 'Aprovadas',
      value: 'APROVADA'
    }, {
      name: 'Rejeitadas',
      value: 'REJEITADA'
    }];
    this.filtroOrgaoId = null;
    this.filtroGestorId = null;
    this.items = [];
    this.indicadores = null;
    this.allFilteredItems = [];
    this.page = 1;
    this.pageSize = 8;
    this.columns = 2;
    this.rows = 4;
    this.total = 0;
    this.carregandoSolicitacoes = false;
    this.initializeForm();
  }
  ngOnInit() {
    this.page = 1;
    this.obterPaginacao();
  }
  ngOnChanges(changes) {
    const orgaoChange = changes.filtroOrgaoId;
    const gestorChange = changes.filtroGestorId;
    const isFilterUpdate = orgaoChange && !orgaoChange.isFirstChange() || gestorChange && !gestorChange.isFirstChange();
    if (isFilterUpdate) {
      this.page = 1;
      this.obterPaginacao();
    }
  }
  openSolicitacaoDetalhe(item) {
    if (!item) {
      return;
    }
    this.ref = this.dialogService.open(_modal_detalhe_solicitacao_modal_detalhe_solicitacao_modal_component__WEBPACK_IMPORTED_MODULE_0__.DetalheSolicitacaoModalComponent, {
      showHeader: false,
      width: '650px',
      contentStyle: {
        'max-height': '90vh',
        overflow: 'hidden',
        padding: '0'
      },
      baseZIndex: 10000,
      styleClass: 'custom-modal-detalhe',
      dismissableMask: true,
      data: {
        solicitacao: this.mapItemToSolicitacao(item)
      }
    });
    this.ref.onClose.subscribe(response => {
      if (response) {
        this.handleModalResponse(response);
      }
    });
  }
  onChange() {
    this.page = 1;
    this.items = [];
    this.total = 0;
    this.obterPaginacao();
  }
  initializeForm() {
    this.form = this.fb.group({
      estado: ['all']
    });
  }
  mapearIndicadores(contagemPorStatus) {
    const quantidadePorStatus = new Map((contagemPorStatus ?? []).map(c => [c.status, c.quantidade]));
    const totalEmAnalise = quantidadePorStatus.get('EM_ANALISE') ?? 0;
    const totalAprovado = quantidadePorStatus.get('APROVADA') ?? 0;
    const totalReprovado = quantidadePorStatus.get('REJEITADA') ?? 0;
    return {
      totalGeralSolicitacoes: totalEmAnalise + totalAprovado + totalReprovado,
      totalEmAnalise,
      totalAprovado,
      totalReprovado
    };
  }
  getDefaultIndicadores() {
    return {
      totalGeralSolicitacoes: 0,
      totalEmAnalise: 0,
      totalAprovado: 0,
      totalReprovado: 0
    };
  }
  getSelectedStatus() {
    const estadoSelecionado = this.form.get('estado')?.value;
    if (!estadoSelecionado) {
      return 'all';
    }
    return typeof estadoSelecionado === 'object' ? estadoSelecionado.value : estadoSelecionado;
  }
  handleSolicitacoesError(error) {
    this.items = [];
    this.allFilteredItems = [];
    this.total = 0;
    this.page = 1;
    this.carregandoSolicitacoes = false;
    this.indicadores = this.getDefaultIndicadores();
    this.messageService.add({
      severity: 'error',
      summary: 'Erro',
      detail: 'Não foi possível carregar as solicitações'
    });
  }
  getIdClassificacaoFromText(statClassificacao) {
    if (!statClassificacao) {
      return 1;
    }
    // Usa o utilitário já existente que já trata barras, hífens, acentos e
    // variações de caixa. Evita duplicar a lógica de mapeamento aqui.
    const tipoEnum = (0,src_app_shared_utils_tipo_acesso_util__WEBPACK_IMPORTED_MODULE_1__.toTipoAcessoEnum)(statClassificacao);
    return src_app_shared_utils_tipo_acesso_util__WEBPACK_IMPORTED_MODULE_1__.TIPO_ACESSO_ENUM_TO_ID[tipoEnum] ?? 1;
  }
  mapearSolicitacoes(solicitacoes) {
    return solicitacoes.map(solicitacao => ({
      id: solicitacao.id,
      orgao: solicitacao.siglaOrganizacao || solicitacao.nomeDepartamento || '',
      tituloConjunto: solicitacao.infoNomeConjunto || solicitacao.titulo || '',
      dataSolicitacao: this.formatarData(solicitacao.dataSolicitacao),
      diasSolicitacao: this.calcularDiasSolicitacao(solicitacao.dataSolicitacao),
      caminhoLogoTipo: solicitacao.fotoUsuario,
      urlLogo: solicitacao.fotoUsuario,
      nome: solicitacao.nomeUsuario || '',
      cargo: solicitacao.cargoUsuario || '',
      justificativa: solicitacao.justificativa || '',
      status: solicitacao.status,
      dataRetorno: this.formatarData(solicitacao.dataRetorno),
      nomeDepartamento: solicitacao.nomeDepartamento,
      nomeGestorDado: solicitacao.nomeGestorDado || '',
      nomeGestorDadoResponsavel: solicitacao.nomeGestorDadoResponsavel || '',
      nomeAprovador: solicitacao.nomeAprovador || '',
      statClassificacao: solicitacao.statClassificacao,
      idClassificacao: this.getIdClassificacaoFromText(solicitacao.statClassificacao),
      idConjuntoDado: solicitacao.idConjuntoDado,
      descricaoUltimoEvento: solicitacao.descricaoUltimoEvento || '',
      camposFormularioComResposta: solicitacao.camposFormularioComResposta ?? []
    }));
  }
  mapItemToSolicitacao(item) {
    return {
      id: item.id,
      nomeUsuario: item.nome,
      cargoUsuario: item.cargo,
      fotoUsuario: item.caminhoLogoTipo || item.urlLogo,
      tituloConjunto: item.tituloConjunto,
      statClassificacao: item.statClassificacao || 'Específico',
      idClassificacao: item.idClassificacao || 2,
      idConjuntoDado: item.idConjuntoDado,
      dataSolicitacao: item.dataSolicitacao,
      dataRetorno: item.dataRetorno,
      justificativa: item.justificativa,
      nomeGestorDado: item.nomeGestorDado || '',
      nomeGestorDadoResponsavel: item.nomeGestorDadoResponsavel || '',
      nomeAprovador: item.nomeAprovador || '',
      status: item.status,
      descricaoUltimoEvento: item.descricaoUltimoEvento || '',
      camposFormularioComResposta: item.camposFormularioComResposta ?? []
    };
  }
  formatarData(data) {
    if (!data) {
      return '';
    }
    try {
      const dataObj = new Date(data);
      const dia = String(dataObj.getDate()).padStart(2, '0');
      const mes = String(dataObj.getMonth() + 1).padStart(2, '0');
      const ano = dataObj.getFullYear();
      return `${dia}/${mes}/${ano}`;
    } catch {
      return data;
    }
  }
  calcularDiasSolicitacao(dataSolicitacao) {
    if (!dataSolicitacao) {
      return '0';
    }
    try {
      const dataInicio = new Date(dataSolicitacao);
      const dataAtual = new Date();
      const diferencaMs = dataAtual.getTime() - dataInicio.getTime();
      const dias = Math.floor(diferencaMs / (1000 * 60 * 60 * 24));
      return String(Math.max(0, dias));
    } catch {
      return '0';
    }
  }
  handleModalResponse(response) {
    const messages = {
      APROVADA: {
        severity: 'success',
        summary: 'Sucesso',
        detail: 'Solicitação aprovada com sucesso!'
      },
      REJEITADA: {
        severity: 'info',
        summary: 'Rejeitada',
        detail: 'Solicitação rejeitada.'
      }
    };
    const message = messages[response.action];
    if (message) {
      this.messageService.add(message);
      this.updateItemStatus(response.solicitacaoId, response.action);
      this.refreshData();
    }
  }
  updateItemStatus(solicitacaoId, novoStatus) {
    const itemIndex = this.items.findIndex(item => item.id === solicitacaoId);
    if (itemIndex !== -1) {
      this.items[itemIndex] = {
        ...this.items[itemIndex],
        status: novoStatus,
        dataRetorno: this.formatarData(new Date().toISOString())
      };
    }
  }
  refreshData() {
    this.page = 1;
    this.obterPaginacao();
  }
  onPageChange(ev) {
    this.page = ev.page;
    this.pageSize = ev.pageSize;
    this.aplicarPaginacaoLocal();
  }
  uniqueById(arr) {
    const seen = new Set();
    return arr.filter(x => {
      const key = x?.id ?? JSON.stringify(x);
      if (seen.has(key)) {
        return false;
      }
      seen.add(key);
      return true;
    });
  }
  aplicarPaginacaoLocal() {
    const totalPaginas = Math.max(1, Math.ceil(this.total / Math.max(1, this.pageSize)));
    if (this.page > totalPaginas) {
      this.page = totalPaginas;
    }
    const inicio = (this.page - 1) * this.pageSize;
    this.items = this.allFilteredItems.slice(inicio, inicio + this.pageSize);
  }
  handleSolicitacoesSuccess(res) {
    const listaRaw = res?.solicitacoes ?? res?.items ?? res?.content ?? [];
    const mapeadas = this.mapearSolicitacoes(listaRaw);
    this.allFilteredItems = this.uniqueById(mapeadas);
    this.total = this.allFilteredItems.length;
    this.indicadores = this.mapearIndicadores(res?.contagemPorStatus);
    this.carregandoSolicitacoes = false;
    this.aplicarPaginacaoLocal();
  }
  get showResults() {
    return !this.carregandoSolicitacoes && this.total > 0 && this.items.length > 0;
  }
  get showEmpty() {
    return !this.carregandoSolicitacoes && this.items.length === 0;
  }
  obterPaginacao() {
    this.carregandoSolicitacoes = true;
    const status = this.getSelectedStatus();
    this.buscarSolicitacaoService.obterSolicitacoesFiltradas(status, this.filtroOrgaoId, this.filtroGestorId).subscribe({
      next: res => this.handleSolicitacoesSuccess(res),
      error: err => this.handleSolicitacoesError(err)
    });
  }
  static {
    this.ɵfac = function SolicitacoesComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || SolicitacoesComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](primeng_dynamicdialog__WEBPACK_IMPORTED_MODULE_4__.DialogService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](primeng_api__WEBPACK_IMPORTED_MODULE_5__.MessageService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](src_app_modules_core_services_buscar_solicitacao_dados_buscar_solicitacao_dados__WEBPACK_IMPORTED_MODULE_6__.BuscarSolicitacaoDadosService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
      type: SolicitacoesComponent,
      selectors: [["app-solicitacoes"]],
      inputs: {
        filtroOrgaoId: "filtroOrgaoId",
        filtroGestorId: "filtroGestorId"
      },
      standalone: false,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵNgOnChangesFeature"]],
      decls: 19,
      vars: 18,
      consts: [[1, "solicitacoes-form", 3, "formGroup"], [1, "header"], [1, "border-bottom"], [1, "subline"], [1, "line"], [1, "information"], [1, "indicadores"], [3, "value", "description"], [1, "favorito"], ["optionLabel", "name", "optionValue", "value", "formControlName", "estado", "placeholder", "Selecione o status", "ariaLabel", "Status das solicita\u00E7\u00F5es", 3, "onChange", "options"], ["class", "loading-container", "style", "text-align: center; margin: 4rem 0;", 4, "ngIf"], [4, "ngIf"], [3, "length", "page", "pageSize", "maxButtons", "disabled", "loading", "pageChange", 4, "ngIf"], ["position", "top-right", "styleClass", "custom-toast"], [1, "loading-container", 2, "text-align", "center", "margin", "4rem 0"], [1, "grid"], [4, "ngFor", "ngForOf", "ngForTrackBy"], [3, "verDetalhe", "orgao", "tituloConjunto", "dataSolicitacao", "diasSolicitacao", "nomeGestorDado", "nomeAprovador", "urlLogo", "nome", "cargo", "justificativa", "statClassificacao", "idClassificacao", "status"], [1, "empty-state", 2, "margin", "4rem 0"], [3, "pageChange", "length", "page", "pageSize", "maxButtons", "disabled", "loading"]],
      template: function SolicitacoesComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "form", 0)(1, "div", 1)(2, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](3, "div", 3)(4, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "div", 5)(6, "div", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](7, "app-indicators", 7)(8, "app-indicators", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](9, "number");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](10, "app-indicators", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](11, "number");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](12, "div", 8)(13, "p-dropdown", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("onChange", function SolicitacoesComponent_Template_p_dropdown_onChange_13_listener() {
            return ctx.onChange();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](14, SolicitacoesComponent_div_14_Template, 4, 0, "div", 10)(15, SolicitacoesComponent_ng_container_15_Template, 3, 4, "ng-container", 11)(16, SolicitacoesComponent_ng_container_16_Template, 4, 0, "ng-container", 11)(17, SolicitacoesComponent_app_pagination_17_Template, 1, 6, "app-pagination", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](18, "p-toast", 13);
        }
        if (rf & 2) {
          let tmp_1_0;
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("formGroup", ctx.form);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("value", (tmp_1_0 = ctx.indicadores == null ? null : ctx.indicadores.totalEmAnalise) !== null && tmp_1_0 !== undefined ? tmp_1_0 : 0)("description", "Em An\u00E1lise");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("value", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind2"](9, 12, (ctx.indicadores == null ? null : ctx.indicadores.totalReprovado) || 0, "1.0-0"))("description", "Rejeitadas");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("value", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind2"](11, 15, (ctx.indicadores == null ? null : ctx.indicadores.totalAprovado) || 0, "1.0-0"))("description", "Aprovadas");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("options", ctx.STATUS_OPTIONS);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.carregandoSolicitacoes);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx.carregandoSolicitacoes && (ctx.items == null ? null : ctx.items.length) > 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx.carregandoSolicitacoes && (ctx.items == null ? null : ctx.items.length) === 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", (ctx.items == null ? null : ctx.items.length) !== 0);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_7__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_7__.NgIf, _shared_components_card_solicitacao_card_solicitacao_component__WEBPACK_IMPORTED_MODULE_8__.CardSolicitacaoComponent, _shared_components_indicators_indicators_component__WEBPACK_IMPORTED_MODULE_9__.IndicatorsComponent, _shared_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_10__.PaginationComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_3__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControlName, primeng_dropdown__WEBPACK_IMPORTED_MODULE_11__.Dropdown, primeng_toast__WEBPACK_IMPORTED_MODULE_12__.Toast, primeng_progressspinner__WEBPACK_IMPORTED_MODULE_13__.ProgressSpinner, _angular_common__WEBPACK_IMPORTED_MODULE_7__.DecimalPipe],
      styles: [".container[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  gap: 1rem;\n}\n\n.container-orgaos[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 124.8rem;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n}\n.container-orgaos[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 124.8rem;\n  height: 4.9rem;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n}\n.container-orgaos[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 700;\n  color: #36434d;\n  line-height: 120%;\n}\n.container-orgaos[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .border-bottom[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 124.8rem;\n  height: 0.4rem;\n  display: flex;\n  flex-direction: column;\n}\n.container-orgaos[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .border-bottom[_ngcontent-%COMP%]   .subline[_ngcontent-%COMP%] {\n  width: 4.4rem;\n  height: 0.3rem;\n  background-color: #038e57;\n}\n.container-orgaos[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .border-bottom[_ngcontent-%COMP%]   .line[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 124.8rem;\n  height: 0.1rem;\n  background-color: #d8e1e9;\n}\n\n.resultado[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 124.8rem;\n  margin-top: 2rem;\n  margin-bottom: 3rem;\n}\n\n.information[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  margin: 1rem 0rem 5rem 0rem;\n  gap: 1.6rem;\n}\n\n.indicadores[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n  align-items: center;\n  gap: 1rem;\n}\n\n  .custom-modal-md.p-dialog {\n  width: 60rem !important;\n  max-height: 50% !important;\n}\n  .custom-modal-md.p-dialog .p-dialog-header {\n  height: 6rem !important;\n  border-bottom: 0.1rem solid #e7e7e7;\n}\n  .custom-modal-md.p-dialog .p-dialog-header .p-dialog-title {\n  font-size: 2.4rem;\n  font-weight: 700;\n  color: #18181b;\n}\n  .custom-modal-md.p-dialog .p-dialog-footer {\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  height: 6rem !important;\n  border-top: 0.1rem solid #c5d3de;\n}\n\n  .p-toast .p-toast-message {\n  font-size: 1.4rem;\n}\n  .p-toast .p-toast-message .p-toast-message-content .p-toast-message-text .p-toast-summary {\n  font-size: 1.6rem;\n  font-weight: 700;\n}\n  .p-toast .p-toast-message .p-toast-message-content .p-toast-message-text .p-toast-detail {\n  font-size: 1.4rem;\n  font-weight: 400;\n  margin-top: 0.4rem;\n}\n  .p-toast .p-toast-message .p-toast-message-content .p-toast-message-icon {\n  font-size: 2rem;\n}\n  .p-toast .p-toast-message .p-toast-icon-close {\n  font-size: 1.6rem;\n}\n\n.grid[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 1.6rem;\n}\n\n@media (max-width: 1024px) {\n  .information[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n    justify-content: flex-end;\n    gap: 1.2rem;\n    margin: 2.4rem 0 2rem;\n  }\n  .indicadores[_ngcontent-%COMP%] {\n    justify-content: flex-end;\n  }\n}\n@media (max-width: 768px) {\n  .container[_ngcontent-%COMP%] {\n    padding: 1.6rem 1.2rem;\n  }\n  .container-orgaos[_ngcontent-%COMP%], \n   .container-orgaos[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%], \n   .container-orgaos[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .border-bottom[_ngcontent-%COMP%], \n   .resultado[_ngcontent-%COMP%] {\n    width: 100%;\n    max-width: 100%;\n  }\n  .information[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .indicadores[_ngcontent-%COMP%] {\n    width: 100%;\n    flex-direction: column;\n    flex-wrap: nowrap;\n    align-items: stretch;\n    justify-content: flex-start;\n    gap: 0.8rem;\n  }\n  .indicadores[_ngcontent-%COMP%]     .indicador-container {\n    width: 100%;\n  }\n  .favorito[_ngcontent-%COMP%], \n   .information[_ngcontent-%COMP%]   .favorito[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .favorito   [_nghost-%COMP%]     .p-dropdown, \n   .favorito   [_nghost-%COMP%]     .p-dropdown .p-inputtext {\n    width: 100%;\n  }\n  .grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr !important;\n  }\n  app-pagination[_ngcontent-%COMP%] {\n    display: block;\n    margin-top: 1.2rem;\n  }\n}\n@media (max-width: 480px) {\n  .header[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n    font-size: 2rem;\n  }\n  .information[_ngcontent-%COMP%] {\n    margin: 2rem 0 1.6rem;\n  }\n  .resultado[_ngcontent-%COMP%] {\n    margin-bottom: 2rem;\n  }\n}\n[_nghost-%COMP%]     .favorito .p-dropdown .p-select-label, \n[_nghost-%COMP%]     .favorito .p-dropdown .p-inputtext, \n[_nghost-%COMP%]     .favorito .p-select-overlay .p-select-list .p-select-option {\n  font-size: 1.6rem;\n}"]
    });
  }
}

/***/ },

/***/ 55740
/*!******************************************************************!*\
  !*** ./src/app/pages/solicitacoes/solicitacoes-shared.module.ts ***!
  \******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SolicitacoesSharedModule: () => (/* binding */ SolicitacoesSharedModule)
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
/* harmony import */ var primeng_api__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! primeng/api */ 5779);
/* harmony import */ var src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! src/app/shared/shared.module */ 93887);
/* harmony import */ var _components_solicitacoes_solicitacoes_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./components/solicitacoes/solicitacoes.component */ 15519);
/* harmony import */ var _components_solicitacoes_modal_detalhe_solicitacao_modal_detalhe_solicitacao_modal_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./components/solicitacoes/modal/detalhe-solicitacao-modal/detalhe-solicitacao-modal.component */ 4680);
/* harmony import */ var _components_solicitacoes_modal_justificativa_rejeicao_modal_justificativa_rejeicao_modal_component__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./components/solicitacoes/modal/justificativa-rejeicao-modal/justificativa-rejeicao-modal.component */ 55208);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 17705);















/**
 * Módulo de componentes SEM roteamento.
 * Usado pelo ConjuntoDadosModule para exibir <app-solicitacoes> no tab,
 * sem conflito com RouterModule.forChild.
 */
class SolicitacoesSharedModule {
  static {
    this.ɵfac = function SolicitacoesSharedModule_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || SolicitacoesSharedModule)();
    };
  }
  static {
    this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineNgModule"]({
      type: SolicitacoesSharedModule
    });
  }
  static {
    this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineInjector"]({
      providers: [primeng_api__WEBPACK_IMPORTED_MODULE_9__.MessageService, primeng_dynamicdialog__WEBPACK_IMPORTED_MODULE_7__.DialogService],
      imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_10__.SharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.ReactiveFormsModule, primeng_dropdown__WEBPACK_IMPORTED_MODULE_5__.DropdownModule, primeng_toast__WEBPACK_IMPORTED_MODULE_2__.ToastModule, primeng_button__WEBPACK_IMPORTED_MODULE_3__.ButtonModule, primeng_tag__WEBPACK_IMPORTED_MODULE_4__.TagModule, primeng_progressspinner__WEBPACK_IMPORTED_MODULE_6__.ProgressSpinnerModule, primeng_dynamicdialog__WEBPACK_IMPORTED_MODULE_7__.DynamicDialogModule, primeng_inputswitch__WEBPACK_IMPORTED_MODULE_8__.InputSwitchModule]
    });
  }
}
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵsetNgModuleScope"](SolicitacoesSharedModule, {
    declarations: [_components_solicitacoes_solicitacoes_component__WEBPACK_IMPORTED_MODULE_11__.SolicitacoesComponent, _components_solicitacoes_modal_detalhe_solicitacao_modal_detalhe_solicitacao_modal_component__WEBPACK_IMPORTED_MODULE_12__.DetalheSolicitacaoModalComponent, _components_solicitacoes_modal_justificativa_rejeicao_modal_justificativa_rejeicao_modal_component__WEBPACK_IMPORTED_MODULE_13__.JustificativaRejeicaoModalComponent],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_10__.SharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.ReactiveFormsModule, primeng_dropdown__WEBPACK_IMPORTED_MODULE_5__.DropdownModule, primeng_toast__WEBPACK_IMPORTED_MODULE_2__.ToastModule, primeng_button__WEBPACK_IMPORTED_MODULE_3__.ButtonModule, primeng_tag__WEBPACK_IMPORTED_MODULE_4__.TagModule, primeng_progressspinner__WEBPACK_IMPORTED_MODULE_6__.ProgressSpinnerModule, primeng_dynamicdialog__WEBPACK_IMPORTED_MODULE_7__.DynamicDialogModule, primeng_inputswitch__WEBPACK_IMPORTED_MODULE_8__.InputSwitchModule],
    exports: [_components_solicitacoes_solicitacoes_component__WEBPACK_IMPORTED_MODULE_11__.SolicitacoesComponent]
  });
})();

/***/ },

/***/ 10373
/*!**************************************************!*\
  !*** ./src/app/shared/utils/tipo-acesso.util.ts ***!
  \**************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TIPO_ACESSO_ENUM_TO_ID: () => (/* binding */ TIPO_ACESSO_ENUM_TO_ID),
/* harmony export */   TIPO_ACESSO_ID_MAP: () => (/* binding */ TIPO_ACESSO_ID_MAP),
/* harmony export */   TIPO_ACESSO_LABEL_MAP: () => (/* binding */ TIPO_ACESSO_LABEL_MAP),
/* harmony export */   toTipoAcessoEnum: () => (/* binding */ toTipoAcessoEnum),
/* harmony export */   toTipoAcessoLabel: () => (/* binding */ toTipoAcessoLabel)
/* harmony export */ });
const TIPO_ACESSO_ID_MAP = {
  1: 'AMPLO',
  2: 'ESPECIFICO',
  3: 'INSTITUCIONAL',
  4: 'INSTITUCIONAL_DADOS_PESSOAS'
};
const TIPO_ACESSO_ENUM_TO_ID = {
  AMPLO: 1,
  ESPECIFICO: 2,
  INSTITUCIONAL: 3,
  INSTITUCIONAL_DADOS_PESSOAS: 4
};
const TIPO_ACESSO_LABEL_MAP = {
  AMPLO: 'Amplo',
  INSTITUCIONAL: 'Institucional',
  INSTITUCIONAL_DADOS_PESSOAS: 'Institucional / Dados Pessoais',
  ESPECIFICO: 'Específico'
};
function normalizar(str) {
  return str.trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/\s*\/\s*/g, '_').replace(/\s+/g, '_');
}
function strParaEnum(norm) {
  if (norm === 'AMPLO') {
    return 'AMPLO';
  }
  if (norm === 'INSTITUCIONAL') {
    return 'INSTITUCIONAL';
  }
  if (norm === 'INSTITUCIONAL_DADOS_PESSOAS') {
    return 'INSTITUCIONAL_DADOS_PESSOAS';
  }
  if (norm === 'ESPECIFICO') {
    return 'ESPECIFICO';
  }
  if (norm.includes('DADOS') && (norm.includes('PESS') || norm.includes('PESSOAIS'))) {
    return 'INSTITUCIONAL_DADOS_PESSOAS';
  }
  if (norm.includes('ESPECIF')) {
    return 'ESPECIFICO';
  }
  if (norm.includes('INSTITUCIONAL')) {
    return 'INSTITUCIONAL';
  }
  if (norm.includes('AMPLO') || norm.includes('PUBLI')) {
    return 'AMPLO';
  }
  return 'AMPLO';
}
function toTipoAcessoEnum(valor) {
  if (!valor) {
    return 'AMPLO';
  }
  if (typeof valor === 'object') {
    if (valor.descricao) {
      return strParaEnum(normalizar(String(valor.descricao)));
    }
    if (valor.id != null) {
      return TIPO_ACESSO_ID_MAP[Number(valor.id)] ?? 'AMPLO';
    }
    return 'AMPLO';
  }
  return strParaEnum(normalizar(String(valor)));
}
function toTipoAcessoLabel(valor) {
  const tipoEnum = toTipoAcessoEnum(valor);
  return TIPO_ACESSO_LABEL_MAP[tipoEnum];
}

/***/ }

}]);