"use strict";
(self["webpackChunkultima_cli"] = self["webpackChunkultima_cli"] || []).push([["src_app_pages_onboarding_onboarding_module_ts"],{

/***/ 70157
/*!***************************************************************!*\
  !*** ./src/app/modules/core/guards/steps-onboarding.guard.ts ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   StepsOnboardingGuard: () => (/* binding */ StepsOnboardingGuard)
/* harmony export */ });
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs/operators */ 96354);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs/operators */ 96697);
/* harmony import */ var _enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../enums/estado-onboarding.enum */ 67840);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../services/usuario/usuario.service */ 885);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 83087);





class StepsOnboardingGuard {
  constructor(usuarioService, router) {
    this.usuarioService = usuarioService;
    this.router = router;
  }
  canActivate(route, state) {
    const targetComponent = route.url[0].path;
    return this.usuarioService.getUsuario().pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_1__.take)(1),
    // Garante que a chamada seja feita apenas uma vez
    (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_0__.map)(response => {
      if (targetComponent === 'termos-condicoes' && response.estadoOnboarding === _enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_2__.EstadoOnboarding.SEM_ESTADO) {
        return true;
      }
      if (targetComponent === 'politicas-privacidade' && response.estadoOnboarding === _enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_2__.EstadoOnboarding.TERMOS_CONDICOES_ACEITO) {
        return true;
      }
      if (targetComponent === 'solicitacao-accesos' && response.estadoOnboarding === _enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_2__.EstadoOnboarding.POLITICAS_PRIVACIDADE_ACEITO) {
        return true;
      }
      if (targetComponent === 'boas-vindas' && response.estadoOnboarding === _enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_2__.EstadoOnboarding.SOLICITACAO_APROVADA) {
        return true;
      }
      if (targetComponent === 'sugestao-departamentos' && response.estadoOnboarding === _enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_2__.EstadoOnboarding.BOASVINDAS_ACEITO) {
        return true;
      }
      if (targetComponent === 'catalogos' && response.estadoOnboarding === _enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_2__.EstadoOnboarding.DEPARTAMENTOS_SELECIONADOS) {
        return true;
      }
      if (targetComponent === 'selecao-perfil' && response.estadoOnboarding === _enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_2__.EstadoOnboarding.CATALOGO_SELECIONADOS) {
        return true;
      }
      if (targetComponent === 'parabens' && response.estadoOnboarding === _enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_2__.EstadoOnboarding.PERFIL_SELECIONADO) {
        return true;
      }
      if (response.estadoOnboarding === _enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_2__.EstadoOnboarding.SEM_ESTADO) {
        this.router.navigate(['onboarding/termos-condicoes']);
        return false;
      }
      if (response.estadoOnboarding === _enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_2__.EstadoOnboarding.TERMOS_CONDICOES_ACEITO) {
        this.router.navigate(['onboarding/politicas-privacidade']);
        return false;
      }
      if (response.estadoOnboarding === _enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_2__.EstadoOnboarding.POLITICAS_PRIVACIDADE_ACEITO) {
        this.router.navigate(['onboarding/solicitacao-accesos']);
        return false;
      }
      if (response.estadoOnboarding === _enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_2__.EstadoOnboarding.SOLICITACAO_APROVADA) {
        this.router.navigate(['onboarding/boas-vindas']);
        return false;
      }
      if (response.estadoOnboarding === _enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_2__.EstadoOnboarding.BOASVINDAS_ACEITO) {
        this.router.navigate(['onboarding/sugestao-departamentos']);
        return false;
      }
      if (response.estadoOnboarding === _enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_2__.EstadoOnboarding.DEPARTAMENTOS_SELECIONADOS) {
        this.router.navigate(['onboarding/catalogos']);
        return false;
      }
      if (response.estadoOnboarding === _enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_2__.EstadoOnboarding.CATALOGO_SELECIONADOS) {
        this.router.navigate(['onboarding/selecao-perfil']);
        return false;
      }
      if (response.estadoOnboarding === _enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_2__.EstadoOnboarding.PERFIL_SELECIONADO) {
        this.router.navigate(['onboarding/parabens']);
        return false;
      }
      return false;
    }));
  }
  static {
    this.ɵfac = function StepsOnboardingGuard_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || StepsOnboardingGuard)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵinject"](_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_4__.UsuarioService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵinject"](_angular_router__WEBPACK_IMPORTED_MODULE_5__.Router));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjectable"]({
      token: StepsOnboardingGuard,
      factory: StepsOnboardingGuard.ɵfac,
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

/***/ 77610
/*!*******************************************************!*\
  !*** ./src/app/modules/core/services/lang.service.ts ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LangService: () => (/* binding */ LangService)
/* harmony export */ });
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../environments/environment */ 45312);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ngx-translate/core */ 68018);



class LangService {
  constructor(translate) {
    this.translate = translate;
    translate.addLangs(_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.langArray);
    translate.setDefaultLang(this.defaultLang());
    translate.use(this.getLang());
  }
  defaultLang() {
    return this.translate.defaultLang;
  }
  currentLang() {
    return this.translate.currentLang;
  }
  arrayLang() {
    return this.translate.getLangs();
  }
  objectLang() {
    const objectLang = [];
    this.translate.getLangs().forEach(lang => {
      objectLang.push({
        label: lang,
        value: lang
      });
    });
    return objectLang;
  }
  setUse(lang) {
    this.translate.use(lang);
    localStorage.setItem('lang', lang);
    if (window) {
      window.location.reload();
    }
  }
  getLang() {
    if (localStorage.getItem('lang')) {
      return localStorage.getItem('lang');
    } else {
      return _environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.langDefault;
    }
  }
  static {
    this.ɵfac = function LangService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || LangService)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵinject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_2__.TranslateService));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
      token: LangService,
      factory: LangService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ },

/***/ 15294
/*!**********************************************************************************!*\
  !*** ./src/app/pages/onboarding/components/boas-vindas/boas-vindas.component.ts ***!
  \**********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BoasVindasComponent: () => (/* binding */ BoasVindasComponent)
/* harmony export */ });
/* harmony import */ var src_app_modules_core_enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/modules/core/enums/estado-onboarding.enum */ 67840);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 83087);
/* harmony import */ var src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/modules/core/services/usuario/usuario.service */ 885);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! primeng/button */ 81141);





class BoasVindasComponent {
  constructor(router, usuarioService) {
    this.router = router;
    this.usuarioService = usuarioService;
  }
  ngOnInit() {}
  aceitar() {
    const request = {
      estadoOnboarding: src_app_modules_core_enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_0__.EstadoOnboarding[src_app_modules_core_enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_0__.EstadoOnboarding.BOASVINDAS_ACEITO]
    };
    this.usuarioService.cambiarEstado(request).subscribe(data => {
      this.router.navigate(['onboarding/sugestao-departamentos']);
    }, error => {
      console.error('Error fetching posts', error);
    });
  }
  static {
    this.ɵfac = function BoasVindasComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || BoasVindasComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_2__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_3__.UsuarioService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
      type: BoasVindasComponent,
      selectors: [["app-boas-vindas"]],
      standalone: false,
      decls: 19,
      vars: 0,
      consts: [[1, "content-welcome"], [1, "section"], [1, "title"], [1, "message"], [1, "paragraph"], [1, "next", "end"], ["label", "Avan\u00E7ar", 1, "custom-button", 3, "click"]],
      template: function BoasVindasComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3, " Bem-vindo ao Portal de Dados Estadual. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "div", 3)(5, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](6, " Seja bem-vindo ao Portal de Dados Estadual, o seu ponto de acesso estrat\u00E9gico para transformar dados em insights poderosos! Aqui, voc\u00EA encontrar\u00E1 as melhores ferramentas, an\u00E1lises e tend\u00EAncias para explorar o universo dos dados e impulsionar decis\u00F5es inteligentes. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](7, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](8, " Nosso portal foi projetado para aqueles que desejam dominar o potencial do Portal de Dados Estadual, Machine Learning e Intelig\u00EAncia Artificial. Com uma interface intuitiva e conte\u00FAdos de alta qualidade, voc\u00EA ter\u00E1 acesso a relat\u00F3rios, dashboards interativos, APIs e muito mais. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](9, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](10, " \uD83D\uDCA1 Explore, analise e descubra o futuro dos dados!");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](11, "br");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](12, " \uD83D\uDCCA Tome decis\u00F5es baseadas em informa\u00E7\u00F5es precisas!");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](13, "br");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](14, " \uD83D\uDD0D Aprofunde-se no conhecimento com nossas an\u00E1lises e insights! ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](15, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](16, " Sinta-se \u00E0 vontade para navegar e aproveitar ao m\u00E1ximo os recursos que disponibilizamos. Caso tenha d\u00FAvidas ou precise de suporte, nossa equipe est\u00E1 sempre pronta para ajudar. Vamos juntos transformar dados em oportunidades! ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](17, "div", 5)(18, "p-button", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function BoasVindasComponent_Template_p_button_click_18_listener() {
            return ctx.aceitar();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
        }
      },
      dependencies: [primeng_button__WEBPACK_IMPORTED_MODULE_4__.Button],
      styles: [".content-welcome[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n}\n\n.content-welcome[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  margin-top: 12rem;\n  margin-bottom: 2rem;\n  width: 60.8rem;\n}\n\n.section[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  text-align: center;\n  font-size: 3.2rem;\n  font-weight: 700;\n  line-height: 150%;\n  color: #36434d;\n}\n\n.content-welcome[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n  margin: 1rem;\n  width: 60.8rem;\n  color: #36434d;\n}\n\n.message[_ngcontent-%COMP%]   .paragraph[_ngcontent-%COMP%] {\n  text-align: left;\n  margin-top: 1.7rem;\n}\n\n.next[_ngcontent-%COMP%] {\n  width: 60.8rem;\n  margin: 3rem 0rem;\n  padding-top: 3rem;\n  border-top: 1px solid #c5d3de;\n}\n.next.center[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  justify-content: center;\n}\n.next.end[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  justify-content: flex-end;\n}\n\n  p-button.custom-button .p-button {\n  background: #038e57 !important;\n  width: 18.1rem;\n  height: 4.8rem;\n  border-radius: 0.7rem;\n  padding: 0.8rem;\n  font-weight: 400 !important;\n  font-size: 1.8rem !important;\n  color: #fdfdfd !important;\n  text-align: center !important;\n  line-height: 100% !important;\n}\n\n@media (max-width: 767px) {\n  .content-welcome[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%] {\n    max-width: 90%;\n  }\n  .next[_ngcontent-%COMP%] {\n    max-width: 90%;\n  }\n}"]
    });
  }
}

/***/ },

/***/ 28124
/*!****************************************************************************!*\
  !*** ./src/app/pages/onboarding/components/catalogo/catalogo.component.ts ***!
  \****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CatalogoComponent: () => (/* binding */ CatalogoComponent)
/* harmony export */ });
/* harmony import */ var src_app_modules_core_enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/modules/core/enums/estado-onboarding.enum */ 67840);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 83087);
/* harmony import */ var src_app_modules_core_services_lang_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/modules/core/services/lang.service */ 77610);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ngx-translate/core */ 68018);
/* harmony import */ var src_app_modules_core_services_conjunto_dados_conjunto_dados_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/modules/core/services/conjunto-dados/conjunto-dados.service */ 34083);
/* harmony import */ var src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/modules/core/services/usuario/usuario.service */ 885);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! primeng/button */ 81141);
/* harmony import */ var _shared_components_grid_grid_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../shared/components/grid/grid.component */ 52239);
/* harmony import */ var _shared_components_card_departamento_card_departamento_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../shared/components/card-departamento/card-departamento.component */ 4437);










