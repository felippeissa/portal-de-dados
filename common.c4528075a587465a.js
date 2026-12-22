"use strict";
(self["webpackChunkultima_cli"] = self["webpackChunkultima_cli"] || []).push([["common"],{

/***/ 46289
/*!******************************************************************************!*\
  !*** ./src/app/modules/core/services/area-tematica/area-tematica.service.ts ***!
  \******************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AreaTematicaService: () => (/* binding */ AreaTematicaService)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 96354);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../environments/environment */ 45312);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common/http */ 58989);




class AreaTematicaService {
  constructor(http) {
    this.http = http;
  }
  listar() {
    return this.http.get(`${_environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.apiAreaTematica}/buscar`).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_0__.map)(response => response.map(item => ({
      code: item.id,
      name: item.nome
    }))));
  }
  buscar() {
    return this.http.get(`${_environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.apiAreaTematica}/buscar`).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_0__.map)(response => response.map(item => ({
      code: item.id,
      name: item.nome,
      sigla: item.sigla,
      quantity: item.quantidadeConjuntosDados
    }))));
  }
  static {
    this.ɵfac = function AreaTematicaService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || AreaTematicaService)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpClient));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
      token: AreaTematicaService,
      factory: AreaTematicaService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ },

/***/ 9079
/*!****************************************************************************!*\
  !*** ./src/app/modules/core/services/departamento/departamento.service.ts ***!
  \****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DepartamentoService: () => (/* binding */ DepartamentoService)
/* harmony export */ });
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../environments/environment */ 45312);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ 58989);



class DepartamentoService {
  constructor(http) {
    this.http = http;
  }
  listarDepartamento() {
    return this.http.get(`${_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiDepartamento}/listar`);
  }
  seguir(idDepartamento) {
    return this.http.post(`${_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiDepartamento}/seguir/${idDepartamento}`, null);
  }
  excluir(idDepartamento) {
    return this.http.delete(`${_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiDepartamento}/excluir/${idDepartamento}`);
  }
  static {
    this.ɵfac = function DepartamentoService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || DepartamentoService)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClient));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
      token: DepartamentoService,
      factory: DepartamentoService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ },

/***/ 46277
/*!**************************************************************!*\
  !*** ./src/app/modules/core/services/orgao/orgao.service.ts ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OrgaoService: () => (/* binding */ OrgaoService)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 7673);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 99437);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 96354);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 25558);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../../environments/environment */ 45312);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common/http */ 58989);