function CatalogoComponent_ng_template_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "app-card-departamento", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("liked", function CatalogoComponent_ng_template_10_Template_app_card_departamento_liked_0_listener() {
      const item_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.changeState(item_r2.id));
    })("showDetail", function CatalogoComponent_ng_template_10_Template_app_card_departamento_showDetail_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.showDetail($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("id", item_r2.id)("tags", item_r2.recursos)("recursos", item_r2.recursos)("title", item_r2.nombre)("subtitle", item_r2.descricao)("classificacao", item_r2.classificacao)("siglaOrganizacao", item_r2.siglaOrganizacao)("like", item_r2.favoritado)("likes", item_r2.likes)("views", item_r2.views)("date", item_r2.dataAtualizacao)("user", item_r2.nomeUsuario)("urlLogo", item_r2.caminhoLogoTipo);
  }
}
class CatalogoComponent {
  constructor(router, langService, translate, conjuntoDadosService, usuarioService, cdr) {
    this.router = router;
    this.langService = langService;
    this.translate = translate;
    this.conjuntoDadosService = conjuntoDadosService;
    this.usuarioService = usuarioService;
    this.cdr = cdr;
  }
  ngOnInit() {
    this.fetchCatalogos();
  }
  fetchCatalogos() {
    this.conjuntoDadosService.buscarVisualizados().subscribe(data => {
      this.catalogos = data.map(item => ({
        id: item.id,
        nombre: item.infoNome || item.nome || item.titulo || item.infoTitulo,
        descricao: item.descricao || item.infoDescricao || '',
        statClassificacao: item.classificacaoDescricao || item.statClassificacao?.descricao || '',
        caminhoLogoTipo: item.caminhoLogoTipo || item.infoUrl || item.logoTipo,
        favoritado: item.favoritadoPor || item.favoritadoPorUsuario || item.favoritado || false,
        type: item.tipoCatalogo === 'PDF' ? 1 : 2,
        // Usa classificacaoId do novo formato ou statClassificacao.id do legado
        classificacao: item.classificacaoId || item.statClassificacao?.id || item.classificacao || 1,
        siglaOrganizacao: item.siglaOrganizacao || item.organizacaoAdministrativa?.sigla || item.departamento?.sigla || '',
        nomeOrganizacao: item.nomeOrganizacao || item.nomeOrgao || '',
        likes: item.curtidas || item.likes || item.quantidadeFavoritos || 0,
        views: item.visualizacoes || item.views || item.quantidadeVisualizacoes || 0,
        dataAtualizacao: item.dataAtualizacao || '',
        nomeUsuario: item.nomeGestorDado || item.nomeCriador || item.nomeUsuario || item.usuario?.nome || 'Sistema',
        recursos: item.recursos || []
      }));
    });
  }
  changeState(id) {
    const item = this.catalogos.find(it => it.id === id);
    if (!item) {
      return;
    }
    const estadoAnterior = item.favoritado;
    item.favoritado = !item.favoritado;
    this.cdr.markForCheck();
    this.cdr.detectChanges();
    const serviceCall = estadoAnterior ? this.conjuntoDadosService.unlike(id) : this.conjuntoDadosService.like(id);
    serviceCall.subscribe({
      next: data => {
        // Success
      },
      error: error => {
        item.favoritado = estadoAnterior;
        this.cdr.markForCheck();
        this.cdr.detectChanges();
      }
    });
  }
  showDetail(id) {
    this.router.navigate(['portal/dado', id]);
  }
  aceitar() {
    const request = {
      estadoOnboarding: src_app_modules_core_enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_0__.EstadoOnboarding[src_app_modules_core_enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_0__.EstadoOnboarding.CATALOGO_SELECIONADOS]
    };
    this.usuarioService.cambiarEstado(request).subscribe(data => {
      this.router.navigate(['onboarding/selecao-perfil']);
    }, error => {
      console.error('Error fetching posts', error);
    });
  }
  trackByCatalogo(index, item) {
    return item.id;
  }
  static {
    this.ɵfac = function CatalogoComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || CatalogoComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_2__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](src_app_modules_core_services_lang_service__WEBPACK_IMPORTED_MODULE_3__.LangService), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_ngx_translate_core__WEBPACK_IMPORTED_MODULE_4__.TranslateService), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](src_app_modules_core_services_conjunto_dados_conjunto_dados_service__WEBPACK_IMPORTED_MODULE_5__.ConjuntoDadosService), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_6__.UsuarioService), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_1__.ChangeDetectorRef));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
      type: CatalogoComponent,
      selectors: [["app-catalogo"]],
      standalone: false,
      decls: 13,
      vars: 7,
      consts: [[1, "content"], [1, "section"], [1, "header"], [1, "title"], [1, "details"], [3, "items", "total", "columns", "rows"], [1, "next", "end"], ["label", "Avan\u00E7ar", 1, "custom-button", 3, "click"], [3, "liked", "showDetail", "id", "tags", "recursos", "title", "subtitle", "classificacao", "siglaOrganizacao", "like", "likes", "views", "date", "user", "urlLogo"]],
      template: function CatalogoComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](5, "translate");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](6, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](7, "Comece seu feed de dados com o trabalho de nossos gestores de dados Recomendados.");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](8, "div", 4)(9, "app-grid", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](10, CatalogoComponent_ng_template_10_Template, 1, 13, "ng-template");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](11, "div", 6)(12, "p-button", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function CatalogoComponent_Template_p_button_click_12_listener() {
            return ctx.aceitar();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](5, 5, "choose_catalog_favority"));
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("items", ctx.catalogos)("total", (ctx.catalogos == null ? null : ctx.catalogos.length) || 0)("columns", 3)("rows", 999);
        }
      },
      dependencies: [primeng_button__WEBPACK_IMPORTED_MODULE_7__.Button, _shared_components_grid_grid_component__WEBPACK_IMPORTED_MODULE_8__.GridComponent, _shared_components_card_departamento_card_departamento_component__WEBPACK_IMPORTED_MODULE_9__.CardDepartamentoComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_4__.TranslatePipe],
      styles: ["@charset \"UTF-8\";\n.content[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n}\n\n.content[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  margin-top: 3rem;\n  text-align: center;\n}\n\n.header[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  color: #36434d;\n  font-size: 2.4rem;\n  font-weight: 700;\n  line-height: 150%;\n}\n\n.header[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #36434d;\n  font-size: 1.6rem;\n  font-weight: 400;\n  line-height: 150%;\n  margin-top: 1rem;\n}\n\n.content[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%] {\n  margin: 10rem;\n  width: 100%;\n  max-width: 130rem;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  gap: 2.3rem;\n}\n\n\n\n.section[_ngcontent-%COMP%]   .details[_ngcontent-%COMP%] {\n  width: 100%;\n}\n\n.next[_ngcontent-%COMP%] {\n  width: 100%;\n  margin: 3rem 0rem;\n  padding-top: 3rem;\n  border-top: 1px solid #c5d3de;\n}\n.next.center[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  justify-content: center;\n}\n.next.end[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  justify-content: flex-end;\n}\n\n  p-button.custom-button .p-button {\n  background: #038e57 !important;\n  width: 18.1rem;\n  height: 4.8rem;\n  border-radius: 0.7rem;\n  padding: 0.8rem;\n  font-weight: 400 !important;\n  font-size: 1.8rem !important;\n  color: #fdfdfd !important;\n  text-align: center !important;\n  line-height: 100% !important;\n}\n\n@media (max-width: 767px) {\n  .content[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%] {\n    margin: 4rem 2rem;\n    max-width: 100%;\n  }\n  .next[_ngcontent-%COMP%] {\n    max-width: 90%;\n  }\n}"]
    });
  }
}

/***/ },

/***/ 19768
/*!****************************************************************************!*\
  !*** ./src/app/pages/onboarding/components/parabens/parabens.component.ts ***!
  \****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ParabensComponent: () => (/* binding */ ParabensComponent)
/* harmony export */ });
/* harmony import */ var src_app_modules_core_enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/modules/core/enums/estado-onboarding.enum */ 67840);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 83087);
/* harmony import */ var src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/modules/core/services/usuario/usuario.service */ 885);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! primeng/button */ 81141);





class ParabensComponent {
  constructor(router, usuarioService) {
    this.router = router;
    this.usuarioService = usuarioService;
  }
  ngOnInit() {}
  avancar() {
    const request = {
      estadoOnboarding: src_app_modules_core_enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_0__.EstadoOnboarding[src_app_modules_core_enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_0__.EstadoOnboarding.PARABENS_ACEITO]
    };
    this.usuarioService.cambiarEstado(request).subscribe(data => {
      this.router.navigate(['portal']);
    }, error => {
      console.error('Error fetching posts', error);
    });
  }
  static {
    this.ɵfac = function ParabensComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ParabensComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_2__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_3__.UsuarioService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
      type: ParabensComponent,
      selectors: [["app-parabens"]],
      standalone: false,
      decls: 9,
      vars: 0,
      consts: [[1, "content-welcome"], [1, "section"], [1, "title"], [1, "message"], [1, "next", "center"], ["label", "Avan\u00E7ar", 1, "custom-button", 3, "onClick"]],
      template: function ParabensComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3, " Parab\u00E9ns, agora voc\u00EA poder\u00E1 acessar o Portal de Dados do Estado de Goi\u00E1s. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "div", 3)(5, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](6, " Acesse dados estrat\u00E9gicos, dashboards interativos e relat\u00F3rios que promovem transpar\u00EAncia e apoiam decis\u00F5es. Transforme informa\u00E7\u00F5es em solu\u00E7\u00F5es e progresso para o estado. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](7, "div", 4)(8, "p-button", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("onClick", function ParabensComponent_Template_p_button_onClick_8_listener() {
            return ctx.avancar();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
        }
      },
      dependencies: [primeng_button__WEBPACK_IMPORTED_MODULE_4__.Button],
      styles: [".content[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 43.5rem;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n}\n\n.content[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%] {\n  margin-top: 3rem;\n  width: 28rem;\n}\n\n.section[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  text-align: center;\n  font-size: 2.4rem;\n  font-weight: 700;\n  line-height: 36px;\n}\n\nspan[_ngcontent-%COMP%] {\n  text-align: center;\n  font-size: 1.6rem;\n  font-weight: 400;\n  line-height: 24px;\n}\n\n.content-welcome[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 635px;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n}\n\n.content-welcome[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%] {\n  margin-top: 3rem;\n  width: 60.8rem;\n}\n\n.section[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  text-align: center;\n  font-size: 2.4rem;\n  font-weight: 700;\n  line-height: 36px;\n}\n\n.content-welcome[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%] {\n  margin: 1rem;\n  width: 60.8rem;\n}\n\n.content[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%] {\n  margin: 1rem;\n  width: 90%;\n}\n\n.next[_ngcontent-%COMP%] {\n  width: 60.8rem;\n  margin: 3rem 0rem;\n  padding-top: 3rem;\n  border-top: 1px solid #c5d3de;\n}\n.next.center[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  justify-content: center;\n}\n.next.end[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  justify-content: flex-end;\n}\n\n  p-button.custom-button .p-button {\n  background: #038e57 !important;\n  width: 18.1rem;\n  height: 4.8rem;\n  border-radius: 0.7rem;\n  padding: 0.8rem;\n  font-weight: 400 !important;\n  font-size: 1.8rem !important;\n  color: #fdfdfd !important;\n  text-align: center !important;\n  line-height: 100% !important;\n}\n\n@media (max-width: 767px) {\n  .content-welcome[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%] {\n    margin-top: 3rem;\n    width: 90%;\n    gap: 1rem;\n  }\n  p[_ngcontent-%COMP%] {\n    max-width: 63%;\n  }\n  .next[_ngcontent-%COMP%] {\n    max-width: 90%;\n  }\n}"]
    });
  }
}

/***/ },

/***/ 49720
/*!****************************************************************************************************!*\
  !*** ./src/app/pages/onboarding/components/politica-privacidade/politica-privacidade.component.ts ***!
  \****************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PoliticaPrivacidadeComponent: () => (/* binding */ PoliticaPrivacidadeComponent)
/* harmony export */ });
/* harmony import */ var src_app_modules_core_enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/modules/core/enums/estado-onboarding.enum */ 67840);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/modules/core/services/usuario/usuario.service */ 885);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 83087);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! primeng/button */ 81141);





class PoliticaPrivacidadeComponent {
  constructor(usuarioService, router) {
    this.usuarioService = usuarioService;
    this.router = router;
    this.local = 'Goiânia, Goiás';
    this.emailContato = 'contato@exemplo.invalid';
    this.telefoneContato = '(62) 3269-4101';
  }
  ngOnInit() {
    this.dataAtual = this.formatarDataAtual();
  }
  formatarDataAtual() {
    const hoje = new Date();
    const dia = hoje.getDate().toString().padStart(2, '0');
    const mes = (hoje.getMonth() + 1).toString().padStart(2, '0');
    const ano = hoje.getFullYear();
    return `${dia}/${mes}/${ano}`;
  }
  aceitar() {
    const request = {
      estadoOnboarding: src_app_modules_core_enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_0__.EstadoOnboarding[src_app_modules_core_enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_0__.EstadoOnboarding.POLITICAS_PRIVACIDADE_ACEITO]
    };
    this.usuarioService.cambiarEstado(request).subscribe(data => {
      this.router.navigate(['onboarding/solicitacao-accesos']);
    }, error => {
      console.error('Error fetching posts', error);
    });
  }
  static {
    this.ɵfac = function PoliticaPrivacidadeComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || PoliticaPrivacidadeComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_2__.UsuarioService), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_3__.Router));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
      type: PoliticaPrivacidadeComponent,
      selectors: [["app-politica-privacidade"]],
      standalone: false,
      decls: 120,
      vars: 4,
      consts: [[1, "content"], [1, "header"], [1, "title"], [1, "termos"], [1, "paragraph"], [1, "subtitle"], [1, "next", "end"], ["label", "Aceitar", 1, "custom-button", 3, "click"]],
      template: function PoliticaPrivacidadeComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3, " Pol\u00EDtica de");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](4, "br");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5, " Privacidade");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](6, "div", 3)(7, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](8, "Pol\u00EDtica de Privacidade do Portal de Dados Estadual");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](9, "div", 4)(10, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](11, "\u00DAltima atualiza\u00E7\u00E3o: 11/02/2025");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](12, "div", 4)(13, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](14, " O Portal de Dados Estadual, comprometido com a privacidade e a prote\u00E7\u00E3o de dados pessoais, estabelece a presente Pol\u00EDtica de Privacidade para informar como as informa\u00E7\u00F5es dos usu\u00E1rios s\u00E3o coletadas, utilizadas, armazenadas e protegidas. Ao utilizar o portal, voc\u00EA concorda com os termos aqui descritos. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](15, "div", 4)(16, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](17, "1. Informa\u00E7\u00F5es Coletadas");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](18, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](19, " Durante o uso do portal, podemos coletar as seguintes informa\u00E7\u00F5es pessoais e t\u00E9cnicas: ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](20, "ul")(21, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](22, " Dados pessoais fornecidos: Nome, CPF, e-mail, \u00F3rg\u00E3o de lota\u00E7\u00E3o e telefone, fornecidos no momento do cadastro ou da solicita\u00E7\u00E3o de acesso. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](23, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](24, " Dados t\u00E9cnicos: Informa\u00E7\u00F5es sobre o dispositivo utilizado para acessar o portal, como endere\u00E7o IP, navegador e sistema operacional. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](25, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](26, " Dados de navega\u00E7\u00E3o: Hist\u00F3rico de intera\u00E7\u00F5es no portal, como buscas realizadas, p\u00E1ginas visitadas e ferramentas acessadas. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](27, "div", 4)(28, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](29, "2. Finalidade da Coleta de Dados");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](30, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](31, " Os dados coletados s\u00E3o utilizados para: ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](32, "ul")(33, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](34, " Identificar e autenticar usu\u00E1rios. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](35, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](36, " Oferecer servi\u00E7os personalizados de acordo com o perfil de acesso (usu\u00E1rio padr\u00E3o, gestor p\u00FAblico, etc.). ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](37, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](38, " Monitorar e melhorar a experi\u00EAncia no portal. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](39, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](40, " Garantir a seguran\u00E7a do sistema e prevenir fraudes ou acessos n\u00E3o autorizados. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](41, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](42, " Cumprir obriga\u00E7\u00F5es legais ou regulat\u00F3rias. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](43, "div", 4)(44, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](45, "3. Compartilhamento de Informa\u00E7\u00F5es");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](46, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](47, " Os dados pessoais coletados pelo Portal de Dados Estadual podem ser compartilhados nos seguintes casos: ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](48, "ul")(49, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](50, " Com \u00F3rg\u00E3os estaduais parceiros: Para fins de autoriza\u00E7\u00E3o de acesso a dados e ferramentas. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](51, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](52, " Quando exigido por lei: Para atender determina\u00E7\u00F5es judiciais ou administrativas. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](53, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](54, " Com provedores de servi\u00E7os: Apenas para execu\u00E7\u00E3o de atividades relacionadas \u00E0 opera\u00E7\u00E3o do portal, sob estrita confidencialidade. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](55, "div", 4)(56, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](57, "4. Armazenamento e Seguran\u00E7a");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](58, "span")(59, "ul")(60, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](61, " Os dados s\u00E3o armazenados em servidores seguros, adotando-se pr\u00E1ticas robustas de prote\u00E7\u00E3o contra acessos n\u00E3o autorizados, perda ou uso indevido. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](62, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](63, " As informa\u00E7\u00F5es s\u00E3o mantidas pelo per\u00EDodo necess\u00E1rio para cumprir as finalidades descritas, respeitando prazos legais. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](64, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](65, " Medidas como criptografia e controles de acesso restrito s\u00E3o aplicadas para proteger as informa\u00E7\u00F5es. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](66, "div", 4)(67, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](68, "5. Direitos do Usu\u00E1rio");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](69, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](70, " De acordo com a Lei Geral de Prote\u00E7\u00E3o de Dados (Lei n\u00BA 13.709/2018), voc\u00EA tem os seguintes direitos: ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](71, "ul")(72, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](73, " Acessar: Solicitar informa\u00E7\u00F5es sobre o tratamento de seus dados. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](74, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](75, " Corrigir: Pedir a atualiza\u00E7\u00E3o ou corre\u00E7\u00E3o de dados incompletos ou desatualizados. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](76, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](77, " Excluir: Requerer a exclus\u00E3o de seus dados, exceto quando houver obriga\u00E7\u00E3o legal para mant\u00EA-los. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](78, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](79, " Revogar consentimento: Retirar o consentimento para o uso de dados espec\u00EDficos, quando aplic\u00E1vel. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](80, " Solicita\u00E7\u00F5es podem ser enviadas para o e-mail de suporte ao usu\u00E1rio: [insira o e-mail de contato]. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](81, "div", 4)(82, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](83, "6. Cookies e Tecnologias Similares");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](84, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](85, " O portal utiliza cookies e tecnologias semelhantes para: ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](86, "ul")(87, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](88, " Melhorar a navega\u00E7\u00E3o e experi\u00EAncia do usu\u00E1rio. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](89, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](90, " Coletar dados de desempenho e uso do portal. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](91, " Voc\u00EA pode desativar cookies no navegador, mas isso pode impactar algumas funcionalidades do portal. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](92, "div", 4)(93, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](94, "7. Altera\u00E7\u00F5es na Pol\u00EDtica de Privacidade");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](95, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](96, " Esta pol\u00EDtica pode ser alterada a qualquer momento para refletir mudan\u00E7as no portal ou atualiza\u00E7\u00F5es legais. As altera\u00E7\u00F5es ser\u00E3o comunicadas no portal e entrar\u00E3o em vigor imediatamente ap\u00F3s a publica\u00E7\u00E3o. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](97, "div", 4)(98, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](99, "8. Contato");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](100, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](101, " Em caso de d\u00FAvidas, reclama\u00E7\u00F5es ou solicita\u00E7\u00F5es relacionadas \u00E0 privacidade, entre em contato: ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](102, "ul")(103, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](104);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](105, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](106);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](107, "div", 4)(108, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](109, "9. Disposi\u00E7\u00F5es Gerais");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](110, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](111, " Esta Pol\u00EDtica de Privacidade est\u00E1 em conformidade com a Lei Geral de Prote\u00E7\u00E3o de Dados e demais legisla\u00E7\u00F5es aplic\u00E1veis. Ao utilizar o Portal de Dados Estadual, voc\u00EA declara que leu e concorda com esta pol\u00EDtica. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](112, "div", 4)(113, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](114);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](115, "br");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](116, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](117, " Administra\u00E7\u00E3o do Portal de Dados Estadual ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](118, "div", 6)(119, "p-button", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function PoliticaPrivacidadeComponent_Template_p_button_click_119_listener() {
            return ctx.aceitar();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](104);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" E-mail: ", ctx.emailContato, " ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" Telefone: ", ctx.telefoneContato, " ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate2"](" ", ctx.local, ", ", ctx.dataAtual, " ");
        }
      },
      dependencies: [primeng_button__WEBPACK_IMPORTED_MODULE_4__.Button],
      styles: [".content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  width: 100%;\n  color: #36434d;\n}\n\n.header[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  width: 100%;\n  height: 43.5rem;\n  background: #038e57;\n}\n\n.header[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  color: #fff;\n  font-size: 6.4rem;\n  font-weight: 700;\n  margin: 0 7rem;\n  line-height: 150%;\n}\n\n.termos[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  margin: 6rem 0rem;\n  gap: 1rem;\n  width: 103.4rem;\n}\n\n.termos[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  font-size: 3.2rem;\n  font-weight: 700;\n  line-height: 150%;\n}\n\n.termos[_ngcontent-%COMP%]   .paragraph[_ngcontent-%COMP%] {\n  text-align: justify;\n  margin-top: 1.5rem;\n}\n\n.paragraph[_ngcontent-%COMP%]   .subtitle[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 700;\n  line-height: 150%;\n}\n\n.paragraph[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  margin-top: 0.5rem;\n  font-size: 1.8rem;\n  font-weight: 400;\n  line-height: 150%;\n}\n\n.next[_ngcontent-%COMP%] {\n  width: 103.4rem;\n  margin: 3rem 0rem;\n  padding-top: 3rem;\n  border-top: 1px solid #c5d3de;\n}\n.next.center[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  justify-content: center;\n}\n.next.end[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  justify-content: flex-end;\n}\n\n  p-button.custom-button .p-button {\n  background: #038e57 !important;\n  width: 18.1rem;\n  height: 4.8rem;\n  border-radius: 0.7rem;\n  padding: 0.8rem;\n  font-weight: 400 !important;\n  font-size: 1.8rem !important;\n  color: #fdfdfd !important;\n  text-align: center !important;\n  line-height: 100% !important;\n}\n\n@media (max-width: 767px) {\n  .header[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n    font-size: 5.4rem;\n  }\n  .termos[_ngcontent-%COMP%] {\n    max-width: 90%;\n  }\n  .next[_ngcontent-%COMP%] {\n    max-width: 90%;\n  }\n}"]
    });
  }
}

/***/ },

/***/ 76062
/*!****************************************************************************************!*\
  !*** ./src/app/pages/onboarding/components/selecao-perfil/selecao-perfil.component.ts ***!
  \****************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SelecaoPerfilComponent: () => (/* binding */ SelecaoPerfilComponent)
/* harmony export */ });
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var src_app_modules_core_enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/modules/core/enums/estado-onboarding.enum */ 67840);
/* harmony import */ var src_app_modules_core_enums_perfil_enum__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/modules/core/enums/perfil.enum */ 42646);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var src_app_modules_core_services_solicitacao_troca_perfil_solicitacao_troca_perfil_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/modules/core/services/solicitacao-troca-perfil/solicitacao-troca-perfil.service */ 17031);
/* harmony import */ var src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/modules/core/services/usuario/usuario.service */ 885);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 83087);
/* harmony import */ var src_app_modules_core_services_valitation_form_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/modules/core/services/valitation-form.service */ 43406);
/* harmony import */ var primeng_api__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! primeng/api */ 5779);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! primeng/button */ 81141);
/* harmony import */ var _shared_components_card_perfil_card_perfil_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../shared/components/card-perfil/card-perfil.component */ 38861);
/* harmony import */ var _shared_components_input_textarea_input_textarea_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../shared/components/input-textarea/input-textarea.component */ 55265);