class OrgaoService {
  constructor(http) {
    this.http = http;
  }
  listar() {
    return this.http.get(`${_environments_environment__WEBPACK_IMPORTED_MODULE_4__.environment.apiOrgao}/listar-filtro`).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.map)(response => response.map(item => ({
      code: item.departamentoId,
      name: item.nome,
      sigla: item.sigla,
      quantity: item.quantidadeConjuntosDados
    }))), (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.catchError)(error => {
      if (error.status === 404) {
        console.warn('[OrgaoService.listar] Nenhum órgão encontrado (404)');
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.of)([]);
      } else {
        console.error('[OrgaoService.listar] Erro ao buscar órgãos:', {
          status: error.status,
          message: error.message,
          url: error.url
        });
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.of)([]);
      }
    }));
  }
  listarParaFiltroSimples() {
    return this.http.get(`${_environments_environment__WEBPACK_IMPORTED_MODULE_4__.environment.apiOrgao}/listar-filtro`).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.map)(response => response.map(item => ({
      code: item.id,
      name: item.nome,
      sigla: item.sigla,
      quantity: item.quantidadeConjuntosDados
    }))), (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.catchError)(error => {
      if (error.status === 404) {
        console.warn('[OrgaoService.listarParaFiltroSimples] Nenhum órgão encontrado (404)');
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.of)([]);
      } else {
        console.error('[OrgaoService.listarParaFiltroSimples] Erro ao buscar órgãos:', {
          status: error.status,
          message: error.message,
          url: error.url
        });
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.of)([]);
      }
    }));
  }
  listarAcessados() {
    return this.http.get(`${_environments_environment__WEBPACK_IMPORTED_MODULE_4__.environment.apiOrgao}/listar-acessados`).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.map)(response => response.map(item => ({
      id: item.departamento.id,
      caminhoLogoTipo: item.departamento.caminhoLogoTipo,
      nome: item.departamento.nome,
      descUnidadeAdmCompl: item.departamento.descUnidadeAdmCompl
    }))), (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.catchError)(error => {
      if (error.status === 404) {
        console.warn('[OrgaoService.listarAcessados] Nenhum departamento acessado encontrado (404)');
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.of)([]);
      } else {
        console.error('[OrgaoService.listarAcessados] Erro ao buscar departamentos acessados:', {
          status: error.status,
          message: error.message,
          url: error.url
        });
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.of)([]);
      }
    }));
  }
  normalizarOrgaos(response) {
    const seen = new Set();
    return (response ?? []).filter(item => {
      const code = item.idOrganizacao ?? item.id ?? item.departamentoId ?? item.code;
      const name = item.sigla ?? item.nome ?? item.name;
      if (code == null || !name) {
        return false;
      }
      if (seen.has(code)) {
        return false;
      }
      seen.add(code);
      return true;
    }).map(item => ({
      code: item.idOrganizacao ?? item.id ?? item.departamentoId ?? item.code,
      name: item.sigla ?? item.nome ?? item.name,
      quantity: item.quantidadeConjuntosDados ?? item.quantity ?? null,
      selected: false
    }));
  }
  filtroOrgaos() {
    return this.http.get(`${_environments_environment__WEBPACK_IMPORTED_MODULE_4__.environment.apiOrgao}/filtro-orgaos`).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.map)(response => this.normalizarOrgaos(response)),
    // Fallback: se filtro-orgaos retornar vazio ou falhar, usa listar-filtro
    (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.switchMap)(orgaos => {
      if (orgaos.length > 0) {
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.of)(orgaos);
      }
      return this.http.get(`${_environments_environment__WEBPACK_IMPORTED_MODULE_4__.environment.apiOrgao}/listar-filtro`).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.map)(response => this.normalizarOrgaos(response)), (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.of)([])));
    }), (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.catchError)(() => this.http.get(`${_environments_environment__WEBPACK_IMPORTED_MODULE_4__.environment.apiOrgao}/listar-filtro`).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.map)(response => this.normalizarOrgaos(response)), (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.catchError)(error => {
      console.error('[OrgaoService.filtroOrgaos] Falha em ambos os endpoints:', {
        status: error.status,
        message: error.message
      });
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.of)([]);
    }))));
  }
  static {
    this.ɵfac = function OrgaoService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || OrgaoService)(_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_6__.HttpClient));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjectable"]({
      token: OrgaoService,
      factory: OrgaoService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ },

/***/ 17031
/*!****************************************************************************************************!*\
  !*** ./src/app/modules/core/services/solicitacao-troca-perfil/solicitacao-troca-perfil.service.ts ***!
  \****************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SolicitacaoTrocaPerfilService: () => (/* binding */ SolicitacaoTrocaPerfilService)
/* harmony export */ });
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common/http */ 58989);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../environments/environment */ 45312);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 17705);




class SolicitacaoTrocaPerfilService {
  constructor(http) {
    this.http = http;
    this.apiUrl = _environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.apiSolicitacaoTrocaPerfilUsuario;
  }
  /**
   * POST /solicitacao-troca-perfil-usuario
   * Resposta traz {id, perfilAtual, perfilDesejado, status, proximaEtapa,
   * mensagem} — mesmo formato do antigo AlteracaoPerfilResponse.
   */
  criar(request) {
    return this.http.post(this.apiUrl, request);
  }
  listar(filtros = {}) {
    let params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_0__.HttpParams();
    if (filtros.status) {
      params = params.set('status', filtros.status);
    }
    if (filtros.perfilDesejado) {
      params = params.set('perfilDesejado', filtros.perfilDesejado);
    }
    if (filtros.usuarioSolicitante) {
      params = params.set('usuarioSolicitante', filtros.usuarioSolicitante);
    }
    if (filtros.page != null) {
      params = params.set('page', filtros.page.toString());
    }
    if (filtros.size != null) {
      params = params.set('size', filtros.size.toString());
    }
    if (filtros.sort) {
      params = params.set('sort', filtros.sort);
    }
    return this.http.get(`${this.apiUrl}/listar`, {
      params
    });
  }
  /** PUT /solicitacao-troca-perfil-usuario/{id}/avaliar */
  avaliar(id, request) {
    return this.http.put(`${this.apiUrl}/${id}/avaliar`, request);
  }
  static {
    this.ɵfac = function SolicitacaoTrocaPerfilService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || SolicitacaoTrocaPerfilService)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_0__.HttpClient));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
      token: SolicitacaoTrocaPerfilService,
      factory: SolicitacaoTrocaPerfilService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ }

}]);