const _c0 = (a0, a1) => ({
  required: a0,
  invalid: a1
});
function SelecaoPerfilComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 14)(1, "app-card-perfil", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("stateChange", function SelecaoPerfilComponent_div_14_Template_app_card_perfil_stateChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.changeState($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("id", item_r3.id)("title", item_r3.title)("description", item_r3.description)("selected", item_r3.selected);
  }
}
function SelecaoPerfilComponent_div_15_span_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, " Perfil deve ser informado");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function SelecaoPerfilComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](1, SelecaoPerfilComponent_div_15_span_1_Template, 2, 0, "span", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r1.perfil.errors == null ? null : ctx_r1.perfil.errors["required"]);
  }
}
/** Perfis que exigem justificativa obrigatória (Mensagem) para serem solicitados. */
const PERFIS_COM_JUSTIFICATIVA_OBRIGATORIA = [src_app_modules_core_enums_perfil_enum__WEBPACK_IMPORTED_MODULE_2__.PerfilUsuario.GESTOR_DE_DADOS, src_app_modules_core_enums_perfil_enum__WEBPACK_IMPORTED_MODULE_2__.PerfilUsuario.GESTOR_DE_PRODUTO];
class SelecaoPerfilComponent {
  constructor(formBuilder, solicitacaoTrocaPerfilService, usuarioService, router, validationFormService, messageService) {
    this.formBuilder = formBuilder;
    this.solicitacaoTrocaPerfilService = solicitacaoTrocaPerfilService;
    this.usuarioService = usuarioService;
    this.router = router;
    this.validationFormService = validationFormService;
    this.messageService = messageService;
    this.listPerfil = [];
    this.submitted = false;
    this.disabledComment = true;
    /** true enquanto a chamada de submit está em andamento. */
    this.enviando = false;
  }
  ngOnInit() {
    this.form = this.formBuilder.group({
      perfil: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.Validators.required],
      comment: [null, [_angular_forms__WEBPACK_IMPORTED_MODULE_0__.Validators.maxLength(200)]]
    });
    this.listPerfil = [{
      id: src_app_modules_core_enums_perfil_enum__WEBPACK_IMPORTED_MODULE_2__.PerfilUsuario.BASICO,
      title: 'Perfil Usuário Comum:',
      description: 'Usuário comum com acesso autorizado aos conjuntos de dados e ferramentas da plataforma. Pode explorar, consultar, analisar dados, gerar visualizações, extrair insights e exportar resultados. Deve seguir as políticas de segurança e governança. Não possui permissões administrativas para alterar, excluir ou cadastrar dados ou ferramentas.',
      selected: false
    }, {
      id: src_app_modules_core_enums_perfil_enum__WEBPACK_IMPORTED_MODULE_2__.PerfilUsuario.GESTOR_DE_DADOS,
      title: 'Perfil Gestor de Dados:',
      description: 'Indispensável para gestores de dados, o Perfil Gestor de Dados simplifica a administração de bancos de dados, utilizando o Portal de Dados Estadual estadual como repositório central. Gerencia com eficiência os acessos, assegurando controle sobre permissões e garantindo a segurança dos dados disponibilizados.',
      selected: false
    }];
    this.selecionarPerfil(src_app_modules_core_enums_perfil_enum__WEBPACK_IMPORTED_MODULE_2__.PerfilUsuario.BASICO);
  }
  selecionarPerfil(id) {
    this.selected = id;
    this.listPerfil.forEach(it => it.selected = it.id === id);
    this.form.get('perfil')?.setValue(id);
    const exigeJustificativa = PERFIS_COM_JUSTIFICATIVA_OBRIGATORIA.includes(id);
    this.validationFormService.toggleValidatorRequired(exigeJustificativa, this.comment);
    this.disabledComment = !exigeJustificativa;
    if (!exigeJustificativa) {
      this.comment.setValue(null);
    }
  }
  /** Clicar no card já selecionado não deve deixar a seleção vazia — sempre há exatamente um perfil marcado. */
  changeState(id) {
    if (id === this.selected) {
      return;
    }
    this.selecionarPerfil(id);
  }
  aceitar() {
    if (this.enviando) {
      return;
    }
    this.submitted = true;
    if (this.form.invalid) {
      return;
    }
    this.enviando = true;
    // BASICO é concedido de imediato, sem aprovação do administrador — não
    // cria solicitação de troca de perfil (nenhum POST). Só avança o
    // estado do onboarding e segue pra tela de Parabéns.
    if (this.selected === src_app_modules_core_enums_perfil_enum__WEBPACK_IMPORTED_MODULE_2__.PerfilUsuario.BASICO) {
      this.avancarParaParabens();
      return;
    }
    // Importante: este POST NÃO pode ser chamado de novo como forma de
    // "consultar status" — cada chamada cria uma solicitação nova.
    const request = {
      perfilDesejado: src_app_modules_core_enums_perfil_enum__WEBPACK_IMPORTED_MODULE_2__.PerfilUsuario[this.selected],
      mensagem: this.comment.value || null
    };
    this.solicitacaoTrocaPerfilService.criar(request).subscribe({
      next: response => this.tratarSucesso(response),
      error: error => this.tratarErro(error)
    });
  }
  tratarSucesso(response) {
    if (response.status === 'PENDENTE') {
      this.enviando = false;
      this.router.navigate(['onboarding/solicitacao-enviada']);
      return;
    }
    this.avancarParaParabens();
  }
  /** Avança o estadoOnboarding real e segue pra tela de Parabéns. */
  avancarParaParabens() {
    const estadoRequest = {
      estadoOnboarding: src_app_modules_core_enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_1__.EstadoOnboarding[src_app_modules_core_enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_1__.EstadoOnboarding.PERFIL_SELECIONADO]
    };
    this.usuarioService.cambiarEstado(estadoRequest).subscribe({
      next: () => {
        this.enviando = false;
        this.router.navigate(['onboarding/parabens']);
      },
      error: error => {
        this.enviando = false;
        console.error('Erro ao cambiarEstado', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Erro',
          detail: 'Não foi possível confirmar seu perfil. Tente novamente.'
        });
      }
    });
  }
  tratarErro(error) {
    this.enviando = false;
    console.error('Erro ao solicitar perfil', error);
    const problem = error?.error ?? {};
    this.messageService.add({
      severity: 'error',
      summary: problem.title || 'Erro',
      detail: problem.detail || 'Não foi possível processar sua solicitação. Tente novamente.'
    });
  }
  invalidControl(control) {
    return this.validationFormService.isControlInvalid(control, this.submitted);
  }
  hasValidatorRequired(control) {
    return this.validationFormService.hasValidatorRequired(control);
  }
  get comment() {
    return this.form.controls.comment;
  }
  get perfil() {
    return this.form.controls.perfil;
  }
  static {
    this.ɵfac = function SelecaoPerfilComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || SelecaoPerfilComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_0__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](src_app_modules_core_services_solicitacao_troca_perfil_solicitacao_troca_perfil_service__WEBPACK_IMPORTED_MODULE_4__.SolicitacaoTrocaPerfilService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_5__.UsuarioService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_6__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](src_app_modules_core_services_valitation_form_service__WEBPACK_IMPORTED_MODULE_7__.ValidationFormService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](primeng_api__WEBPACK_IMPORTED_MODULE_8__.MessageService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
      type: SelecaoPerfilComponent,
      selectors: [["app-selecao-perfil"]],
      standalone: false,
      decls: 19,
      vars: 13,
      consts: [[3, "formGroup"], [1, "content"], [1, "section"], [1, "header"], [1, "title"], [1, "details"], [1, "form-group", 3, "ngClass"], [1, "form-label"], ["role", "radiogroup", "aria-label", "Perfil"], ["class", "card-perfil-container", "style", "margin-top: 1.5rem; margin-bottom: 1.5rem", 4, "ngFor", "ngForOf"], ["class", "invalid-feedback", 4, "ngIf"], ["formControlName", "comment", "label", "Mensagem", "info", "M\u00E1ximo 200 caracteres.", "placeholder", "Insira uma mensagem para o colaborador", 3, "control", "disabled", "maxlength", "submitted"], [1, "next", "end"], ["label", "Avan\u00E7ar", 1, "custom-button", 3, "onClick", "disabled", "loading"], [1, "card-perfil-container", 2, "margin-top", "1.5rem", "margin-bottom", "1.5rem"], [3, "stateChange", "id", "title", "description", "selected"], [1, "invalid-feedback"], [4, "ngIf"]],
      template: function SelecaoPerfilComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div")(1, "form", 0)(2, "div", 1)(3, "div", 2)(4, "div", 3)(5, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](6, " Encontre o perfil perfeito para potencializar sua experi\u00EAncia com dados ");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](7, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](8, "Escolha o perfil que eleva sua efici\u00EAncia em dados. Seja l\u00EDder, ou gestor, encontre a solu\u00E7\u00E3o ideal para suas demandas.");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](9, "div", 5)(10, "div", 6)(11, "label", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](12, "Perfil");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](13, "div", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](14, SelecaoPerfilComponent_div_14_Template, 2, 4, "div", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](15, SelecaoPerfilComponent_div_15_Template, 2, 1, "div", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](16, "app-input-textarea", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](17, "div", 12)(18, "p-button", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("onClick", function SelecaoPerfilComponent_Template_p_button_onClick_18_listener() {
            return ctx.aceitar();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("formGroup", ctx.form);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](9);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngClass", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction2"](10, _c0, ctx.hasValidatorRequired(ctx.perfil), ctx.invalidControl(ctx.perfil)));
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx.listPerfil);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.invalidControl(ctx.perfil));
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("control", ctx.comment)("disabled", ctx.disabledComment)("maxlength", 200)("submitted", ctx.submitted);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", ctx.form.invalid || ctx.enviando)("loading", ctx.enviando);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_9__.NgClass, _angular_common__WEBPACK_IMPORTED_MODULE_9__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_9__.NgIf, primeng_button__WEBPACK_IMPORTED_MODULE_10__.Button, _shared_components_card_perfil_card_perfil_component__WEBPACK_IMPORTED_MODULE_11__.CardPerfilComponent, _shared_components_input_textarea_input_textarea_component__WEBPACK_IMPORTED_MODULE_12__.InputTextareaComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_0__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_0__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.MaxLengthValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.FormControlName],
      styles: [".content[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n}\n\n.content[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  margin-top: 3rem;\n  margin-bottom: 1.5rem;\n}\n\n.header[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  color: #36434d;\n  font-size: 2.4rem;\n  font-weight: 700;\n  line-height: 36px;\n  margin-bottom: 1.5rem;\n}\n\n.header[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #36434d;\n  font-size: 1.6rem;\n  font-weight: 400;\n  line-height: 150%;\n}\n\n.content[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%] {\n  margin-top: 10rem;\n  margin-bottom: 4rem;\n  width: 60.8rem;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  gap: 2.3rem;\n}\n\n.section[_ngcontent-%COMP%]   .details[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  gap: 2rem;\n}\n\n.card-perfil-container[_ngcontent-%COMP%], \napp-input-textarea[_ngcontent-%COMP%] {\n  width: 100% !important;\n}\n\n  .section .details app-input-textarea {\n  width: 100% !important;\n}\n  .section .details app-input-textarea .form-group, \n  .section .details app-input-textarea .form-field, \n  .section .details app-input-textarea .input-container {\n  width: 100% !important;\n  margin: 0 !important;\n}\n  .section .details app-input-textarea .form-label, \n  .section .details app-input-textarea label {\n  width: 100% !important;\n  margin-bottom: 1rem !important;\n  font-size: 1.8rem !important;\n  font-weight: 500 !important;\n  color: #26272b !important;\n}\n  .section .details app-input-textarea textarea, \n  .section .details app-input-textarea .form-control, \n  .section .details app-input-textarea .p-inputtextarea {\n  width: 100% !important;\n  min-height: 120px !important;\n  padding: 1.2rem !important;\n  border: 1px solid #e0e0e0 !important;\n  border-radius: 8px !important;\n  font-size: 1.4rem !important;\n  line-height: 1.5 !important;\n  resize: vertical !important;\n  box-sizing: border-box !important;\n}\n  .section .details app-input-textarea .form-info, \n  .section .details app-input-textarea .info-text, \n  .section .details app-input-textarea small {\n  font-size: 1.2rem !important;\n  color: #666 !important;\n  margin-top: 0.5rem !important;\n}\n\n.card-perfil-container[_ngcontent-%COMP%] {\n  width: 100%;\n}\n\n  .card-perfil-container app-card-perfil {\n  display: block !important;\n  width: 100% !important;\n}\n  .card-perfil-container app-card-perfil > * {\n  display: flex !important;\n  flex-direction: column !important;\n  padding: 1.5rem !important;\n  border: 1px solid #e0e0e0 !important;\n  border-radius: 8px !important;\n  background: white !important;\n  gap: 0 !important;\n}\n  .card-perfil-container app-card-perfil > * > div:first-child, \n  .card-perfil-container app-card-perfil .card-header, \n  .card-perfil-container app-card-perfil .header-section {\n  display: flex !important;\n  flex-direction: row !important;\n  align-items: flex-start !important;\n  gap: 12px !important;\n  margin-bottom: 12px !important;\n  width: 100% !important;\n}\n  .card-perfil-container app-card-perfil input[type=checkbox], \n  .card-perfil-container app-card-perfil mat-checkbox, \n  .card-perfil-container app-card-perfil p-checkbox, \n  .card-perfil-container app-card-perfil .checkbox, \n  .card-perfil-container app-card-perfil .form-check-input {\n  flex-shrink: 0 !important;\n  margin: 0 !important;\n  margin-top: 2px !important;\n  width: auto !important;\n  height: auto !important;\n  order: 1 !important;\n}\n  .card-perfil-container app-card-perfil h1,   .card-perfil-container app-card-perfil h2,   .card-perfil-container app-card-perfil h3,   .card-perfil-container app-card-perfil h4,   .card-perfil-container app-card-perfil h5,   .card-perfil-container app-card-perfil h6, \n  .card-perfil-container app-card-perfil .title, \n  .card-perfil-container app-card-perfil .card-title, \n  .card-perfil-container app-card-perfil label[for] {\n  flex: 1 !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  font-weight: 600 !important;\n  font-size: 1.6rem !important;\n  line-height: 1.4 !important;\n  color: #333 !important;\n  text-align: left !important;\n  order: 2 !important;\n}\n  .card-perfil-container app-card-perfil p, \n  .card-perfil-container app-card-perfil .description, \n  .card-perfil-container app-card-perfil .card-text, \n  .card-perfil-container app-card-perfil .card-description {\n  margin: 0 !important;\n  padding: 0 !important;\n  font-size: 1.4rem !important;\n  line-height: 1.5 !important;\n  color: #666 !important;\n  text-align: left !important;\n  order: 3 !important;\n  width: 100% !important;\n}\n\n  .card-perfil-container app-card-perfil > * {\n  display: grid !important;\n  grid-template-columns: auto 1fr !important;\n  grid-template-rows: auto auto !important;\n  grid-column-gap: 12px !important;\n  grid-row-gap: 12px !important;\n  align-items: start !important;\n  padding: 1.5rem !important;\n  border: 1px solid #e0e0e0 !important;\n  border-radius: 8px !important;\n  background: white !important;\n}\n  .card-perfil-container app-card-perfil > * input[type=checkbox], \n  .card-perfil-container app-card-perfil > * mat-checkbox, \n  .card-perfil-container app-card-perfil > * p-checkbox {\n  grid-column: 1 !important;\n  grid-row: 1 !important;\n  margin: 2px 0 0 0 !important;\n  justify-self: start !important;\n  align-self: start !important;\n}\n  .card-perfil-container app-card-perfil > * h1,   .card-perfil-container app-card-perfil > * h2,   .card-perfil-container app-card-perfil > * h3,   .card-perfil-container app-card-perfil > * h4,   .card-perfil-container app-card-perfil > * h5,   .card-perfil-container app-card-perfil > * h6, \n  .card-perfil-container app-card-perfil > * .title, \n  .card-perfil-container app-card-perfil > * label[for] {\n  grid-column: 2 !important;\n  grid-row: 1 !important;\n  margin: 0 !important;\n  font-weight: 600 !important;\n  align-self: start !important;\n  justify-self: start !important;\n}\n  .card-perfil-container app-card-perfil > * p, \n  .card-perfil-container app-card-perfil > * .description {\n  grid-column: 1/-1 !important;\n  grid-row: 2 !important;\n  margin: 0 !important;\n  font-size: 1.4rem !important;\n  line-height: 1.5 !important;\n  color: #666 !important;\n}\n\n  .custom-success-dialog .p-dialog-header {\n  display: none !important;\n}\n  .custom-success-dialog .p-dialog-content {\n  padding: 0 !important;\n  border-radius: 12px !important;\n}\n  .custom-success-dialog .p-dialog {\n  border-radius: 12px !important;\n  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1) !important;\n  overflow: hidden !important;\n}\n\n.success-dialog-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 3rem 2rem;\n  text-align: center;\n  min-height: 240px;\n}\n\n.success-icon[_ngcontent-%COMP%] {\n  margin-bottom: 1.5rem;\n}\n.success-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 4rem;\n  color: #038e57;\n  animation: _ngcontent-%COMP%_successPulse 0.6s ease-out;\n}\n\n@keyframes _ngcontent-%COMP%_successPulse {\n  0% {\n    transform: scale(0.8);\n    opacity: 0.6;\n  }\n  50% {\n    transform: scale(1.1);\n  }\n  100% {\n    transform: scale(1);\n    opacity: 1;\n  }\n}\n.success-title[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  font-weight: 600;\n  color: #333;\n  margin: 0 0 1rem 0;\n  line-height: 1.3;\n}\n\n.success-message[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  color: #666;\n  line-height: 1.5;\n  margin: 0 0 2rem 0;\n  max-width: 320px;\n}\n\n.success-actions[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  justify-content: center;\n}\n\n  .success-button .p-button {\n  background: #038e57 !important;\n  border: none !important;\n  border-radius: 8px !important;\n  padding: 1rem 3rem !important;\n  font-size: 1.6rem !important;\n  font-weight: 500 !important;\n  color: white !important;\n  min-width: 120px !important;\n  transition: all 0.3s ease !important;\n}\n  .success-button .p-button:hover {\n  background: #02754a !important;\n  transform: translateY(-1px) !important;\n  box-shadow: 0 4px 12px rgba(3, 142, 87, 0.3) !important;\n}\n  .success-button .p-button:active {\n  transform: translateY(0) !important;\n}\n  .success-button .p-button .p-button-loading-icon {\n  color: white !important;\n}\n\n.next[_ngcontent-%COMP%] {\n  width: 60.8rem;\n  margin: 3rem 0rem;\n  padding-top: 3rem;\n  border-top: 1px solid #c5d3de;\n}\n.next.center[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  justify-content: center;\n}\n.next.end[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  justify-content: flex-end;\n}\n\n  p-button.custom-button .p-button {\n  background: #038e57 !important;\n  width: 18.1rem;\n  height: 4.8rem;\n  border-radius: 0.7rem;\n  padding: 0.8rem;\n  font-weight: 400 !important;\n  font-size: 1.8rem !important;\n  color: #fdfdfd !important;\n  text-align: center !important;\n  line-height: 100% !important;\n}\n\n.form-group-inline[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n.form-group-inline[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  margin-right: 0.5rem;\n}\n\n.invalid-feedback[_ngcontent-%COMP%] {\n  display: block;\n}\n\n.invalid[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%] {\n  border: 1px solid #ed3237 !important;\n  box-shadow: 0 0 0 0.2rem #ffcdce !important;\n}\n.invalid[_ngcontent-%COMP%]   .invalid-feedback[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 0.2rem;\n}\n.invalid[_ngcontent-%COMP%]   .invalid-feedback[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  color: #ed3237;\n}\n\n.required[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]::after {\n  color: #cf2c30;\n  content: \"*\";\n  display: inline;\n}\n\n.form-label[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 500;\n  line-height: 140%;\n  color: #26272b;\n  margin-bottom: 1rem;\n}\n\n.content-message[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 43.5rem;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n}\n\n.content-message[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%] {\n  margin-top: 3rem;\n  width: 60.8rem;\n}\n\n.content-message[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  text-align: center;\n  font-size: 2.4rem;\n  font-weight: 700;\n  line-height: 150%;\n  color: #36434d;\n}\n\n.content-message[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  text-align: center;\n  font-size: 1.6rem;\n  font-weight: 400;\n  line-height: 24px;\n  color: #36434d;\n  margin-top: 2rem;\n}\n\n@media (max-width: 767px) {\n  .content[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%] {\n    max-width: 90%;\n    width: 90% !important;\n  }\n  .next[_ngcontent-%COMP%] {\n    max-width: 90%;\n    width: 90% !important;\n  }\n  .card-perfil-container[_ngcontent-%COMP%], \n     .section .details app-input-textarea {\n    width: 100% !important;\n  }\n    .section .details app-input-textarea textarea, \n     .section .details app-input-textarea .form-control, \n     .section .details app-input-textarea .p-inputtextarea {\n    min-height: 100px !important;\n    padding: 1rem !important;\n  }\n    .custom-success-dialog .p-dialog {\n    width: 95% !important;\n    margin: 0 auto !important;\n  }\n  .success-dialog-content[_ngcontent-%COMP%] {\n    padding: 2rem 1.5rem !important;\n  }\n  .success-title[_ngcontent-%COMP%] {\n    font-size: 1.8rem !important;\n  }\n  .success-message[_ngcontent-%COMP%] {\n    font-size: 1.3rem !important;\n    max-width: 280px !important;\n  }\n}\n@media (max-width: 480px) {\n  .content[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%] {\n    width: 95% !important;\n    max-width: 95%;\n  }\n  .next[_ngcontent-%COMP%] {\n    width: 95% !important;\n    max-width: 95%;\n  }\n    .custom-success-dialog .p-dialog {\n    width: 98% !important;\n  }\n}"]
    });
  }
}

/***/ },

/***/ 23366
/*!**************************************************************************************************!*\
  !*** ./src/app/pages/onboarding/components/solicitacao-accesos/solicitacao-accesos.component.ts ***!
  \**************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SolicitacaoAccesosComponent: () => (/* binding */ SolicitacaoAccesosComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 83087);
/* harmony import */ var src_app_modules_core_services_solicitacao_acesso_solicitacao_acesso_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/modules/core/services/solicitacao-acesso/solicitacao-acesso.service */ 21619);
/* harmony import */ var src_app_modules_core_services_buscar_solicitacao_dados_buscar_solicitacao_dados__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/modules/core/services/buscar-solicitacao-dados/buscar-solicitacao-dados */ 22662);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! primeng/button */ 81141);






function SolicitacaoAccesosComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div")(1, "div", 1)(2, "div", 2)(3, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](4, " Voc\u00EA ainda n\u00E3o possui permiss\u00E3o para acessar a plataforma Portal de Dados Estadual. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, " Solicite agora o seu acesso ao administrador da plataforma. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "div", 4)(8, "p-button", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function SolicitacaoAccesosComponent_div_0_Template_p_button_click_8_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r1.solicitarAcesso());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()();
  }
}
function SolicitacaoAccesosComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div")(1, "div", 1)(2, "div", 2)(3, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](4, "Sua solicita\u00E7\u00E3o foi efetuada com sucesso.");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, " Fique atento ao seu e-mail voc\u00EA receber\u00E1 o status da sua solicita\u00E7\u00E3o por e-mail. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
  }
}
class SolicitacaoAccesosComponent {
  constructor(router, activatedRoute, solicitacaoAcessoService, buscarSolicitacaoDadosService) {
    this.router = router;
    this.activatedRoute = activatedRoute;
    this.solicitacaoAcessoService = solicitacaoAcessoService;
    this.buscarSolicitacaoDadosService = buscarSolicitacaoDadosService;
  }
  ngOnInit() {
    this.solicitou = false;
    this.buscarSolicitacaoDadosService.obterSolicitacoesPorStatus('APROVADA').subscribe({
      next: resp => {
        const temAprovada = resp?.solicitacoes && resp.solicitacoes.length > 0;
        if (temAprovada) {
          this.router.navigate(['onboarding/boas-vindas']);
        } else {
          this.verificarSolicitacaoEmAnalise();
        }
      },
      error: err => {
        console.error('Erro ao buscar solicitações APROVADA', err);
        this.verificarSolicitacaoEmAnalise();
      }
    });
  }
  verificarSolicitacaoEmAnalise() {
    this.buscarSolicitacaoDadosService.obterSolicitacoesPorStatus('EM_ANALISE').subscribe({
      next: resp => {
        const temEmAnalise = resp?.solicitacoes && resp.solicitacoes.length > 0;
        this.solicitou = temEmAnalise;
      },
      error: err => {
        console.error('Erro ao buscar solicitações EM_ANALISE', err);
        this.solicitou = false;
      }
    });
  }
  solicitarAcesso() {
    this.solicitacaoAcessoService.solicitarAcesso().subscribe({
      next: () => {
        this.solicitou = true;
      },
      error: err => {
        console.error('Erro ao solicitar acesso', err);
      }
    });
  }
  static {
    this.ɵfac = function SolicitacaoAccesosComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || SolicitacaoAccesosComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_1__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_1__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_modules_core_services_solicitacao_acesso_solicitacao_acesso_service__WEBPACK_IMPORTED_MODULE_2__.SolicitacaoAcessoService), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_modules_core_services_buscar_solicitacao_dados_buscar_solicitacao_dados__WEBPACK_IMPORTED_MODULE_3__.BuscarSolicitacaoDadosService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: SolicitacaoAccesosComponent,
      selectors: [["app-solicitacao-accesos"]],
      standalone: false,
      decls: 2,
      vars: 2,
      consts: [[4, "ngIf"], [1, "content"], [1, "section"], [1, "title"], [1, "next", "center"], ["label", "Solicitar Acesso", 1, "custom-button", 3, "click"]],
      template: function SolicitacaoAccesosComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](0, SolicitacaoAccesosComponent_div_0_Template, 9, 0, "div", 0)(1, SolicitacaoAccesosComponent_div_1_Template, 7, 0, "div", 0);
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", !ctx.solicitou);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.solicitou);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_4__.NgIf, primeng_button__WEBPACK_IMPORTED_MODULE_5__.Button],
      styles: [".content[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 43.5rem;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n}\n\n.content[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%] {\n  margin-top: 3rem;\n  width: 60.8rem;\n}\n\n.section[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  text-align: center;\n  font-size: 2.4rem;\n  font-weight: 700;\n  line-height: 150%;\n  color: #36434D;\n}\n\nspan[_ngcontent-%COMP%] {\n  text-align: center;\n  font-size: 1.6rem;\n  font-weight: 400;\n  line-height: 24px;\n  color: #36434D;\n  margin-top: 2rem;\n}\n\n.content-welcome[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 63.5rem;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n}\n\n.content-welcome[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%] {\n  margin-top: 3rem;\n  width: 28rem;\n}\n\n.content-welcome[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%] {\n  margin: 1rem;\n  width: 45rem;\n}\n\n.next[_ngcontent-%COMP%] {\n  width: 60.8rem;\n  margin: 3rem 0rem;\n  padding-top: 3rem;\n  border-top: 1px solid #C5D3DE;\n}\n.next.center[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  justify-content: center;\n}\n.next.end[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  justify-content: flex-end;\n}\n\n  p-button.custom-button .p-button {\n  background: #038E57 !important;\n  width: 18.1rem;\n  height: 4.8rem;\n  border-radius: 0.7rem;\n  padding: 0.8rem;\n  font-weight: 400 !important;\n  font-size: 1.8rem !important;\n  color: #FDFDFD !important;\n  text-align: center !important;\n  line-height: 100% !important;\n}"]
    });
  }
}

/***/ },

/***/ 58028
/*!****************************************************************************************************!*\
  !*** ./src/app/pages/onboarding/components/solicitacao-aprovada/solicitacao-aprovada.component.ts ***!
  \****************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SolicitacaoAprovadaComponent: () => (/* binding */ SolicitacaoAprovadaComponent)
/* harmony export */ });
/* harmony import */ var src_app_modules_core_enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/modules/core/enums/estado-onboarding.enum */ 67840);
/* harmony import */ var src_app_modules_core_guards_solicitacao_perfil_status_guard__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/modules/core/guards/solicitacao-perfil-status.guard */ 75135);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 83087);
/* harmony import */ var src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/modules/core/services/usuario/usuario.service */ 885);
/* harmony import */ var primeng_api__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! primeng/api */ 5779);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! primeng/button */ 81141);







class SolicitacaoAprovadaComponent {
  constructor(router, route, usuarioService, messageService) {
    this.router = router;
    this.route = route;
    this.usuarioService = usuarioService;
    this.messageService = messageService;
    this.navigating = false;
  }
  avancar() {
    if (this.navigating) {
      return;
    }
    this.navigating = true;
    // Reconhece a aprovação permanentemente (localStorage, não some ao
    // fechar o navegador) para não ser barrado de novo pelo
    // SolicitacaoPerfilStatusGuard em nenhum login futuro. Amarrado ao
    // id da solicitação — não a uma chave fixa (ver comentário no guard).
    const id = this.route.snapshot.queryParamMap.get('id');
    if (id) {
      localStorage.setItem(src_app_modules_core_guards_solicitacao_perfil_status_guard__WEBPACK_IMPORTED_MODULE_1__.CHAVE_ACK_APROVADA_PREFIXO + id, 'true');
    }
    // Fecha a máquina de estados real do onboarding (EstadoOnboarding) —
    // quem passa por esta tela nunca vê /onboarding/parabens, então é
    // aqui que o estado precisa ser avançado até o fim, senão o usuário
    // volta a cair no assistente de onboarding numa próxima navegação
    // para "/" (estadoOnboarding continuaria em CATALOGO_SELECIONADOS).
    const request = {
      estadoOnboarding: src_app_modules_core_enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_0__.EstadoOnboarding[src_app_modules_core_enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_0__.EstadoOnboarding.PARABENS_ACEITO]
    };
    this.usuarioService.cambiarEstado(request).subscribe({
      next: () => {
        this.router.navigate(['/portal']).catch(error => console.error('Erro na navegação:', error)).finally(() => {
          this.navigating = false;
        });
      },
      error: error => {
        this.navigating = false;
        console.error('Erro ao cambiarEstado', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Erro',
          detail: 'Não foi possível concluir seu acesso agora. Tente novamente.'
        });
      }
    });
  }
  static {
    this.ɵfac = function SolicitacaoAprovadaComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || SolicitacaoAprovadaComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_3__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_3__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_4__.UsuarioService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](primeng_api__WEBPACK_IMPORTED_MODULE_5__.MessageService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
      type: SolicitacaoAprovadaComponent,
      selectors: [["app-solicitacao-aprovada"]],
      standalone: false,
      decls: 9,
      vars: 1,
      consts: [[1, "content-welcome"], [1, "section"], [1, "title"], [1, "message"], [1, "next", "center"], ["label", "Avan\u00E7ar", 1, "custom-button", 3, "onClick", "loading"]],
      template: function SolicitacaoAprovadaComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, " Parab\u00E9ns, agora voc\u00EA poder\u00E1 acessar o Portal de Dados do Estado de Goi\u00E1s. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "div", 3)(5, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](6, " Sua solicita\u00E7\u00E3o de altera\u00E7\u00E3o de perfil foi aprovada pelo administrador. Acesse dados estrat\u00E9gicos, dashboards interativos e relat\u00F3rios que promovem transpar\u00EAncia e apoiam decis\u00F5es. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](7, "div", 4)(8, "p-button", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("onClick", function SolicitacaoAprovadaComponent_Template_p_button_onClick_8_listener() {
            return ctx.avancar();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("loading", ctx.navigating);
        }
      },
      dependencies: [primeng_button__WEBPACK_IMPORTED_MODULE_6__.Button],
      styles: [".content-welcome[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 635px;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n}\n\n.content-welcome[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%] {\n  margin-top: 3rem;\n  width: 60.8rem;\n}\n\n.section[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  text-align: center;\n  font-size: 2.4rem;\n  font-weight: 700;\n  line-height: 150%;\n  color: #36434d;\n}\n\n.content-welcome[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%] {\n  margin: 1rem;\n  width: 60.8rem;\n  font-size: 1.6rem;\n  color: #36434d;\n  text-align: center;\n}\n\n.next[_ngcontent-%COMP%] {\n  width: 60.8rem;\n  margin: 3rem 0rem;\n  padding-top: 3rem;\n  border-top: 1px solid #c5d3de;\n}\n.next.center[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  justify-content: center;\n}\n\n  p-button.custom-button .p-button {\n  background: #038e57 !important;\n  width: 18.1rem;\n  height: 4.8rem;\n  border-radius: 0.7rem;\n  padding: 0.8rem;\n  font-weight: 400 !important;\n  font-size: 1.8rem !important;\n  color: #fdfdfd !important;\n  text-align: center !important;\n  line-height: 100% !important;\n}\n\n@media (max-width: 767px) {\n  .content-welcome[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%], \n   .content-welcome[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%], \n   .next[_ngcontent-%COMP%] {\n    width: 90%;\n    max-width: 90%;\n  }\n}"]
    });
  }
}

/***/ },

/***/ 29562
/*!**************************************************************************************************!*\
  !*** ./src/app/pages/onboarding/components/solicitacao-enviada/solicitacao-enviada.component.ts ***!
  \**************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SolicitacaoEnviadaComponent: () => (/* binding */ SolicitacaoEnviadaComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 17705);

class SolicitacaoEnviadaComponent {
  static {
    this.ɵfac = function SolicitacaoEnviadaComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || SolicitacaoEnviadaComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: SolicitacaoEnviadaComponent,
      selectors: [["app-solicitacao-enviada"]],
      standalone: false,
      decls: 7,
      vars: 0,
      consts: [[1, "content-welcome"], [1, "section"], [1, "title"], [1, "message"], [1, "paragraph"]],
      template: function SolicitacaoEnviadaComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, " Solicita\u00E7\u00E3o enviada com sucesso ao administrador. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "div", 3)(5, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, " Aguarde o seu acesso ser liberado para poder acessar a plataforma. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
        }
      },
      styles: [".content-welcome[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 635px;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n}\n\n.content-welcome[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%] {\n  margin-top: 3rem;\n  width: 60.8rem;\n}\n\n.section[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  text-align: center;\n  font-size: 2.4rem;\n  font-weight: 700;\n  line-height: 150%;\n  color: #36434d;\n}\n\n.content-welcome[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n  margin: 1rem;\n  width: 60.8rem;\n  color: #36434d;\n}\n\n.message[_ngcontent-%COMP%]   .paragraph[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-top: 1.7rem;\n}\n\n@media (max-width: 767px) {\n  .content-welcome[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%], \n   .content-welcome[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%] {\n    width: 90%;\n    max-width: 90%;\n  }\n}"]
    });
  }
}

/***/ },

/***/ 70526
/*!****************************************************************************************************!*\
  !*** ./src/app/pages/onboarding/components/solicitacao-pendente/solicitacao-pendente.component.ts ***!
  \****************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SolicitacaoPendenteComponent: () => (/* binding */ SolicitacaoPendenteComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 17705);

class SolicitacaoPendenteComponent {
  static {
    this.ɵfac = function SolicitacaoPendenteComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || SolicitacaoPendenteComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: SolicitacaoPendenteComponent,
      selectors: [["app-solicitacao-pendente"]],
      standalone: false,
      decls: 7,
      vars: 0,
      consts: [[1, "content-welcome"], [1, "section"], [1, "title"], [1, "message"], [1, "paragraph"]],
      template: function SolicitacaoPendenteComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, " Solicita\u00E7\u00E3o de altera\u00E7\u00E3o de perfil Pendente. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "div", 3)(5, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, " Sua solicita\u00E7\u00E3o est\u00E1 aguardando an\u00E1lise do administrador. Aguarde a aprova\u00E7\u00E3o ou rejei\u00E7\u00E3o para prosseguir com o acesso ao sistema. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
        }
      },
      styles: [".content-welcome[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 635px;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n}\n\n.content-welcome[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%] {\n  margin-top: 3rem;\n  width: 60.8rem;\n}\n\n.section[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  text-align: center;\n  font-size: 2.4rem;\n  font-weight: 700;\n  line-height: 150%;\n  color: #36434d;\n}\n\n.content-welcome[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n  margin: 1rem;\n  width: 60.8rem;\n  color: #36434d;\n}\n\n.message[_ngcontent-%COMP%]   .paragraph[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-top: 1.7rem;\n}\n\n.next[_ngcontent-%COMP%] {\n  width: 60.8rem;\n  margin: 3rem 0rem;\n  padding-top: 3rem;\n}\n.next.center[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  justify-content: center;\n}\n\n  p-button.custom-button .p-button {\n  background: #038e57 !important;\n  min-width: 18.1rem;\n  height: 4.8rem;\n  border-radius: 0.7rem;\n  padding: 0.8rem 1.6rem;\n  font-weight: 400 !important;\n  font-size: 1.8rem !important;\n  color: #fdfdfd !important;\n  text-align: center !important;\n  line-height: 100% !important;\n}\n\n@media (max-width: 767px) {\n  .content-welcome[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%], \n   .content-welcome[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%], \n   .next[_ngcontent-%COMP%] {\n    width: 90%;\n    max-width: 90%;\n  }\n}"]
    });
  }
}

/***/ },

/***/ 32530
/*!******************************************************************************************************!*\
  !*** ./src/app/pages/onboarding/components/solicitacao-rejeitada/solicitacao-rejeitada.component.ts ***!
  \******************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SolicitacaoRejeitadaComponent: () => (/* binding */ SolicitacaoRejeitadaComponent)
/* harmony export */ });
/* harmony import */ var src_app_modules_core_guards_solicitacao_perfil_status_guard__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/modules/core/guards/solicitacao-perfil-status.guard */ 75135);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 83087);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! primeng/button */ 81141);




class SolicitacaoRejeitadaComponent {
  constructor(router, route) {
    this.router = router;
    this.route = route;
    this.navigating = false;
  }
  avancar() {
    if (this.navigating) {
      return;
    }
    this.navigating = true;
    // Reconhece a rejeição permanentemente (localStorage, não some ao
    // fechar o navegador) para não ser barrado de novo pelo
    // SolicitacaoPerfilStatusGuard em nenhum login futuro. Amarrado ao
    // id da solicitação — não a uma chave fixa (ver comentário no guard).
    const id = this.route.snapshot.queryParamMap.get('id');
    if (id) {
      localStorage.setItem(src_app_modules_core_guards_solicitacao_perfil_status_guard__WEBPACK_IMPORTED_MODULE_0__.CHAVE_ACK_REJEITADA_PREFIXO + id, 'true');
    }
    this.router.navigate(['portal/home']).catch(error => console.error('Erro na navegação:', error)).finally(() => {
      this.navigating = false;
    });
  }
  static {
    this.ɵfac = function SolicitacaoRejeitadaComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || SolicitacaoRejeitadaComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_2__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_2__.ActivatedRoute));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
      type: SolicitacaoRejeitadaComponent,
      selectors: [["app-solicitacao-rejeitada"]],
      standalone: false,
      decls: 12,
      vars: 1,
      consts: [[1, "content-welcome"], [1, "section"], [1, "title"], [1, "message"], [1, "paragraph"], [1, "next", "center"], ["label", "Acessar Sistema", 1, "custom-button", 3, "onClick", "loading"]],
      template: function SolicitacaoRejeitadaComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3, " Solicita\u00E7\u00E3o de altera\u00E7\u00E3o de perfil reprovada. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "div", 3)(5, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](6, " Seu acesso ser\u00E1 realizado com o perfil de ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](7, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](8, "Usu\u00E1rio Comum");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](9, ". Em caso de d\u00FAvidas, entre em contato com o administrador do sistema. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](10, "div", 5)(11, "p-button", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("onClick", function SolicitacaoRejeitadaComponent_Template_p_button_onClick_11_listener() {
            return ctx.avancar();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](11);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("loading", ctx.navigating);
        }
      },
      dependencies: [primeng_button__WEBPACK_IMPORTED_MODULE_3__.Button],
      styles: [".content-welcome[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 635px;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n}\n\n.content-welcome[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%] {\n  margin-top: 3rem;\n  width: 60.8rem;\n}\n\n.section[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  text-align: center;\n  font-size: 2.4rem;\n  font-weight: 700;\n  line-height: 150%;\n  color: #36434d;\n}\n\n.content-welcome[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 400;\n  margin: 1rem;\n  width: 60.8rem;\n  color: #36434d;\n}\n\n.message[_ngcontent-%COMP%]   .paragraph[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-top: 1.7rem;\n}\n\n.next[_ngcontent-%COMP%] {\n  width: 60.8rem;\n  margin: 3rem 0rem;\n  padding-top: 3rem;\n}\n.next.center[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  justify-content: center;\n}\n\n  p-button.custom-button .p-button {\n  background: #038e57 !important;\n  width: 18.1rem;\n  height: 4.8rem;\n  border-radius: 0.7rem;\n  padding: 0.8rem;\n  font-weight: 400 !important;\n  font-size: 1.8rem !important;\n  color: #fdfdfd !important;\n  text-align: center !important;\n  line-height: 100% !important;\n}\n\n@media (max-width: 767px) {\n  .content-welcome[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%], \n   .content-welcome[_ngcontent-%COMP%]   .message[_ngcontent-%COMP%], \n   .next[_ngcontent-%COMP%] {\n    width: 90%;\n    max-width: 90%;\n  }\n}"]
    });
  }
}

/***/ },

/***/ 69122
/*!******************************************************************************************************!*\
  !*** ./src/app/pages/onboarding/components/sugestao-departamento/sugestao-departamento.component.ts ***!
  \******************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SugestaoDepartamentoComponent: () => (/* binding */ SugestaoDepartamentoComponent)
/* harmony export */ });
/* harmony import */ var src_app_modules_core_enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/modules/core/enums/estado-onboarding.enum */ 67840);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 83087);
/* harmony import */ var src_app_modules_core_services_departamento_departamento_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/modules/core/services/departamento/departamento.service */ 9079);
/* harmony import */ var src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/modules/core/services/usuario/usuario.service */ 885);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! primeng/button */ 81141);
/* harmony import */ var _shared_components_card_card_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../shared/components/card/card.component */ 29947);








function SugestaoDepartamentoComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div")(1, "app-card", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("stateChange", function SugestaoDepartamentoComponent_div_7_Template_app_card_stateChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r1.changeState($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("id", item_r3.id)("urlLogo", item_r3.caminhoLogoTipo)("title", item_r3.nome)("description", item_r3.sigla)("like", item_r3.favoritado);
  }
}
const QUANTIDADE_SUGESTOES = 4;
class SugestaoDepartamentoComponent {
  constructor(router, departamentoService, usuarioService) {
    this.router = router;
    this.departamentoService = departamentoService;
    this.usuarioService = usuarioService;
    this.departamentos = [];
    /** IDs dos departamentos sorteados na primeira carga — fixos durante toda a sessão. */
    this.idsSorteados = [];
  }
  ngOnInit() {
    this.fetchDepartamentos();
  }
  fetchDepartamentos() {
    this.departamentoService.listarDepartamento().subscribe(data => {
      if (this.idsSorteados.length === 0) {
        // Primeiro carregamento: sorteia 4 aleatórios e fixa os IDs.
        this.idsSorteados = this.sortearIds(data, QUANTIDADE_SUGESTOES);
      }
      // Filtra apenas os sorteados, preservando a ordem do sorteio
      // e atualizando o estado de favoritado.
      this.departamentos = this.idsSorteados.map(id => data.find(d => d.id === id)).filter(d => d !== undefined);
    }, error => {
      console.error('Error fetching departamentos', error);
    });
  }
  /**
   * Embaralha o array usando Fisher-Yates e retorna os IDs dos
   * primeiros `quantidade` itens. Não modifica o array original.
   */
  sortearIds(lista, quantidade) {
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia.slice(0, quantidade).map(d => d.id);
  }
  changeState(id) {
    const item = this.departamentos.find(it => it.id === id);
    if (!item) {
      return;
    }
    if (item.favoritado) {
      this.departamentoService.excluir(id).subscribe(() => this.fetchDepartamentos(), error => console.error('Error excluir departamento', error));
    } else {
      this.departamentoService.seguir(id).subscribe(() => this.fetchDepartamentos(), error => console.error('Error seguir departamento', error));
    }
  }
  aceitar() {
    const request = {
      estadoOnboarding: src_app_modules_core_enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_0__.EstadoOnboarding[src_app_modules_core_enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_0__.EstadoOnboarding.DEPARTAMENTOS_SELECIONADOS]
    };
    this.usuarioService.cambiarEstado(request).subscribe(() => this.router.navigate(['onboarding/catalogos']), error => console.error('Error cambiarEstado', error));
  }
  static {
    this.ɵfac = function SugestaoDepartamentoComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || SugestaoDepartamentoComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_2__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](src_app_modules_core_services_departamento_departamento_service__WEBPACK_IMPORTED_MODULE_3__.DepartamentoService), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_4__.UsuarioService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
      type: SugestaoDepartamentoComponent,
      selectors: [["app-sugestao-departamento"]],
      standalone: false,
      decls: 10,
      vars: 1,
      consts: [[1, "content"], [1, "section"], [1, "header"], [1, "title"], [4, "ngFor", "ngForOf"], [1, "next", "end"], ["label", "Avan\u00E7ar", 1, "custom-button", 3, "click"], [3, "stateChange", "id", "urlLogo", "title", "description", "like"]],
      template: function SugestaoDepartamentoComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](4, "Sugest\u00F5es para voc\u00EA");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](5, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](6, "Comece seu feed de dados com o trabalho de nossos gestores de dados Recomendados.");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](7, SugestaoDepartamentoComponent_div_7_Template, 2, 5, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](8, "div", 5)(9, "p-button", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function SugestaoDepartamentoComponent_Template_p_button_click_9_listener() {
            return ctx.aceitar();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngForOf", ctx.departamentos);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.NgForOf, primeng_button__WEBPACK_IMPORTED_MODULE_6__.Button, _shared_components_card_card_component__WEBPACK_IMPORTED_MODULE_7__.CardComponent],
      styles: [".content[_ngcontent-%COMP%] {\n  max-width: 100%;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n}\n\n.content[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  margin-top: 3rem;\n}\n\n.header[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  color: #36434d;\n  font-size: 2.4rem;\n  font-weight: 700;\n  line-height: 150%;\n  color: #36434d;\n}\n\n.header[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n  font-weight: 400;\n  line-height: 150%;\n  color: #36434d;\n}\n\n.content[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%] {\n  margin: 10rem;\n  width: 60.8rem;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  gap: 6.4rem;\n}\n\n.next[_ngcontent-%COMP%] {\n  width: 60.8rem;\n  margin: 3rem 0rem;\n  padding-top: 3rem;\n  border-top: 1px solid #c5d3de;\n}\n.next.center[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  justify-content: center;\n}\n.next.end[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  justify-content: flex-end;\n}\n\n  p-button.custom-button .p-button {\n  background: #038e57 !important;\n  width: 18.1rem;\n  height: 4.8rem;\n  border-radius: 0.7rem;\n  padding: 0.8rem;\n  font-weight: 400 !important;\n  font-size: 1.8rem !important;\n  color: #fdfdfd !important;\n  text-align: center !important;\n  line-height: 100% !important;\n}\n\n@media (max-width: 767px) {\n  .content[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%] {\n    max-width: 90%;\n  }\n  .next[_ngcontent-%COMP%] {\n    max-width: 90%;\n  }\n}"]
    });
  }
}

/***/ },

/***/ 93848
/*!********************************************************************************************!*\
  !*** ./src/app/pages/onboarding/components/termos-condicoes/termos-condicoes.component.ts ***!
  \********************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TermosCondicoesComponent: () => (/* binding */ TermosCondicoesComponent)
/* harmony export */ });
/* harmony import */ var src_app_modules_core_enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/modules/core/enums/estado-onboarding.enum */ 67840);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/modules/core/services/usuario/usuario.service */ 885);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 83087);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! primeng/button */ 81141);





class TermosCondicoesComponent {
  constructor(usuarioService, router) {
    this.usuarioService = usuarioService;
    this.router = router;
    this.local = 'Goiânia, Goiás';
    this.emailContato = 'contato@exemplo.invalid';
  }
  ngOnInit() {
    this.dataAtual = this.formatarDataAtual();
  }
  formatarDataAtual() {
    const hoje = new Date();
    const dia = hoje.getDate().toString().padStart(2, '0');
    const mes = (hoje.getMonth() + 1).toString().padStart(2, '0');
    const ano = hoje.getFullYear();
    return `${dia}/${mes}/${ano}`;
  }
  aceitar() {
    const request = {
      estadoOnboarding: src_app_modules_core_enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_0__.EstadoOnboarding[src_app_modules_core_enums_estado_onboarding_enum__WEBPACK_IMPORTED_MODULE_0__.EstadoOnboarding.TERMOS_CONDICOES_ACEITO]
    };
    this.usuarioService.cambiarEstado(request).subscribe(data => {
      this.router.navigate(['onboarding/politicas-privacidade']);
    }, error => {
      console.error('Error fetching posts', error);
    });
  }
  static {
    this.ɵfac = function TermosCondicoesComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || TermosCondicoesComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_2__.UsuarioService), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_3__.Router));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
      type: TermosCondicoesComponent,
      selectors: [["app-termos-condicoes"]],
      standalone: false,
      decls: 124,
      vars: 3,
      consts: [[1, "content"], [1, "header"], [1, "title"], [1, "termos"], [1, "paragraph"], [1, "subtitle"], [1, "next", "end"], ["label", "Aceitar", 1, "custom-button", 3, "click"]],
      template: function TermosCondicoesComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3, "Termos e");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](4, "br");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5, " Condi\u00E7\u00F5es de Uso");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](6, "div", 3)(7, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](8, "Termos e Condi\u00E7\u00F5es de Uso do Portal de Dados Estadual");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](9, "div", 4)(10, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](11, "\u00DAltima atualiza\u00E7\u00E3o: 11/02/2025");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](12, "div", 4)(13, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](14, "Este documento estabelece os Termos e Condi\u00E7\u00F5es de Uso para os usu\u00E1rios do Portal de Dados Estadual. Ao acessar e utilizar os servi\u00E7os oferecidos, voc\u00EA concorda com os termos estabelecidos a seguir. Caso n\u00E3o concorde, voc\u00EA deve interromper imediatamente o uso do portal.");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](15, "div", 4)(16, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](17, "1. Objeto");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](18, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](19, " O Portal de Dados Estadual \u00E9 uma plataforma que centraliza a publica\u00E7\u00E3o, o compartilhamento e o acesso a dados p\u00FAblicos estaduais, disponibilizando ferramentas avan\u00E7adas para an\u00E1lise e visualiza\u00E7\u00E3o de informa\u00E7\u00F5es. Este documento regula o uso do portal por seus usu\u00E1rios e define as responsabilidades e direitos das partes envolvidas. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](20, "div", 4)(21, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](22, "2. Acesso e Cadastro");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](23, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](24, " O acesso ao portal est\u00E1 condicionado \u00E0 cria\u00E7\u00E3o de uma conta e \u00E0 solicita\u00E7\u00E3o de um perfil de usu\u00E1rio. Os perfis dispon\u00EDveis s\u00E3o atribu\u00EDdos conforme o papel e as necessidades do usu\u00E1rio (Usu\u00E1rio Padr\u00E3o, Gestor P\u00FAblico, Gestor de Dados, Gestor de Produto, ou Administrador). Todas as informa\u00E7\u00F5es fornecidas no cadastro devem ser ver\u00EDdicas e atualizadas. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](25, "div", 4)(26, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](27, " A aprova\u00E7\u00E3o do cadastro est\u00E1 sujeita \u00E0 an\u00E1lise do administrador do portal, que poder\u00E1 recusar solicita\u00E7\u00F5es mediante justificativa. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](28, "div", 4)(29, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](30, "3. Uso da Plataforma");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](31, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](32, " Ao utilizar o Portal de Dados Estadual, o usu\u00E1rio concorda em: ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](33, "ul")(34, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](35, " Utilizar os dados e ferramentas dispon\u00EDveis exclusivamente para fins legais e em conformidade com as pol\u00EDticas p\u00FAblicas e legisla\u00E7\u00F5es aplic\u00E1veis. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](36, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](37, " Respeitar os direitos de propriedade intelectual, n\u00E3o reproduzindo ou redistribuindo conte\u00FAdos do portal sem autoriza\u00E7\u00E3o. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](38, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](39, " N\u00E3o comprometer a seguran\u00E7a ou integridade do sistema, incluindo a n\u00E3o tentativa de acesso n\u00E3o autorizado. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](40, "div", 4)(41, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](42, "4. Responsabilidades do Usu\u00E1rio");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](43, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](44, " O usu\u00E1rio se compromete a: ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](45, "ul")(46, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](47, " Manter a confidencialidade das credenciais de acesso (login e senha). ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](48, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](49, " Informar imediatamente ao administrador do portal qualquer uso n\u00E3o autorizado de sua conta. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](50, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](51, " N\u00E3o divulgar informa\u00E7\u00F5es classificadas ou confidenciais obtidas no portal sem a devida autoriza\u00E7\u00E3o. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](52, " O descumprimento dessas responsabilidades pode resultar na suspens\u00E3o ou cancelamento da conta do usu\u00E1rio. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](53, "div", 4)(54, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](55, "5. Propriedade Intelectual");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](56, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](57, " Todo o conte\u00FAdo do portal, incluindo dados, ferramentas, relat\u00F3rios e pain\u00E9is, \u00E9 protegido por direitos autorais e outros direitos de propriedade intelectual. O uso \u00E9 limitado \u00E0s finalidades previstas neste termo, sendo vedada sua explora\u00E7\u00E3o comercial n\u00E3o autorizada. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](58, "div", 4)(59, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](60, "6. Pol\u00EDtica de Privacidade");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](61, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](62, " As informa\u00E7\u00F5es pessoais fornecidas pelos usu\u00E1rios durante o cadastro e o uso do portal ser\u00E3o coletadas, armazenadas e tratadas em conformidade com a Lei Geral de Prote\u00E7\u00E3o de Dados (Lei n\u00BA 13.709/2018). Para mais detalhes, consulte nossa [Pol\u00EDtica de Privacidade]. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](63, "div", 4)(64, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](65, "7. Uso de Dados");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](66, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](67, " Os dados dispon\u00EDveis no portal s\u00E3o classificados em: ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](68, "ul")(69, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](70, " Dados P\u00FAblicos: Acess\u00EDveis a todos os usu\u00E1rios. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](71, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](72, " Dados Restritos: Sujeitos \u00E0 solicita\u00E7\u00E3o de acesso e aprova\u00E7\u00E3o pelo gestor respons\u00E1vel. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](73, " Os usu\u00E1rios s\u00E3o proibidos de usar os dados para fins il\u00EDcitos ou prejudiciais a terceiros. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](74, "div", 4)(75, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](76, "8. Limita\u00E7\u00E3o de Responsabilidade");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](77, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](78, " O Portal de Dados Estadual n\u00E3o se responsabiliza por: ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](79, "ul")(80, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](81, " Erros ou omiss\u00F5es nos dados fornecidos pelos \u00F3rg\u00E3os parceiros. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](82, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](83, " Qualquer dano direto ou indireto causado pelo uso ou incapacidade de uso do portal. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](84, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](85, " Acesso n\u00E3o autorizado decorrente de neglig\u00EAncia do usu\u00E1rio com suas credenciais. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](86, "div", 4)(87, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](88, "9. Suspens\u00E3o e Cancelamento de Acesso");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](89, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](90, " O administrador do portal reserva-se o direito de suspender ou cancelar o acesso do usu\u00E1rio em caso de: ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](91, "ul")(92, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](93, " Uso indevido das ferramentas e dados dispon\u00EDveis. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](94, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](95, " Viola\u00E7\u00E3o dos termos estabelecidos neste documento. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](96, "li");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](97, " Solicita\u00E7\u00E3o do pr\u00F3prio usu\u00E1rio. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](98, "div", 4)(99, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](100, "10. Altera\u00E7\u00F5es nos Termos");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](101, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](102, " Estes Termos e Condi\u00E7\u00F5es de Uso podem ser alterados a qualquer momento, mediante notifica\u00E7\u00E3o no portal. \u00C9 responsabilidade do usu\u00E1rio revisar os termos regularmente para manter-se informado sobre poss\u00EDveis mudan\u00E7as. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](103, "div", 4)(104, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](105, "11. Disposi\u00E7\u00F5es Gerais");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](106, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](107, " Este documento \u00E9 regido pelas leis da Rep\u00FAblica Federativa do Brasil. Quaisquer disputas decorrentes do uso do portal dever\u00E3o ser resolvidas no foro da comarca onde est\u00E1 sediada a administra\u00E7\u00E3o do portal. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](108, "div", 4)(109, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](110, "12. Contato");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](111, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](112);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](113, "div", 4)(114, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](115, " Ao clicar em \"Aceitar\" ou utilizar os servi\u00E7os do Portal de Dados Estadual, voc\u00EA declara que leu, entendeu e concorda com estes Termos e Condi\u00E7\u00F5es de Uso. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](116, "div", 4)(117, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](118);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](119, "br");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](120, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](121, " Administra\u00E7\u00E3o do Portal de Dados Estadual ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](122, "div", 6)(123, "p-button", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function TermosCondicoesComponent_Template_p_button_click_123_listener() {
            return ctx.aceitar();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](112);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" Em caso de d\u00FAvidas, sugest\u00F5es ou reclama\u00E7\u00F5es, o usu\u00E1rio pode entrar em contato com a administra\u00E7\u00E3o do portal atrav\u00E9s do e-mail: ", ctx.emailContato, ". ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate2"](" ", ctx.local, ", ", ctx.dataAtual, " ");
        }
      },
      dependencies: [primeng_button__WEBPACK_IMPORTED_MODULE_4__.Button],
      styles: [".content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  width: 100%;\n  color: #36434d;\n}\n\n.header[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  width: 100%;\n  height: 43.5rem;\n  background: #038e57;\n}\n\n.header[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  color: #fff;\n  font-size: 6.4rem;\n  font-weight: 700;\n  margin: 0 7rem;\n}\n\n.termos[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  margin: 6rem 0rem;\n  gap: 1rem;\n  width: 103.4rem;\n}\n\n.termos[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  font-size: 3.2rem;\n  font-weight: 700;\n  line-height: 150%;\n}\n\n.termos[_ngcontent-%COMP%]   .paragraph[_ngcontent-%COMP%] {\n  text-align: justify;\n  margin-top: 1.5rem;\n}\n\n.paragraph[_ngcontent-%COMP%]   .subtitle[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 700;\n  line-height: 150%;\n}\n\n.paragraph[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  margin-top: 0.5rem;\n  font-size: 1.8rem;\n  font-weight: 400;\n  line-height: 150%;\n}\n\n.next[_ngcontent-%COMP%] {\n  width: 103.4rem;\n  margin: 3rem 0rem;\n  padding-top: 3rem;\n  border-top: 1px solid #c5d3de;\n}\n.next.center[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  justify-content: center;\n}\n.next.end[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  justify-content: flex-end;\n}\n\n  p-button.custom-button .p-button {\n  background: #038e57 !important;\n  width: 18.1rem;\n  height: 4.8rem;\n  border-radius: 0.7rem;\n  padding: 0.8rem;\n  font-weight: 400 !important;\n  font-size: 1.8rem !important;\n  color: #fdfdfd !important;\n  text-align: center !important;\n  line-height: 100% !important;\n}\n\n\n\n@media (max-width: 768px) {\n  .next[_ngcontent-%COMP%] {\n    width: auto;\n  }\n  .termos[_ngcontent-%COMP%] {\n    width: auto;\n  }\n  .termos[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n    font-size: 2.5rem;\n    font-weight: 700;\n    line-height: 150%;\n  }\n  .termos[_ngcontent-%COMP%]   .subtitle[_ngcontent-%COMP%] {\n    font-size: 2rem;\n    font-weight: 700;\n    line-height: 150%;\n  }\n  .termos[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n    font-size: 1.5rem;\n    font-weight: 400;\n    line-height: 150%;\n  }\n}\n\n\n@media (max-width: 1024px) {\n  .next[_ngcontent-%COMP%] {\n    max-width: 90%;\n  }\n  .termos[_ngcontent-%COMP%] {\n    max-width: 90%;\n  }\n  .header[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n    font-size: 5.4rem;\n  }\n}\n\n\n@media (min-width: 1440px) {\n  .next[_ngcontent-%COMP%] {\n    max-width: 103.4rems;\n  }\n  .termos[_ngcontent-%COMP%] {\n    max-width: 103.4rems;\n  }\n}"]
    });
  }
}

/***/ },

/***/ 52367
/*!***************************************************************!*\
  !*** ./src/app/pages/onboarding/onboarding-routing.module.ts ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OnboardingRoutingModule: () => (/* binding */ OnboardingRoutingModule)
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/router */ 49870);
/* harmony import */ var _components_termos_condicoes_termos_condicoes_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./components/termos-condicoes/termos-condicoes.component */ 93848);
/* harmony import */ var _components_politica_privacidade_politica_privacidade_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/politica-privacidade/politica-privacidade.component */ 49720);
/* harmony import */ var _components_solicitacao_accesos_solicitacao_accesos_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./components/solicitacao-accesos/solicitacao-accesos.component */ 23366);
/* harmony import */ var src_app_modules_core_guards_steps_onboarding_guard__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/modules/core/guards/steps-onboarding.guard */ 70157);
/* harmony import */ var _components_boas_vindas_boas_vindas_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./components/boas-vindas/boas-vindas.component */ 15294);
/* harmony import */ var _components_sugestao_departamento_sugestao_departamento_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./components/sugestao-departamento/sugestao-departamento.component */ 69122);
/* harmony import */ var _components_catalogo_catalogo_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./components/catalogo/catalogo.component */ 28124);
/* harmony import */ var _components_selecao_perfil_selecao_perfil_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./components/selecao-perfil/selecao-perfil.component */ 76062);
/* harmony import */ var _components_parabens_parabens_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./components/parabens/parabens.component */ 19768);
/* harmony import */ var _components_solicitacao_pendente_solicitacao_pendente_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./components/solicitacao-pendente/solicitacao-pendente.component */ 70526);
/* harmony import */ var _components_solicitacao_enviada_solicitacao_enviada_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./components/solicitacao-enviada/solicitacao-enviada.component */ 29562);
/* harmony import */ var _components_solicitacao_rejeitada_solicitacao_rejeitada_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./components/solicitacao-rejeitada/solicitacao-rejeitada.component */ 32530);
/* harmony import */ var _components_solicitacao_aprovada_solicitacao_aprovada_component__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./components/solicitacao-aprovada/solicitacao-aprovada.component */ 58028);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 17705);
















const routes = [{
  path: 'termos-condicoes',
  component: _components_termos_condicoes_termos_condicoes_component__WEBPACK_IMPORTED_MODULE_1__.TermosCondicoesComponent,
  canActivate: [src_app_modules_core_guards_steps_onboarding_guard__WEBPACK_IMPORTED_MODULE_4__.StepsOnboardingGuard]
}, {
  path: 'politicas-privacidade',
  component: _components_politica_privacidade_politica_privacidade_component__WEBPACK_IMPORTED_MODULE_2__.PoliticaPrivacidadeComponent,
  canActivate: [src_app_modules_core_guards_steps_onboarding_guard__WEBPACK_IMPORTED_MODULE_4__.StepsOnboardingGuard]
}, {
  path: 'solicitacao-accesos',
  component: _components_solicitacao_accesos_solicitacao_accesos_component__WEBPACK_IMPORTED_MODULE_3__.SolicitacaoAccesosComponent,
  canActivate: [src_app_modules_core_guards_steps_onboarding_guard__WEBPACK_IMPORTED_MODULE_4__.StepsOnboardingGuard]
}, {
  path: 'boas-vindas',
  component: _components_boas_vindas_boas_vindas_component__WEBPACK_IMPORTED_MODULE_5__.BoasVindasComponent,
  canActivate: [src_app_modules_core_guards_steps_onboarding_guard__WEBPACK_IMPORTED_MODULE_4__.StepsOnboardingGuard]
}, {
  path: 'sugestao-departamentos',
  component: _components_sugestao_departamento_sugestao_departamento_component__WEBPACK_IMPORTED_MODULE_6__.SugestaoDepartamentoComponent,
  canActivate: [src_app_modules_core_guards_steps_onboarding_guard__WEBPACK_IMPORTED_MODULE_4__.StepsOnboardingGuard]
}, {
  path: 'catalogos',
  component: _components_catalogo_catalogo_component__WEBPACK_IMPORTED_MODULE_7__.CatalogoComponent,
  canActivate: [src_app_modules_core_guards_steps_onboarding_guard__WEBPACK_IMPORTED_MODULE_4__.StepsOnboardingGuard]
}, {
  path: 'selecao-perfil',
  component: _components_selecao_perfil_selecao_perfil_component__WEBPACK_IMPORTED_MODULE_8__.SelecaoPerfilComponent,
  canActivate: [src_app_modules_core_guards_steps_onboarding_guard__WEBPACK_IMPORTED_MODULE_4__.StepsOnboardingGuard]
}, {
  path: 'parabens',
  component: _components_parabens_parabens_component__WEBPACK_IMPORTED_MODULE_9__.ParabensComponent,
  canActivate: [src_app_modules_core_guards_steps_onboarding_guard__WEBPACK_IMPORTED_MODULE_4__.StepsOnboardingGuard]
}, {
  path: 'solicitacao-pendente',
  component: _components_solicitacao_pendente_solicitacao_pendente_component__WEBPACK_IMPORTED_MODULE_10__.SolicitacaoPendenteComponent
}, {
  path: 'solicitacao-enviada',
  component: _components_solicitacao_enviada_solicitacao_enviada_component__WEBPACK_IMPORTED_MODULE_11__.SolicitacaoEnviadaComponent
}, {
  path: 'solicitacao-rejeitada',
  component: _components_solicitacao_rejeitada_solicitacao_rejeitada_component__WEBPACK_IMPORTED_MODULE_12__.SolicitacaoRejeitadaComponent
}, {
  path: 'solicitacao-aprovada',
  component: _components_solicitacao_aprovada_solicitacao_aprovada_component__WEBPACK_IMPORTED_MODULE_13__.SolicitacaoAprovadaComponent
}, {
  path: '',
  redirectTo: 'termos-condicoes',
  pathMatch: 'full'
}];
class OnboardingRoutingModule {
  static {
    this.ɵfac = function OnboardingRoutingModule_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || OnboardingRoutingModule)();
    };
  }
  static {
    this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineNgModule"]({
      type: OnboardingRoutingModule
    });
  }
  static {
    this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineInjector"]({
      imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule.forChild(routes), _angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
    });
  }
}
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵsetNgModuleScope"](OnboardingRoutingModule, {
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule],
    exports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__.RouterModule]
  });
})();

/***/ },

/***/ 10942
/*!*******************************************************!*\
  !*** ./src/app/pages/onboarding/onboarding.module.ts ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OnboardingModule: () => (/* binding */ OnboardingModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var _onboarding_routing_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./onboarding-routing.module */ 52367);
/* harmony import */ var _components_solicitacao_accesos_solicitacao_accesos_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/solicitacao-accesos/solicitacao-accesos.component */ 23366);
/* harmony import */ var _components_boas_vindas_boas_vindas_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./components/boas-vindas/boas-vindas.component */ 15294);
/* harmony import */ var _components_termos_condicoes_termos_condicoes_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./components/termos-condicoes/termos-condicoes.component */ 93848);
/* harmony import */ var _components_politica_privacidade_politica_privacidade_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./components/politica-privacidade/politica-privacidade.component */ 49720);
/* harmony import */ var src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/shared/shared.module */ 93887);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! primeng/button */ 81141);
/* harmony import */ var primeng_dialog__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! primeng/dialog */ 86781);
/* harmony import */ var _components_sugestao_departamento_sugestao_departamento_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./components/sugestao-departamento/sugestao-departamento.component */ 69122);
/* harmony import */ var _components_catalogo_catalogo_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./components/catalogo/catalogo.component */ 28124);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ngx-translate/core */ 68018);
/* harmony import */ var _components_selecao_perfil_selecao_perfil_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./components/selecao-perfil/selecao-perfil.component */ 76062);
/* harmony import */ var _components_parabens_parabens_component__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./components/parabens/parabens.component */ 19768);
/* harmony import */ var _components_solicitacao_pendente_solicitacao_pendente_component__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./components/solicitacao-pendente/solicitacao-pendente.component */ 70526);
/* harmony import */ var _components_solicitacao_enviada_solicitacao_enviada_component__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./components/solicitacao-enviada/solicitacao-enviada.component */ 29562);
/* harmony import */ var _components_solicitacao_rejeitada_solicitacao_rejeitada_component__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./components/solicitacao-rejeitada/solicitacao-rejeitada.component */ 32530);
/* harmony import */ var _components_solicitacao_aprovada_solicitacao_aprovada_component__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./components/solicitacao-aprovada/solicitacao-aprovada.component */ 58028);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/core */ 17705);




















class OnboardingModule {
  static {
    this.ɵfac = function OnboardingModule_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || OnboardingModule)();
    };
  }
  static {
    this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵdefineNgModule"]({
      type: OnboardingModule
    });
  }
  static {
    this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵdefineInjector"]({
      imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _onboarding_routing_module__WEBPACK_IMPORTED_MODULE_1__.OnboardingRoutingModule, primeng_button__WEBPACK_IMPORTED_MODULE_7__.ButtonModule, primeng_dialog__WEBPACK_IMPORTED_MODULE_8__.DialogModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_11__.TranslateModule, src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_6__.SharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_18__.ReactiveFormsModule]
    });
  }
}
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵsetNgModuleScope"](OnboardingModule, {
    declarations: [_components_termos_condicoes_termos_condicoes_component__WEBPACK_IMPORTED_MODULE_4__.TermosCondicoesComponent, _components_politica_privacidade_politica_privacidade_component__WEBPACK_IMPORTED_MODULE_5__.PoliticaPrivacidadeComponent, _components_solicitacao_accesos_solicitacao_accesos_component__WEBPACK_IMPORTED_MODULE_2__.SolicitacaoAccesosComponent, _components_boas_vindas_boas_vindas_component__WEBPACK_IMPORTED_MODULE_3__.BoasVindasComponent, _components_sugestao_departamento_sugestao_departamento_component__WEBPACK_IMPORTED_MODULE_9__.SugestaoDepartamentoComponent, _components_catalogo_catalogo_component__WEBPACK_IMPORTED_MODULE_10__.CatalogoComponent, _components_selecao_perfil_selecao_perfil_component__WEBPACK_IMPORTED_MODULE_12__.SelecaoPerfilComponent, _components_parabens_parabens_component__WEBPACK_IMPORTED_MODULE_13__.ParabensComponent, _components_solicitacao_pendente_solicitacao_pendente_component__WEBPACK_IMPORTED_MODULE_14__.SolicitacaoPendenteComponent, _components_solicitacao_enviada_solicitacao_enviada_component__WEBPACK_IMPORTED_MODULE_15__.SolicitacaoEnviadaComponent, _components_solicitacao_rejeitada_solicitacao_rejeitada_component__WEBPACK_IMPORTED_MODULE_16__.SolicitacaoRejeitadaComponent, _components_solicitacao_aprovada_solicitacao_aprovada_component__WEBPACK_IMPORTED_MODULE_17__.SolicitacaoAprovadaComponent],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _onboarding_routing_module__WEBPACK_IMPORTED_MODULE_1__.OnboardingRoutingModule, primeng_button__WEBPACK_IMPORTED_MODULE_7__.ButtonModule, primeng_dialog__WEBPACK_IMPORTED_MODULE_8__.DialogModule, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_11__.TranslateModule, src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_6__.SharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_18__.ReactiveFormsModule]
  });
})();

/***/ }

}]);