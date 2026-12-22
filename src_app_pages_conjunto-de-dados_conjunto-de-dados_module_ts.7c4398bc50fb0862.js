"use strict";
(self["webpackChunkultima_cli"] = self["webpackChunkultima_cli"] || []).push([["src_app_pages_conjunto-de-dados_conjunto-de-dados_module_ts"],{

/***/ 43250
/*!******************************************************!*\
  !*** ./src/app/local/ds/ds-componentes.component.ts ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DsComponentesComponent: () => (/* binding */ DsComponentesComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var primeng_api__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! primeng/api */ 5779);
/* harmony import */ var primeng_accordion__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! primeng/accordion */ 92637);
/* harmony import */ var primeng_autocomplete__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! primeng/autocomplete */ 8537);
/* harmony import */ var primeng_avatar__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! primeng/avatar */ 9114);
/* harmony import */ var primeng_breadcrumb__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! primeng/breadcrumb */ 7362);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! primeng/button */ 81141);
/* harmony import */ var primeng_calendar__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! primeng/calendar */ 61003);
/* harmony import */ var primeng_carousel__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! primeng/carousel */ 16743);
/* harmony import */ var primeng_checkbox__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! primeng/checkbox */ 65430);
/* harmony import */ var primeng_chips__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! primeng/chips */ 29322);
/* harmony import */ var primeng_dialog__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! primeng/dialog */ 86781);
/* harmony import */ var primeng_dropdown__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! primeng/dropdown */ 88150);
/* harmony import */ var primeng_editor__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! primeng/editor */ 21142);
/* harmony import */ var primeng_inputmask__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! primeng/inputmask */ 84635);
/* harmony import */ var primeng_inputswitch__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! primeng/inputswitch */ 41631);
/* harmony import */ var primeng_inputtext__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! primeng/inputtext */ 22242);
/* harmony import */ var primeng_messages__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! primeng/messages */ 52609);
/* harmony import */ var primeng_multiselect__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! primeng/multiselect */ 56296);
/* harmony import */ var primeng_panelmenu__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! primeng/panelmenu */ 65336);
/* harmony import */ var primeng_password__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! primeng/password */ 84502);
/* harmony import */ var primeng_progressspinner__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! primeng/progressspinner */ 7515);
/* harmony import */ var primeng_radiobutton__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! primeng/radiobutton */ 494);
/* harmony import */ var primeng_ripple__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! primeng/ripple */ 10563);
/* harmony import */ var primeng_sidebar__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! primeng/sidebar */ 85875);
/* harmony import */ var primeng_skeleton__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! primeng/skeleton */ 65716);
/* harmony import */ var primeng_table__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! primeng/table */ 50091);
/* harmony import */ var primeng_tabview__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! primeng/tabview */ 74945);
/* harmony import */ var primeng_tag__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! primeng/tag */ 20935);
/* harmony import */ var primeng_textarea__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! primeng/textarea */ 70063);
/* harmony import */ var primeng_toast__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! primeng/toast */ 69998);
/* harmony import */ var primeng_tooltip__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! primeng/tooltip */ 38542);
/* harmony import */ var src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! src/app/shared/shared.module */ 93887);
/* harmony import */ var _mock_data__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ../mock-data */ 42491);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _shared_components_estado_lista_estado_lista_component__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ../../shared/components/estado-lista/estado-lista.component */ 44523);
/* harmony import */ var _shared_components_card_card_component__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! ../../shared/components/card/card.component */ 29947);
/* harmony import */ var _shared_components_card_perfil_card_perfil_component__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! ../../shared/components/card-perfil/card-perfil.component */ 38861);
/* harmony import */ var _shared_components_input_textarea_input_textarea_component__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! ../../shared/components/input-textarea/input-textarea.component */ 55265);
/* harmony import */ var _shared_components_card_departamento_card_departamento_component__WEBPACK_IMPORTED_MODULE_40__ = __webpack_require__(/*! ../../shared/components/card-departamento/card-departamento.component */ 4437);
/* harmony import */ var _shared_components_card_produto_card_produto_component__WEBPACK_IMPORTED_MODULE_41__ = __webpack_require__(/*! ../../shared/components/card-produto/card-produto.component */ 395);
/* harmony import */ var _shared_components_card_orgao_card_orgao_component__WEBPACK_IMPORTED_MODULE_42__ = __webpack_require__(/*! ../../shared/components/card-orgao/card-orgao.component */ 34361);
/* harmony import */ var _shared_components_options_button_options_button_component__WEBPACK_IMPORTED_MODULE_43__ = __webpack_require__(/*! ../../shared/components/options-button/options-button.component */ 30629);
/* harmony import */ var _shared_components_input_text_input_text_component__WEBPACK_IMPORTED_MODULE_44__ = __webpack_require__(/*! ../../shared/components/input-text/input-text.component */ 17595);
/* harmony import */ var _shared_components_card_noticia_card_noticia_component__WEBPACK_IMPORTED_MODULE_45__ = __webpack_require__(/*! ../../shared/components/card-noticia/card-noticia.component */ 17735);
/* harmony import */ var _shared_components_selected_tags_selected_tags_component__WEBPACK_IMPORTED_MODULE_46__ = __webpack_require__(/*! ../../shared/components/selected-tags/selected-tags.component */ 7597);
/* harmony import */ var _shared_components_search_select_search_select_component__WEBPACK_IMPORTED_MODULE_47__ = __webpack_require__(/*! ../../shared/components/search-select/search-select.component */ 8613);
/* harmony import */ var _shared_components_card_detalhe_usuario_card_detalhe_usuario_component__WEBPACK_IMPORTED_MODULE_48__ = __webpack_require__(/*! ../../shared/components/card-detalhe-usuario/card-detalhe-usuario.component */ 64045);
/* harmony import */ var _shared_components_card_recurso_card_recurso_component__WEBPACK_IMPORTED_MODULE_49__ = __webpack_require__(/*! ../../shared/components/card-recurso/card-recurso.component */ 35095);
/* harmony import */ var _shared_components_breadcrumbs_breadcrumbs_component__WEBPACK_IMPORTED_MODULE_50__ = __webpack_require__(/*! ../../shared/components/breadcrumbs/breadcrumbs.component */ 14125);
/* harmony import */ var _shared_components_accordion_accordion_component__WEBPACK_IMPORTED_MODULE_51__ = __webpack_require__(/*! ../../shared/components/accordion/accordion.component */ 12957);
/* harmony import */ var _shared_components_badges_badges_component__WEBPACK_IMPORTED_MODULE_52__ = __webpack_require__(/*! ../../shared/components/badges/badges.component */ 12607);
/* harmony import */ var _shared_components_recurso_meta_recurso_meta_component__WEBPACK_IMPORTED_MODULE_53__ = __webpack_require__(/*! ../../shared/components/recurso-meta/recurso-meta.component */ 62789);
/* harmony import */ var _shared_components_card_usuario_card_usuario_component__WEBPACK_IMPORTED_MODULE_54__ = __webpack_require__(/*! ../../shared/components/card-usuario/card-usuario.component */ 59125);
/* harmony import */ var _shared_components_card_solicitacao_card_solicitacao_component__WEBPACK_IMPORTED_MODULE_55__ = __webpack_require__(/*! ../../shared/components/card-solicitacao/card-solicitacao.component */ 54263);
/* harmony import */ var _shared_components_indicators_indicators_component__WEBPACK_IMPORTED_MODULE_56__ = __webpack_require__(/*! ../../shared/components/indicators/indicators.component */ 9719);
/* harmony import */ var _shared_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_57__ = __webpack_require__(/*! ../../shared/components/pagination/pagination.component */ 94815);
/* harmony import */ var _shared_components_card_favoritos_card_favoritos_component__WEBPACK_IMPORTED_MODULE_58__ = __webpack_require__(/*! ../../shared/components/card-favoritos/card-favoritos.component */ 10915);
// Catálogo dos componentes usados no portal. Fora do menu: só se chega pelo endereço /conjuntodedados/ds.




























































































const _c0 = () => ({
  height: "160px"
});
const _c1 = () => ({
  width: "480px"
});
const _c2 = () => ({
  width: "48px",
  height: "48px"
});
const _c3 = () => ["CSV", "API", "Painel"];
const _c4 = () => ["CSV"];
const _c5 = () => ["Primeiro item"];
function DsComponentesComponent_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](0, "button", 131);
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵlistener"]("click", function DsComponentesComponent_button_4_Template_button_click_0_listener() {
      const n_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵresetView"](ctx_r2.ir(n_r2.id));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const n_r2 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵclassProp"]("ativo", ctx_r2.ativo === n_r2.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtextInterpolate"](n_r2.titulo);
  }
}
function DsComponentesComponent_button_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](0, "button", 131);
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵlistener"]("click", function DsComponentesComponent_button_7_Template_button_click_0_listener() {
      const n_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵrestoreView"](_r4).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵresetView"](ctx_r2.ir(n_r5.id));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const n_r5 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵclassProp"]("ativo", ctx_r2.ativo === n_r5.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtextInterpolate"](n_r5.titulo);
  }
}
function DsComponentesComponent_ng_template_99_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](0, "tr")(1, "th", 132);
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](2, "Conjunto ");
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](3, "p-sortIcon", 133);
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](4, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](5, "\u00D3rg\u00E3o");
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](6, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](7, "Classifica\u00E7\u00E3o");
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
  }
}
function DsComponentesComponent_ng_template_100_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](0, "tr")(1, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](3, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](5, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](6, "p-tag", 134);
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const l_r6 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtextInterpolate"](l_r6.titulo);
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtextInterpolate"](l_r6.siglaOrganizacao);
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("value", l_r6.classificacaoDescricao);
  }
}
function DsComponentesComponent_ng_template_129_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](0, "div", 135);
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const l_r7 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtextInterpolate"](l_r7.titulo);
  }
}
function DsComponentesComponent_ng_template_306_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](0, "Conte\u00FAdo do item.");
  }
}
class DsComponentesComponent {
  constructor(mensagem) {
    this.mensagem = mensagem;
    this.menuPrimeng = [{
      'id': 'botao',
      'titulo': 'Botão'
    }, {
      'id': 'texto',
      'titulo': 'Campo de texto'
    }, {
      'id': 'area',
      'titulo': 'Área de texto'
    }, {
      'id': 'mascara',
      'titulo': 'Campo com máscara'
    }, {
      'id': 'senha',
      'titulo': 'Senha'
    }, {
      'id': 'autocomplete',
      'titulo': 'Autocompletar'
    }, {
      'id': 'chips',
      'titulo': 'Tags digitadas'
    }, {
      'id': 'data',
      'titulo': 'Data'
    }, {
      'id': 'lista',
      'titulo': 'Lista suspensa'
    }, {
      'id': 'multi',
      'titulo': 'Seleção múltipla'
    }, {
      'id': 'marcacao',
      'titulo': 'Caixa de marcação'
    }, {
      'id': 'radio',
      'titulo': 'Escolha única'
    }, {
      'id': 'chave',
      'titulo': 'Chave liga/desliga'
    }, {
      'id': 'editor',
      'titulo': 'Editor de texto'
    }, {
      'id': 'tabela',
      'titulo': 'Tabela'
    }, {
      'id': 'etiqueta',
      'titulo': 'Etiqueta'
    }, {
      'id': 'avatar',
      'titulo': 'Avatar'
    }, {
      'id': 'caminho',
      'titulo': 'Trilha (PrimeNG)'
    }, {
      'id': 'menu',
      'titulo': 'Menu em painéis'
    }, {
      'id': 'carrossel',
      'titulo': 'Carrossel'
    }, {
      'id': 'abas',
      'titulo': 'Abas'
    }, {
      'id': 'sanfona',
      'titulo': 'Painel recolhível'
    }, {
      'id': 'janela',
      'titulo': 'Janela'
    }, {
      'id': 'lateral',
      'titulo': 'Painel lateral'
    }, {
      'id': 'toast',
      'titulo': 'Toast'
    }, {
      'id': 'mensagem',
      'titulo': 'Mensagem na página'
    }, {
      'id': 'carregando',
      'titulo': 'Carregamento'
    }, {
      'id': 'dica',
      'titulo': 'Dica (tooltip)'
    }];
    this.menuPortal = [{
      'id': 'p-trilha',
      'titulo': 'Trilha do portal'
    }, {
      'id': 'p-badges',
      'titulo': 'Selos'
    }, {
      'id': 'p-tags',
      'titulo': 'Tags selecionadas'
    }, {
      'id': 'p-busca',
      'titulo': 'Lista com busca'
    }, {
      'id': 'p-botoes',
      'titulo': 'Botão de opções'
    }, {
      'id': 'p-input',
      'titulo': 'Campo do portal'
    }, {
      'id': 'p-textarea',
      'titulo': 'Área de texto do portal'
    }, {
      'id': 'p-paginacao',
      'titulo': 'Paginação'
    }, {
      'id': 'p-estados',
      'titulo': 'Estados de lista'
    }, {
      'id': 'p-meta',
      'titulo': 'Dados do recurso'
    }, {
      'id': 'p-indicador',
      'titulo': 'Indicador'
    }, {
      'id': 'p-card',
      'titulo': 'Card'
    }, {
      'id': 'p-card-dep',
      'titulo': 'Card de conjunto'
    }, {
      'id': 'p-card-fav',
      'titulo': 'Card de favorito'
    }, {
      'id': 'p-card-prod',
      'titulo': 'Card de produto'
    }, {
      'id': 'p-card-orgao',
      'titulo': 'Card de órgão'
    }, {
      'id': 'p-card-perfil',
      'titulo': 'Card de perfil'
    }, {
      'id': 'p-card-noticia',
      'titulo': 'Card de notícia'
    }, {
      'id': 'p-card-recurso',
      'titulo': 'Card de recurso'
    }, {
      'id': 'p-card-solic',
      'titulo': 'Card de solicitação'
    }, {
      'id': 'p-card-usuario',
      'titulo': 'Card de usuário'
    }, {
      'id': 'p-card-det',
      'titulo': 'Card de detalhe do usuário'
    }, {
      'id': 'p-sanfona',
      'titulo': 'Painel recolhível do portal'
    }];
    this.ativo = '';
    this.item = _mock_data__WEBPACK_IMPORTED_MODULE_34__.CONJUNTOS[0];
    this.produto = _mock_data__WEBPACK_IMPORTED_MODULE_34__.PRODUTOS[0];
    this.solicitacao = _mock_data__WEBPACK_IMPORTED_MODULE_34__.SOLICITACOES[0];
    this.linhas = _mock_data__WEBPACK_IMPORTED_MODULE_34__.CONJUNTOS.slice(0, 12);
    this.usuario = (0,_mock_data__WEBPACK_IMPORTED_MODULE_34__.usuarioLocal)();
    this.opcoes = [{
      nome: 'Saúde'
    }, {
      nome: 'Educação'
    }, {
      nome: 'Mobilidade'
    }];
    this.opcoesBusca = [{
      code: 1,
      name: 'Saúde'
    }, {
      code: 2,
      name: 'Educação'
    }, {
      code: 3,
      name: 'Mobilidade'
    }];
    this.selecionadas = [{
      id: 1,
      label: 'Saúde'
    }, {
      id: 2,
      label: 'CSV'
    }];
    this.migalhas = [{
      label: 'Conjuntos de dados'
    }, {
      label: 'Componentes'
    }];
    this.trilha = [{
      label: 'Conjuntos de dados'
    }, {
      label: 'Componentes'
    }];
    this.inicio = {
      icon: 'pi pi-home'
    };
    this.menu = [{
      label: 'Conjuntos de dados',
      icon: 'pi pi-database',
      items: [{
        label: 'Publicados'
      }, {
        label: 'Rascunhos'
      }]
    }, {
      label: 'Produtos',
      icon: 'pi pi-box',
      items: [{
        label: 'Todos'
      }]
    }];
    this.mensagens = [{
      severity: 'info',
      summary: 'Informação',
      detail: 'Mensagem exibida dentro da página.'
    }];
    this.campo = new _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormControl('');
    this.busca = '';
    this.sugestoes = [];
    this.tags = ['dados', 'saúde'];
    this.data = new Date(2026, 11, 22);
    this.escolha = null;
    this.escolhas = [];
    this.marcado = true;
    this.radio = 'a';
    this.ligado = true;
    this.conteudo = '<p>Texto com <strong>formatação</strong>.</p>';
    this.janela = false;
    this.lateral = false;
    this.pagina = 1;
  }
  removerTag(tag) {
    this.selecionadas = this.selecionadas.filter(t => t.id !== tag.id);
  }
  ir(id) {
    this.ativo = id;
    document.getElementById('ds-' + id)?.scrollIntoView({
      behavior: 'smooth'
    });
  }
  sugerir(evento) {
    const termo = evento.query.toLowerCase();
    this.sugestoes = _mock_data__WEBPACK_IMPORTED_MODULE_34__.CONJUNTOS.map(c => c.titulo).filter(t => t.toLowerCase().includes(termo));
  }
  avisar(severity, summary) {
    this.mensagem.add({
      key: 'ds',
      severity,
      summary,
      detail: 'Exemplo de aviso do portal.',
      life: 3000
    });
  }
  static {
    this.ɵfac = function DsComponentesComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || DsComponentesComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵdirectiveInject"](primeng_api__WEBPACK_IMPORTED_MODULE_2__.MessageService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵdefineComponent"]({
      type: DsComponentesComponent,
      selectors: [["app-ds-componentes"]],
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵProvidersFeature"]([primeng_api__WEBPACK_IMPORTED_MODULE_2__.MessageService])],
      decls: 307,
      vars: 112,
      consts: [[1, "ds"], [1, "ds-menu"], ["type", "button", 3, "ativo", "click", 4, "ngFor", "ngForOf"], [1, "ds-conteudo"], ["id", "ds-botao", 1, "ds-item"], [1, "ds-demo"], ["label", "Prim\u00E1rio"], ["label", "Contorno", 3, "outlined"], ["label", "Texto", 3, "text"], ["label", "Com \u00EDcone", "icon", "pi pi-plus"], ["label", "Desabilitado", 3, "disabled"], ["pButton", "", "pRipple", "", "type", "button", "label", "Diretiva pButton"], ["id", "ds-texto", 1, "ds-item"], ["pInputText", "", "placeholder", "Digite"], ["pInputText", "", "placeholder", "Desabilitado", 3, "disabled"], ["id", "ds-area", 1, "ds-item"], ["pTextarea", "", "rows", "4", "cols", "40", "placeholder", "Digite"], ["id", "ds-mascara", 1, "ds-item"], ["mask", "999.999.999-99", "placeholder", "000.000.000-00"], ["id", "ds-senha", 1, "ds-item"], ["placeholder", "Digite", 3, "toggleMask", "feedback"], ["id", "ds-autocomplete", 1, "ds-item"], ["placeholder", "Digite e selecione", 3, "ngModelChange", "completeMethod", "ngModel", "suggestions"], ["id", "ds-chips", 1, "ds-item"], [3, "ngModelChange", "ngModel"], ["id", "ds-data", 1, "ds-item"], ["dateFormat", "dd/mm/yy", "placeholder", "DD/MM/AAAA", 3, "ngModelChange", "ngModel", "showIcon"], ["id", "ds-lista", 1, "ds-item"], ["optionLabel", "nome", "placeholder", "Selecione", 3, "ngModelChange", "options", "filter", "showClear", "ngModel"], ["id", "ds-multi", 1, "ds-item"], ["optionLabel", "nome", "placeholder", "Selecione", 3, "ngModelChange", "options", "ngModel"], ["id", "ds-marcacao", 1, "ds-item"], ["inputId", "ds-chk", 3, "ngModelChange", "binary", "ngModel"], ["for", "ds-chk"], ["id", "ds-radio", 1, "ds-item"], ["name", "ds-r", "value", "a", "inputId", "ds-ra", 3, "ngModelChange", "ngModel"], ["for", "ds-ra"], ["name", "ds-r", "value", "b", "inputId", "ds-rb", 3, "ngModelChange", "ngModel"], ["for", "ds-rb"], ["id", "ds-chave", 1, "ds-item"], ["id", "ds-editor", 1, "ds-item"], ["id", "ds-tabela", 1, "ds-item"], [3, "value", "paginator", "rows"], ["pTemplate", "header"], ["pTemplate", "body"], ["id", "ds-etiqueta", 1, "ds-item"], ["value", "Publicado", "severity", "success"], ["value", "Em an\u00E1lise", "severity", "warn"], ["value", "Rejeitado", "severity", "danger"], ["id", "ds-avatar", 1, "ds-item"], ["label", "AR", "shape", "circle", "size", "large"], ["icon", "pi pi-user", "shape", "circle"], ["id", "ds-caminho", 1, "ds-item"], [3, "model", "home"], ["id", "ds-menu", 1, "ds-item"], [3, "model"], ["id", "ds-carrossel", 1, "ds-item"], [3, "value", "numVisible", "numScroll"], ["pTemplate", "item"], ["id", "ds-abas", 1, "ds-item"], ["header", "Dados"], ["header", "Recursos"], ["id", "ds-sanfona", 1, "ds-item"], ["header", "Informa\u00E7\u00F5es gerais"], ["header", "Condi\u00E7\u00F5es de uso"], ["id", "ds-janela", 1, "ds-item"], ["label", "Abrir janela", 3, "onClick"], ["header", "T\u00EDtulo da janela", 3, "visibleChange", "visible", "modal"], ["id", "ds-lateral", 1, "ds-item"], ["label", "Abrir painel", 3, "onClick"], ["position", "right", 3, "visibleChange", "visible"], ["id", "ds-toast", 1, "ds-item"], ["key", "ds", "position", "top-right"], ["label", "Sucesso", 3, "onClick"], ["label", "Informa\u00E7\u00E3o", "severity", "info", 3, "onClick"], ["label", "Aten\u00E7\u00E3o", "severity", "warn", 3, "onClick"], ["label", "Erro", "severity", "danger", 3, "onClick"], ["id", "ds-mensagem", 1, "ds-item"], [3, "value", "closable"], ["id", "ds-carregando", 1, "ds-item"], [1, "ds-esqueleto"], ["height", "1.5rem"], ["width", "70%"], ["id", "ds-dica", 1, "ds-item"], ["label", "Passe o mouse", "pTooltip", "Texto de ajuda", "tooltipPosition", "top", 3, "outlined"], ["id", "ds-p-trilha", 1, "ds-item"], [3, "items"], ["id", "ds-p-badges", 1, "ds-item"], [3, "tags"], ["id", "ds-p-tags", 1, "ds-item"], ["label", "Filtros", 3, "tagRemoved", "selectedTags"], ["id", "ds-p-busca", 1, "ds-item"], [3, "options"], ["id", "ds-p-botoes", 1, "ds-item"], ["id", "ds-p-input", 1, "ds-item"], ["label", "Nome", "placeholder", "Digite", 3, "control"], ["id", "ds-p-textarea", 1, "ds-item"], ["label", "Descri\u00E7\u00E3o", "placeholder", "Digite", 3, "control"], ["id", "ds-p-paginacao", 1, "ds-item"], [3, "pageChange", "length", "page", "pageSize"], ["id", "ds-p-estados", 1, "ds-item"], ["estado", "carregando"], ["estado", "vazio"], ["estado", "erro"], ["id", "ds-p-meta", 1, "ds-item"], ["tag", "CSV", "privacyText", "Amplo", 3, "publishedAt"], ["id", "ds-p-indicador", 1, "ds-item"], ["value", "24", "description", "Conjuntos de dados"], ["id", "ds-p-card", 1, "ds-item"], [3, "id", "title", "description"], ["id", "ds-p-card-dep", 1, "ds-item"], [3, "id", "title", "subtitle", "siglaOrganizacao", "likes", "views", "date", "recursos", "user", "classificacao"], ["id", "ds-p-card-fav", 1, "ds-item"], [3, "id", "title", "subtitle", "siglaOrganizacao", "likes", "views", "date", "recursos", "user", "classificacao", "like"], ["id", "ds-p-card-prod", 1, "ds-item"], [3, "id", "title", "subtitle", "siglaOrganizacao", "date"], ["id", "ds-p-card-orgao", 1, "ds-item"], ["id", "ds-p-card-perfil", 1, "ds-item"], ["title", "Gestor de Dados", "description", "Cuida dos conjuntos do seu \u00F3rg\u00E3o.", 3, "id", "selected"], ["id", "ds-p-card-noticia", 1, "ds-item"], ["title", "Novos conjuntos publicados", "content", "A base de sa\u00FAde foi atualizada.", "date", "18/12/2026", "user", "Mariana Azevedo", "viewed", "120"], ["id", "ds-p-card-recurso", 1, "ds-item"], ["titulo", "frota_2026.csv", "subtitulo", "Dados do exerc\u00EDcio atual.", "infoFormato", "CSV", "tipoTecnologiaNome", "Arquivo", 3, "tags", "classificacaoId", "usuarioTemAcesso"], ["id", "ds-p-card-solic", 1, "ds-item"], ["diasSolicitacao", "1", 3, "orgao", "tituloConjunto", "dataSolicitacao", "nomeGestorDado", "nome", "cargo", "statClassificacao", "idClassificacao", "justificativa", "status"], ["id", "ds-p-card-usuario", 1, "ds-item"], [3, "usuario"], ["id", "ds-p-card-det", 1, "ds-item"], ["titulo", "Gestor do dado", "subtitulo", "Mariana Azevedo", "descricaoCargo", "Analista", "email", "mariana.azevedo@exemplo.invalid"], ["id", "ds-p-sanfona", 1, "ds-item"], [3, "titles"], ["type", "button", 3, "click"], ["pSortableColumn", "titulo"], ["field", "titulo"], [3, "value"], [1, "ds-slide"]],
      template: function DsComponentesComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](0, "div", 0)(1, "nav", 1)(2, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](3, "PrimeNG");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtemplate"](4, DsComponentesComponent_button_4_Template, 2, 3, "button", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](5, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](6, "Do portal");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtemplate"](7, DsComponentesComponent_button_7_Template, 2, 3, "button", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](8, "div", 3)(9, "h1");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](10, "Componentes do portal");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](11, "section", 4)(12, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](13, "Bot\u00E3o");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](14, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](15, "p-button", 6)(16, "p-button", 7)(17, "p-button", 8)(18, "p-button", 9)(19, "p-button", 10)(20, "button", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](21, "section", 12)(22, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](23, "Campo de texto");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](24, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](25, "input", 13)(26, "input", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](27, "section", 15)(28, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](29, "\u00C1rea de texto");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](30, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](31, "textarea", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](32, "section", 17)(33, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](34, "Campo com m\u00E1scara");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](35, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](36, "p-inputMask", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](37, "section", 19)(38, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](39, "Senha");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](40, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](41, "p-password", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](42, "section", 21)(43, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](44, "Autocompletar");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](45, "div", 5)(46, "p-autoComplete", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayListener"]("ngModelChange", function DsComponentesComponent_Template_p_autoComplete_ngModelChange_46_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayBindingSet"](ctx.busca, $event) || (ctx.busca = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵlistener"]("completeMethod", function DsComponentesComponent_Template_p_autoComplete_completeMethod_46_listener($event) {
            return ctx.sugerir($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](47, "section", 23)(48, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](49, "Tags digitadas");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](50, "div", 5)(51, "p-chips", 24);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayListener"]("ngModelChange", function DsComponentesComponent_Template_p_chips_ngModelChange_51_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayBindingSet"](ctx.tags, $event) || (ctx.tags = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](52, "section", 25)(53, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](54, "Data");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](55, "div", 5)(56, "p-calendar", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayListener"]("ngModelChange", function DsComponentesComponent_Template_p_calendar_ngModelChange_56_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayBindingSet"](ctx.data, $event) || (ctx.data = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](57, "section", 27)(58, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](59, "Lista suspensa");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](60, "div", 5)(61, "p-dropdown", 28);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayListener"]("ngModelChange", function DsComponentesComponent_Template_p_dropdown_ngModelChange_61_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayBindingSet"](ctx.escolha, $event) || (ctx.escolha = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](62, "section", 29)(63, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](64, "Sele\u00E7\u00E3o m\u00FAltipla");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](65, "div", 5)(66, "p-multiSelect", 30);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayListener"]("ngModelChange", function DsComponentesComponent_Template_p_multiSelect_ngModelChange_66_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayBindingSet"](ctx.escolhas, $event) || (ctx.escolhas = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](67, "section", 31)(68, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](69, "Caixa de marca\u00E7\u00E3o");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](70, "div", 5)(71, "p-checkbox", 32);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayListener"]("ngModelChange", function DsComponentesComponent_Template_p_checkbox_ngModelChange_71_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayBindingSet"](ctx.marcado, $event) || (ctx.marcado = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](72, "label", 33);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](73, "Aceito os termos");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](74, "section", 34)(75, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](76, "Escolha \u00FAnica");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](77, "div", 5)(78, "p-radioButton", 35);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayListener"]("ngModelChange", function DsComponentesComponent_Template_p_radioButton_ngModelChange_78_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayBindingSet"](ctx.radio, $event) || (ctx.radio = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](79, "label", 36);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](80, "Op\u00E7\u00E3o A");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](81, "p-radioButton", 37);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayListener"]("ngModelChange", function DsComponentesComponent_Template_p_radioButton_ngModelChange_81_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayBindingSet"](ctx.radio, $event) || (ctx.radio = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](82, "label", 38);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](83, "Op\u00E7\u00E3o B");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](84, "section", 39)(85, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](86, "Chave liga/desliga");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](87, "div", 5)(88, "p-inputSwitch", 24);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayListener"]("ngModelChange", function DsComponentesComponent_Template_p_inputSwitch_ngModelChange_88_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayBindingSet"](ctx.ligado, $event) || (ctx.ligado = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](89, "section", 40)(90, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](91, "Editor de texto");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](92, "div", 5)(93, "p-editor", 24);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayListener"]("ngModelChange", function DsComponentesComponent_Template_p_editor_ngModelChange_93_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayBindingSet"](ctx.conteudo, $event) || (ctx.conteudo = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](94, "section", 41)(95, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](96, "Tabela");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](97, "div", 5)(98, "p-table", 42);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtemplate"](99, DsComponentesComponent_ng_template_99_Template, 8, 0, "ng-template", 43)(100, DsComponentesComponent_ng_template_100_Template, 7, 3, "ng-template", 44);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](101, "section", 45)(102, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](103, "Etiqueta");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](104, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](105, "p-tag", 46)(106, "p-tag", 47)(107, "p-tag", 48);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](108, "section", 49)(109, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](110, "Avatar");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](111, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](112, "p-avatar", 50)(113, "p-avatar", 51);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](114, "section", 52)(115, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](116, "Trilha (PrimeNG)");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](117, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](118, "p-breadcrumb", 53);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](119, "section", 54)(120, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](121, "Menu em pain\u00E9is");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](122, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](123, "p-panelMenu", 55);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](124, "section", 56)(125, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](126, "Carrossel");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](127, "div", 5)(128, "p-carousel", 57);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtemplate"](129, DsComponentesComponent_ng_template_129_Template, 2, 1, "ng-template", 58);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](130, "section", 59)(131, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](132, "Abas");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](133, "div", 5)(134, "p-tabView")(135, "p-tabPanel", 60);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](136, "Conte\u00FAdo da primeira aba.");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](137, "p-tabPanel", 61);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](138, "Conte\u00FAdo da segunda aba.");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](139, "section", 62)(140, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](141, "Painel recolh\u00EDvel");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](142, "div", 5)(143, "p-accordion")(144, "p-accordionTab", 63);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](145, "Conte\u00FAdo do primeiro painel.");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](146, "p-accordionTab", 64);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](147, "Conte\u00FAdo do segundo painel.");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](148, "section", 65)(149, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](150, "Janela");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](151, "div", 5)(152, "p-button", 66);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵlistener"]("onClick", function DsComponentesComponent_Template_p_button_onClick_152_listener() {
            return ctx.janela = true;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](153, "p-dialog", 67);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayListener"]("visibleChange", function DsComponentesComponent_Template_p_dialog_visibleChange_153_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayBindingSet"](ctx.janela, $event) || (ctx.janela = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](154, "Conte\u00FAdo da janela.");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](155, "section", 68)(156, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](157, "Painel lateral");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](158, "div", 5)(159, "p-button", 69);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵlistener"]("onClick", function DsComponentesComponent_Template_p_button_onClick_159_listener() {
            return ctx.lateral = true;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](160, "p-sidebar", 70);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayListener"]("visibleChange", function DsComponentesComponent_Template_p_sidebar_visibleChange_160_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayBindingSet"](ctx.lateral, $event) || (ctx.lateral = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](161, "Conte\u00FAdo do painel.");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](162, "section", 71)(163, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](164, "Toast");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](165, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](166, "p-toast", 72);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](167, "p-button", 73);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵlistener"]("onClick", function DsComponentesComponent_Template_p_button_onClick_167_listener() {
            return ctx.avisar("success", "Sucesso");
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](168, "p-button", 74);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵlistener"]("onClick", function DsComponentesComponent_Template_p_button_onClick_168_listener() {
            return ctx.avisar("info", "Informa\u00E7\u00E3o");
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](169, "p-button", 75);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵlistener"]("onClick", function DsComponentesComponent_Template_p_button_onClick_169_listener() {
            return ctx.avisar("warn", "Aten\u00E7\u00E3o");
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](170, "p-button", 76);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵlistener"]("onClick", function DsComponentesComponent_Template_p_button_onClick_170_listener() {
            return ctx.avisar("error", "Erro");
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](171, "section", 77)(172, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](173, "Mensagem na p\u00E1gina");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](174, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](175, "p-messages", 78);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](176, "section", 79)(177, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](178, "Carregamento");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](179, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](180, "p-progressSpinner");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](181, "div", 80);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](182, "p-skeleton", 81)(183, "p-skeleton", 82);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](184, "section", 83)(185, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](186, "Dica (tooltip)");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](187, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](188, "p-button", 84);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](189, "section", 85)(190, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](191, "Trilha do portal");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](192, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](193, "app-breadcrumbs", 86);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](194, "section", 87)(195, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](196, "Selos");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](197, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](198, "app-badges", 88);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](199, "section", 89)(200, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](201, "Tags selecionadas");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](202, "div", 5)(203, "app-selected-tags", 90);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵlistener"]("tagRemoved", function DsComponentesComponent_Template_app_selected_tags_tagRemoved_203_listener($event) {
            return ctx.removerTag($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](204, "section", 91)(205, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](206, "Lista com busca");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](207, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](208, "app-search-select", 92);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](209, "section", 93)(210, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](211, "Bot\u00E3o de op\u00E7\u00F5es");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](212, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](213, "app-options-button", 92);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](214, "section", 94)(215, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](216, "Campo do portal");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](217, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](218, "app-input-text", 95);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](219, "section", 96)(220, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](221, "\u00C1rea de texto do portal");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](222, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](223, "app-input-textarea", 97);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](224, "section", 98)(225, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](226, "Pagina\u00E7\u00E3o");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](227, "div", 5)(228, "app-pagination", 99);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵlistener"]("pageChange", function DsComponentesComponent_Template_app_pagination_pageChange_228_listener($event) {
            return ctx.pagina = $event.page;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](229, "section", 100)(230, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](231, "Estados de lista");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](232, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](233, "app-estado-lista", 101)(234, "app-estado-lista", 102)(235, "app-estado-lista", 103);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](236, "section", 104)(237, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](238, "Dados do recurso");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](239, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](240, "app-recurso-meta", 105);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](241, "section", 106)(242, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](243, "Indicador");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](244, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](245, "app-indicators", 107);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](246, "section", 108)(247, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](248, "Card");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](249, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](250, "app-card", 109);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](251, "section", 110)(252, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](253, "Card de conjunto");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](254, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](255, "app-card-departamento", 111);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](256, "section", 112)(257, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](258, "Card de favorito");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](259, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](260, "app-card-favoritos", 113);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](261, "section", 114)(262, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](263, "Card de produto");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](264, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](265, "app-card-produto", 115);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](266, "section", 116)(267, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](268, "Card de \u00F3rg\u00E3o");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](269, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](270, "app-card-orgao", 109);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](271, "section", 117)(272, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](273, "Card de perfil");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](274, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](275, "app-card-perfil", 118);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](276, "section", 119)(277, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](278, "Card de not\u00EDcia");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](279, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](280, "app-card-noticia", 120);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](281, "section", 121)(282, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](283, "Card de recurso");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](284, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](285, "app-card-recurso", 122);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](286, "section", 123)(287, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](288, "Card de solicita\u00E7\u00E3o");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](289, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](290, "app-card-solicitacao", 124);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](291, "section", 125)(292, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](293, "Card de usu\u00E1rio");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](294, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](295, "app-card-usuario", 126);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](296, "section", 127)(297, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](298, "Card de detalhe do usu\u00E1rio");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](299, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelement"](300, "app-card-detalhe-usuario", 128);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](301, "section", 129)(302, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtext"](303, "Painel recolh\u00EDvel do portal");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementStart"](304, "div", 5)(305, "app-accordion", 130);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtemplate"](306, DsComponentesComponent_ng_template_306_Template, 1, 0, "ng-template");
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵelementEnd"]()()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("ngForOf", ctx.menuPrimeng);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("ngForOf", ctx.menuPortal);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](9);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("outlined", true);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("text", true);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("disabled", true);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("disabled", true);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](15);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("toggleMask", true)("feedback", false);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayProperty"]("ngModel", ctx.busca);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("suggestions", ctx.sugestoes);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayProperty"]("ngModel", ctx.tags);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayProperty"]("ngModel", ctx.data);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("showIcon", true);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("options", ctx.opcoes)("filter", true)("showClear", true);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayProperty"]("ngModel", ctx.escolha);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("options", ctx.opcoes);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayProperty"]("ngModel", ctx.escolhas);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("binary", true);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayProperty"]("ngModel", ctx.marcado);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayProperty"]("ngModel", ctx.radio);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayProperty"]("ngModel", ctx.radio);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayProperty"]("ngModel", ctx.ligado);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵstyleMap"](_angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵpureFunction0"](106, _c0));
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayProperty"]("ngModel", ctx.conteudo);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("value", ctx.linhas)("paginator", true)("rows", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](20);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("model", ctx.trilha)("home", ctx.inicio);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("model", ctx.menu);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("value", ctx.linhas.slice(0, 6))("numVisible", 3)("numScroll", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](25);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵstyleMap"](_angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵpureFunction0"](107, _c1));
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayProperty"]("visible", ctx.janela);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("modal", true);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵtwoWayProperty"]("visible", ctx.lateral);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](15);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("value", ctx.mensagens)("closable", false);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵstyleMap"](_angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵpureFunction0"](108, _c2));
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("outlined", true);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("items", ctx.migalhas);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("tags", _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵpureFunction0"](109, _c3));
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("selectedTags", ctx.selecionadas);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("options", ctx.opcoesBusca);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("options", ctx.opcoesBusca);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("control", ctx.campo);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("control", ctx.campo);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("length", 80)("page", ctx.pagina)("pageSize", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](12);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("publishedAt", ctx.data);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](10);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("id", 1)("title", ctx.item.titulo)("description", ctx.item.infoDescricao);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("id", ctx.item.id)("title", ctx.item.titulo)("subtitle", ctx.item.nomeOrgao)("siglaOrganizacao", ctx.item.siglaOrganizacao)("likes", ctx.item.curtidas)("views", ctx.item.visualizacoes)("date", ctx.item.dataAtualizacao)("recursos", ctx.item.recursos)("user", ctx.item.nomeGestorDado)("classificacao", ctx.item.classificacaoId);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("id", ctx.item.id)("title", ctx.item.titulo)("subtitle", ctx.item.nomeOrgao)("siglaOrganizacao", ctx.item.siglaOrganizacao)("likes", ctx.item.curtidas)("views", ctx.item.visualizacoes)("date", ctx.item.dataAtualizacao)("recursos", ctx.item.recursos)("user", ctx.item.nomeGestorDado)("classificacao", ctx.item.classificacaoId)("like", true);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("id", 1)("title", ctx.produto.nome)("subtitle", ctx.produto.infoDescricao)("siglaOrganizacao", ctx.produto.sigla)("date", ctx.produto.dataAtualizacaoProduto);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("id", 1)("title", ctx.item.siglaOrganizacao)("description", ctx.item.nomeOrgao);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("id", 1)("selected", true);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](10);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("tags", _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵpureFunction0"](110, _c4))("classificacaoId", 1)("usuarioTemAcesso", true);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("orgao", ctx.solicitacao.siglaOrganizacao)("tituloConjunto", ctx.solicitacao.titulo)("dataSolicitacao", ctx.solicitacao.dataSolicitacao)("nomeGestorDado", ctx.solicitacao.nomeGestorDado)("nome", ctx.solicitacao.nomeUsuario)("cargo", ctx.solicitacao.cargoUsuario)("statClassificacao", ctx.solicitacao.statClassificacao)("idClassificacao", 2)("justificativa", ctx.solicitacao.justificativa)("status", ctx.solicitacao.status);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("usuario", ctx.usuario);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵadvance"](10);
          _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵproperty"]("titles", _angular_core__WEBPACK_IMPORTED_MODULE_35__["ɵɵpureFunction0"](111, _c5));
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgForOf, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.ReactiveFormsModule, src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_33__.SharedModule, _shared_components_estado_lista_estado_lista_component__WEBPACK_IMPORTED_MODULE_36__.EstadoListaComponent, _shared_components_card_card_component__WEBPACK_IMPORTED_MODULE_37__.CardComponent, _shared_components_card_perfil_card_perfil_component__WEBPACK_IMPORTED_MODULE_38__.CardPerfilComponent, _shared_components_input_textarea_input_textarea_component__WEBPACK_IMPORTED_MODULE_39__.InputTextareaComponent, _shared_components_card_departamento_card_departamento_component__WEBPACK_IMPORTED_MODULE_40__.CardDepartamentoComponent, _shared_components_card_produto_card_produto_component__WEBPACK_IMPORTED_MODULE_41__.CardProdutoComponent, _shared_components_card_orgao_card_orgao_component__WEBPACK_IMPORTED_MODULE_42__.CardOrgaoComponent, _shared_components_options_button_options_button_component__WEBPACK_IMPORTED_MODULE_43__.OptionsButtonComponent, _shared_components_input_text_input_text_component__WEBPACK_IMPORTED_MODULE_44__.InputTextComponent, _shared_components_card_noticia_card_noticia_component__WEBPACK_IMPORTED_MODULE_45__.CardNoticiaComponent, _shared_components_selected_tags_selected_tags_component__WEBPACK_IMPORTED_MODULE_46__.SelectedTagsComponent, _shared_components_search_select_search_select_component__WEBPACK_IMPORTED_MODULE_47__.SearchSelectComponent, _shared_components_card_detalhe_usuario_card_detalhe_usuario_component__WEBPACK_IMPORTED_MODULE_48__.CardDetalheUsuarioComponent, _shared_components_card_recurso_card_recurso_component__WEBPACK_IMPORTED_MODULE_49__.CardRecursoComponent, _shared_components_breadcrumbs_breadcrumbs_component__WEBPACK_IMPORTED_MODULE_50__.BreadcrumbsComponent, _shared_components_accordion_accordion_component__WEBPACK_IMPORTED_MODULE_51__.AccordionComponent, _shared_components_badges_badges_component__WEBPACK_IMPORTED_MODULE_52__.BadgesComponent, _shared_components_recurso_meta_recurso_meta_component__WEBPACK_IMPORTED_MODULE_53__.RecursoMetaComponent, _shared_components_card_usuario_card_usuario_component__WEBPACK_IMPORTED_MODULE_54__.CardUsuarioComponent, _shared_components_card_solicitacao_card_solicitacao_component__WEBPACK_IMPORTED_MODULE_55__.CardSolicitacaoComponent, _shared_components_indicators_indicators_component__WEBPACK_IMPORTED_MODULE_56__.IndicatorsComponent, _shared_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_57__.PaginationComponent, _shared_components_card_favoritos_card_favoritos_component__WEBPACK_IMPORTED_MODULE_58__.CardFavoritosComponent, primeng_accordion__WEBPACK_IMPORTED_MODULE_3__.AccordionModule, primeng_accordion__WEBPACK_IMPORTED_MODULE_3__.Accordion, primeng_accordion__WEBPACK_IMPORTED_MODULE_3__.AccordionTab, primeng_api__WEBPACK_IMPORTED_MODULE_2__.PrimeTemplate, primeng_autocomplete__WEBPACK_IMPORTED_MODULE_4__.AutoCompleteModule, primeng_autocomplete__WEBPACK_IMPORTED_MODULE_4__.AutoComplete, primeng_avatar__WEBPACK_IMPORTED_MODULE_5__.AvatarModule, primeng_avatar__WEBPACK_IMPORTED_MODULE_5__.Avatar, primeng_breadcrumb__WEBPACK_IMPORTED_MODULE_6__.BreadcrumbModule, primeng_breadcrumb__WEBPACK_IMPORTED_MODULE_6__.Breadcrumb, primeng_button__WEBPACK_IMPORTED_MODULE_7__.ButtonModule, primeng_button__WEBPACK_IMPORTED_MODULE_7__.ButtonDirective, primeng_button__WEBPACK_IMPORTED_MODULE_7__.Button, primeng_calendar__WEBPACK_IMPORTED_MODULE_8__.CalendarModule, primeng_calendar__WEBPACK_IMPORTED_MODULE_8__.Calendar, primeng_carousel__WEBPACK_IMPORTED_MODULE_9__.CarouselModule, primeng_carousel__WEBPACK_IMPORTED_MODULE_9__.Carousel, primeng_checkbox__WEBPACK_IMPORTED_MODULE_10__.CheckboxModule, primeng_checkbox__WEBPACK_IMPORTED_MODULE_10__.Checkbox, primeng_chips__WEBPACK_IMPORTED_MODULE_11__.ChipsModule, primeng_chips__WEBPACK_IMPORTED_MODULE_11__.Chips, primeng_dialog__WEBPACK_IMPORTED_MODULE_12__.DialogModule, primeng_dialog__WEBPACK_IMPORTED_MODULE_12__.Dialog, primeng_dropdown__WEBPACK_IMPORTED_MODULE_13__.DropdownModule, primeng_dropdown__WEBPACK_IMPORTED_MODULE_13__.Dropdown, primeng_editor__WEBPACK_IMPORTED_MODULE_14__.EditorModule, primeng_editor__WEBPACK_IMPORTED_MODULE_14__.Editor, primeng_inputmask__WEBPACK_IMPORTED_MODULE_15__.InputMaskModule, primeng_inputmask__WEBPACK_IMPORTED_MODULE_15__.InputMask, primeng_inputswitch__WEBPACK_IMPORTED_MODULE_16__.InputSwitchModule, primeng_inputswitch__WEBPACK_IMPORTED_MODULE_16__.InputSwitch, primeng_inputtext__WEBPACK_IMPORTED_MODULE_17__.InputTextModule, primeng_inputtext__WEBPACK_IMPORTED_MODULE_17__.InputText, primeng_messages__WEBPACK_IMPORTED_MODULE_18__.MessagesModule, primeng_messages__WEBPACK_IMPORTED_MODULE_18__.Messages, primeng_multiselect__WEBPACK_IMPORTED_MODULE_19__.MultiSelectModule, primeng_multiselect__WEBPACK_IMPORTED_MODULE_19__.MultiSelect, primeng_panelmenu__WEBPACK_IMPORTED_MODULE_20__.PanelMenuModule, primeng_panelmenu__WEBPACK_IMPORTED_MODULE_20__.PanelMenu, primeng_password__WEBPACK_IMPORTED_MODULE_21__.PasswordModule, primeng_password__WEBPACK_IMPORTED_MODULE_21__.Password, primeng_progressspinner__WEBPACK_IMPORTED_MODULE_22__.ProgressSpinnerModule, primeng_progressspinner__WEBPACK_IMPORTED_MODULE_22__.ProgressSpinner, primeng_radiobutton__WEBPACK_IMPORTED_MODULE_23__.RadioButtonModule, primeng_radiobutton__WEBPACK_IMPORTED_MODULE_23__.RadioButton, primeng_ripple__WEBPACK_IMPORTED_MODULE_24__.RippleModule, primeng_ripple__WEBPACK_IMPORTED_MODULE_24__.Ripple, primeng_sidebar__WEBPACK_IMPORTED_MODULE_25__.SidebarModule, primeng_sidebar__WEBPACK_IMPORTED_MODULE_25__.Sidebar, primeng_skeleton__WEBPACK_IMPORTED_MODULE_26__.SkeletonModule, primeng_skeleton__WEBPACK_IMPORTED_MODULE_26__.Skeleton, primeng_table__WEBPACK_IMPORTED_MODULE_27__.TableModule, primeng_table__WEBPACK_IMPORTED_MODULE_27__.Table, primeng_table__WEBPACK_IMPORTED_MODULE_27__.SortableColumn, primeng_table__WEBPACK_IMPORTED_MODULE_27__.SortIcon, primeng_tabview__WEBPACK_IMPORTED_MODULE_28__.TabViewModule, primeng_tabview__WEBPACK_IMPORTED_MODULE_28__.TabView, primeng_tabview__WEBPACK_IMPORTED_MODULE_28__.TabPanel, primeng_tag__WEBPACK_IMPORTED_MODULE_29__.TagModule, primeng_tag__WEBPACK_IMPORTED_MODULE_29__.Tag, primeng_textarea__WEBPACK_IMPORTED_MODULE_30__.TextareaModule, primeng_textarea__WEBPACK_IMPORTED_MODULE_30__.Textarea, primeng_toast__WEBPACK_IMPORTED_MODULE_31__.ToastModule, primeng_toast__WEBPACK_IMPORTED_MODULE_31__.Toast, primeng_tooltip__WEBPACK_IMPORTED_MODULE_32__.TooltipModule, primeng_tooltip__WEBPACK_IMPORTED_MODULE_32__.Tooltip],
      styles: [".ds[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 24px;\n  padding: 24px;\n}\n\n.ds-menu[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 90px;\n  flex: 0 0 230px;\n  max-height: calc(100vh - 110px);\n  overflow-y: auto;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n\n.ds-menu[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  padding: 12px 10px 4px;\n}\n\n.ds-menu[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  border: 0;\n  background: none;\n  text-align: left;\n  padding: 6px 10px;\n  border-radius: 6px;\n  cursor: pointer;\n  font: inherit;\n}\n\n.ds-menu[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover, .ds-menu[_ngcontent-%COMP%]   button.ativo[_ngcontent-%COMP%] {\n  background: #d1fae5;\n}\n\n.ds-conteudo[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n\n.ds-item[_ngcontent-%COMP%] {\n  scroll-margin-top: 90px;\n  background: #fff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 20px;\n}\n\n.ds-item[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 14px;\n  font-size: 16px;\n}\n\n.ds-demo[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 12px;\n}\n\n.ds-demo[_ngcontent-%COMP%]    > p-table[_ngcontent-%COMP%], .ds-demo[_ngcontent-%COMP%]    > p-carousel[_ngcontent-%COMP%], .ds-demo[_ngcontent-%COMP%]    > p-tabView[_ngcontent-%COMP%], .ds-demo[_ngcontent-%COMP%]    > p-accordion[_ngcontent-%COMP%], .ds-demo[_ngcontent-%COMP%]    > p-editor[_ngcontent-%COMP%], .ds-demo[_ngcontent-%COMP%]    > p-messages[_ngcontent-%COMP%], .ds-demo[_ngcontent-%COMP%]    > app-accordion[_ngcontent-%COMP%], .ds-demo[_ngcontent-%COMP%]    > app-estado-lista[_ngcontent-%COMP%] {\n  width: 100%;\n}\n\n.ds-slide[_ngcontent-%COMP%] {\n  margin: 8px;\n  padding: 24px 12px;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  text-align: center;\n}\n\n.ds-esqueleto[_ngcontent-%COMP%] {\n  width: 260px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}"]
    });
  }
}

/***/ },

/***/ 48351
/*!*******************************************************************************************!*\
  !*** ./src/app/modules/core/services/conjunto-dados/conjunto-dados-publicacao.service.ts ***!
  \*******************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ConjuntoDadoPublicacaoService: () => (/* binding */ ConjuntoDadoPublicacaoService)
/* harmony export */ });
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common/http */ 58989);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 18810);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs/operators */ 99437);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../environments/environment */ 45312);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 17705);






class ConjuntoDadoPublicacaoService {
  constructor(http) {
    this.http = http;
    const env = _environments_environment__WEBPACK_IMPORTED_MODULE_3__.environment;
    const raw = env.apiConjuntoDadosPublicacao || env.apiFerramentasTecnologia || '';
    this.apiBase = this.trimSlash(raw);
    this.apiConjuntoDados = this.trimSlash(env.apiConjuntoDados || '');
  }
  listar(params) {
    return this.http.get(this.urlPublicacao(), {
      params: this.toHttpParams(params)
    });
  }
  excluir(id) {
    return this.http.delete(`${this.urlPublicacao()}/excluir/${id}`);
  }
  /**
   * Busca dados completos de um conjunto PUBLICADO para edição.
   * GET /conjunto-dados/buscar-detalhes?conjuntoDadosId={id}
   */
  detalhar(id) {
    return this.http.get(`${this.apiConjuntoDados}/buscar-detalhes`, {
      params: {
        conjuntoDadosId: String(id)
      }
    }).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.catchError)(err => (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.throwError)(() => err)));
  }
  editar(id, payload) {
    const fd = this.buildFormData(payload);
    return this.http.put(`${this.urlPublicacao()}/editar/${id}`, fd).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.catchError)(err => (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.throwError)(() => err)));
  }
  buildFormData(payload) {
    const fd = new FormData();
    const append = (key, value) => {
      if (value === undefined || value === null) {
        return;
      }
      fd.append(key, String(value));
    };
    append('titulo', payload.titulo);
    append('infoNome', payload.infoNome);
    append('descCompletaConjunto', payload.descCompletaConjunto);
    append('condicoesUso', payload.condicoesUso);
    append('tipoAcesso', payload.tipoAcesso);
    append('status', payload.status);
    append('idOrgaoCustodiante', payload.idOrgaoCustodiante);
    append('idOrgaoMantenedor', payload.idOrgaoMantenedor);
    append('idOrgaoUsuario', payload.idOrgaoUsuario);
    append('idUsuarioMantenedor', payload.usuarioMantenedorId);
    fd.append('idMidia', payload.idMidia != null ? String(payload.idMidia) : '');
    fd.append('caminhoImagemCapa', payload.caminhoImagemCapa ?? '');
    fd.append('urlImagem', payload.caminhoImagemCapa ?? '');
    append('idAreaTematica', payload.idAreaTematica);
    append('idProduto', payload.idProduto);
    append('gerarProcessoSei', payload.gerarProcessoSei ? 'true' : 'false');
    append('codigoUnidadeSei', payload.codigoUnidadeSei);
    append('infoPrivado', payload.infoPrivado);
    (payload.tags ?? []).forEach((tag, id) => {
      append(`tags[${id}]`, tag);
    });
    (payload.dadosRecursos ?? []).forEach((recurso, id) => {
      append(`dadosRecursos[${id}].nome`, recurso.nome);
      append(`dadosRecursos[${id}].descricao`, recurso.descricao);
      append(`dadosRecursos[${id}].isDadoPrincipal`, recurso.isDadoPrincipal ? 'true' : 'false');
      append(`dadosRecursos[${id}].idTipoTecnologia`, recurso.idTipoTecnologia);
      append(`dadosRecursos[${id}].idFormatoTecnologia`, recurso.idFormatoTecnologia);
      append(`dadosRecursos[${id}].isBICorporativo`, recurso.isBICorporativo ? 'true' : 'false');
      append(`dadosRecursos[${id}].idUsuarioServico`, recurso.idUsuarioServico);
      append(`dadosRecursos[${id}].idEspacoTrabalho`, recurso.idEspacoTrabalho);
      append(`dadosRecursos[${id}].codigoRelatorio`, recurso.codigoRelatorio);
      append(`dadosRecursos[${id}].codigoExterno`, recurso.codigoExterno);
      const hasFile = recurso.file instanceof File;
      if (!hasFile) {
        append(`dadosRecursos[${id}].urlDocumento`, recurso.urlDocumento);
      }
      append(`dadosRecursos[${id}].tipoUrl`, recurso.tipoUrl);
      if (hasFile) {
        fd.append(`dadosRecursos[${id}].file`, recurso.file, recurso.file.name);
      }
    });
    (payload.camposFormulario ?? []).forEach((campo, id) => {
      append(`camposFormulario[${id}].id`, campo.id);
      append(`camposFormulario[${id}].idCampoFormulario`, campo.idCampoFormulario);
      append(`camposFormulario[${id}].codigo`, campo.codigo);
      append(`camposFormulario[${id}].idCampo`, campo.idCampo);
      append(`camposFormulario[${id}].nome`, campo.nome);
      append(`camposFormulario[${id}].nomeCampo`, campo.nomeCampo);
      append(`camposFormulario[${id}].nomeCampoOriginal`, campo.nomeCampoOriginal);
      append(`camposFormulario[${id}].descricao`, campo.descricao);
      append(`camposFormulario[${id}].descCampo`, campo.descCampo);
      append(`camposFormulario[${id}].descricaoOriginal`, campo.descricaoOriginal);
      append(`camposFormulario[${id}].descCampoOriginal`, campo.descCampoOriginal);
      append(`camposFormulario[${id}].tipoCampo`, campo.tipoCampo);
      append(`camposFormulario[${id}].tipoCampoOriginal`, campo.tipoCampoOriginal);
      append(`camposFormulario[${id}].indiCampoObrigatorio`, campo.indiCampoObrigatorio);
      append(`camposFormulario[${id}].indiCampoObrigatorioOriginal`, campo.indiCampoObrigatorioOriginal);
      if (campo.tipoArquivoAceito?.length) {
        campo.tipoArquivoAceito.forEach((ext, extIdx) => {
          append(`camposFormulario[${id}].tipoArquivoAceito[${extIdx}]`, ext);
        });
      }
      append(`camposFormulario[${id}].urlDocumento`, campo.urlDocumento);
      append(`camposFormulario[${id}].descTextoExplicativo`, campo.textoExplicativo);
      append(`camposFormulario[${id}].numrMaximoCaractere`, campo.maxCaracteres);
      append(`camposFormulario[${id}].alterado`, campo.alterado);
      append(`camposFormulario[${id}].tipoCampoAlterado`, campo.tipoCampoAlterado);
      if (campo.tipoCampo === 'UPLOAD_ARQUIVO' && campo.file instanceof File) {
        fd.append(`camposFormulario[${id}].file`, campo.file, campo.file.name);
      }
    });
    return fd;
  }
  urlPublicacao() {
    if (this.apiBase.endsWith('/conjunto-dado-publicacao')) {
      return this.apiBase;
    }
    return `${this.apiBase}/conjunto-dado-publicacao`;
  }
  trimSlash(url) {
    return (url || '').replace(/\/+$/, '');
  }
  toHttpParams(params) {
    let p = new _angular_common_http__WEBPACK_IMPORTED_MODULE_0__.HttpParams().set('page', String(params.page)).set('size', String(params.size));
    if (params.nome?.trim()) {
      p = p.set('nome', params.nome.trim());
    }
    if (params.tipoCatalogo) {
      p = p.set('tipoCatalogo', params.tipoCatalogo);
    }
    return p;
  }
  clonar(id) {
    return this.http.post(`${this.urlPublicacao()}/clonar`, {
      idConjuntoDadoPublicacao: id
    });
  }
  static {
    this.ɵfac = function ConjuntoDadoPublicacaoService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ConjuntoDadoPublicacaoService)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_0__.HttpClient));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineInjectable"]({
      token: ConjuntoDadoPublicacaoService,
      factory: ConjuntoDadoPublicacaoService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ },

/***/ 24303
/*!*****************************************************************************************!*\
  !*** ./src/app/modules/core/services/conjunto-dados/conjunto-dados-rascunho.service.ts ***!
  \*****************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ConjuntoDadoRascunhoService: () => (/* binding */ ConjuntoDadoRascunhoService)
/* harmony export */ });
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common/http */ 58989);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 18810);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 99437);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 96354);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../../environments/environment */ 45312);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 17705);





class ConjuntoDadoRascunhoService {
  constructor(http) {
    this.http = http;
    this.baseUrl = _environments_environment__WEBPACK_IMPORTED_MODULE_4__.environment.apiFerramentasTecnologia;
  }
  listar(params) {
    let httpParams = new _angular_common_http__WEBPACK_IMPORTED_MODULE_0__.HttpParams().set('page', String(params.page ?? 0)).set('size', String(params.size ?? 10));
    if (params.nome) {
      httpParams = httpParams.set('nome', params.nome);
    }
    if (params.tipoCatalogo) {
      httpParams = httpParams.set('tipoCatalogo', params.tipoCatalogo);
    }
    return this.http.get(`${this.baseUrl}/conjunto-dado-rascunho`, {
      params: httpParams
    }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.catchError)(err => (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.throwError)(() => err)));
  }
  listarTodos(params) {
    return this.listar(params).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.catchError)(err => (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.throwError)(() => err)));
  }
  salvar(payload) {
    const fd = this.toFormData(payload);
    return this.http.post(`${this.baseUrl}/conjunto-dado-rascunho`, fd).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_3__.map)(id => ({
      id
    })), (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.catchError)(err => (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.throwError)(() => err)));
  }
  publicar(id, payload) {
    return this.http.post(`${this.baseUrl}/conjunto-dado-rascunho/publicar/${id}`, payload).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.catchError)(err => (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.throwError)(() => err)));
  }
  detalhar(id) {
    const urls = [`${this.baseUrl}/conjunto-dado-rascunho/detalhar/${id}`, `${this.baseUrl}/conjunto-dado-rascunho/editar/${id}`, `${this.baseUrl}/conjunto-dado-rascunho/buscar/${id}`, `${this.baseUrl}/conjunto-dado-rascunho/${id}`];
    const tryNext = index => {
      if (index >= urls.length) {
        const err = new Error(`Nenhum endpoint de detalhe funcionou para ID ${id}`);
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.throwError)(() => err);
      }
      return this.http.get(urls[index]).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.catchError)(() => tryNext(index + 1)));
    };
    return tryNext(0).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_3__.map)(dados => dados));
  }
  excluir(id) {
    return this.http.delete(`${this.baseUrl}/conjunto-dado-rascunho/${id}`).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.catchError)(err => (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.throwError)(() => err)));
  }
  toFormData(payload) {
    const fd = new FormData();
    const add = (k, v) => {
      if (v === undefined || v === null || v === '') {
        return;
      }
      fd.append(k, String(v));
    };
    const addBool = (k, v) => {
      if (v === undefined || v === null) {
        return;
      }
      fd.append(k, v ? 'true' : 'false');
    };
    add('titulo', payload.titulo);
    add('idOrgaoCustodiante', payload.idOrgaoCustodiante);
    add('idOrgaoUsuario', payload.idOrgaoUsuario);
    add('nomeOrgao', payload.nomeOrgao);
    addBool('gerarProcessoSei', payload.gerarProcessoSei);
    add('codigoUnidadeSei', payload.codigoUnidadeSei);
    add('descCompletaConjunto', payload.descCompletaConjunto);
    add('condicoesUso', payload.condicoesUso);
    add('status', payload.status);
    add('idProduto', payload.idProduto);
    add('idAreaTematica', payload.idAreaTematica);
    add('tipoAcessoEnum', payload.tipoAcesso);
    add('tipoAcesso', payload.tipoAcesso);
    add('id', payload.id);
    add('idOrgaoMantenedor', payload.idOrgaoMantenedor);
    add('usuarioMantenedorId', payload.usuarioMantenedorId);
    fd.append('caminhoImagemCapa', payload.caminhoImagemCapa ?? '');
    fd.append('idMidia', payload.idMidia != null ? String(payload.idMidia) : '');
    (payload.tags ?? []).forEach((t, i) => add(`tags[${i}]`, t));
    const recursos = payload.dadosRecursos ?? [];
    recursos.forEach((r, i) => {
      add(`dadosRecursos[${i}].nome`, r.nome);
      add(`dadosRecursos[${i}].descricao`, r.descricao);
      addBool(`dadosRecursos[${i}].isDadoPrincipal`, r.isDadoPrincipal ?? false);
      add(`dadosRecursos[${i}].idUsuarioServico`, r.idUsuarioServico);
      add(`dadosRecursos[${i}].idTipoTecnologia`, r.idTipoTecnologia);
      add(`dadosRecursos[${i}].idFormatoTecnologia`, r.idFormatoTecnologia);
      addBool(`dadosRecursos[${i}].isBICorporativo`, r.isBICorporativo ?? false);
      add(`dadosRecursos[${i}].idEspacoTrabalho`, r.idEspacoTrabalho);
      add(`dadosRecursos[${i}].codigoRelatorio`, r.codigoRelatorio);
      add(`dadosRecursos[${i}].codigoExterno`, r.codigoExterno);
      add(`dadosRecursos[${i}].urlDocumento`, r.urlDocumento);
      add(`dadosRecursos[${i}].tipoUrl`, r.tipoUrl);
      if (r.file instanceof File) {
        fd.append(`dadosRecursos[${i}].file`, r.file, r.file.name);
      }
    });
    const campos = payload.camposFormulario ?? [];
    campos.forEach((c, i) => {
      const nomeCampo = c.nome ?? c.nomeCampo ?? '';
      const descricaoCampo = c.descricao ?? c.descCampo ?? nomeCampo;
      add(`camposFormulario[${i}].nome`, nomeCampo);
      add(`camposFormulario[${i}].nomeCampo`, nomeCampo);
      add(`camposFormulario[${i}].descricao`, descricaoCampo);
      add(`camposFormulario[${i}].descCampo`, descricaoCampo);
      add(`camposFormulario[${i}].tipoCampo`, c.tipoCampo);
      add(`camposFormulario[${i}].indiCampoObrigatorio`, c.indiCampoObrigatorio);
      add(`camposFormulario[${i}].descTextoExplicativo`, c.textoExplicativo);
      add(`camposFormulario[${i}].numrMaximoCaractere`, c.maxCaracteres);
      if (c.tipoCampo === 'UPLOAD_ARQUIVO') {
        // Chave repetida sem índice — formato exigido pelo contrato do backend.
        (c.tipoArquivoAceito ?? []).forEach(ext => {
          fd.append(`camposFormulario[${i}].tipoArquivoAceito`, ext);
        });
        if (c.file instanceof File) {
          fd.append(`camposFormulario[${i}].file`, c.file, c.file.name);
        } else {
          add(`camposFormulario[${i}].urlDocumento`, c.urlDocumento ?? '');
        }
      }
    });
    return fd;
  }
  static {
    this.ɵfac = function ConjuntoDadoRascunhoService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ConjuntoDadoRascunhoService)(_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_0__.HttpClient));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjectable"]({
      token: ConjuntoDadoRascunhoService,
      factory: ConjuntoDadoRascunhoService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ },

/***/ 89163
/*!************************************************************************************!*\
  !*** ./src/app/modules/core/services/conjunto-dados/formato-tecnologia.service.ts ***!
  \************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FormatoTecnologiaService: () => (/* binding */ FormatoTecnologiaService)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 7673);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 99437);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 96354);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common/http */ 58989);




class FormatoTecnologiaService {
  constructor(http) {
    this.http = http;
    this.API_URL = src_environments_environment__WEBPACK_IMPORTED_MODULE_3__.environment.apiFormatoTecnologia;
  }
  listarPorTipo(idTipoDadoRecurso) {
    return this.http.get(`${this.API_URL}/tipo/${idTipoDadoRecurso}`).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_1__.catchError)(err => (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.of)([])));
  }
  listarPorTipoComoOpcoes(idTipoDadoRecurso) {
    return this.listarPorTipo(idTipoDadoRecurso).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.map)(formatos => formatos.map(f => ({
      code: f.id,
      name: f.nome
    }))));
  }
  static {
    this.ɵfac = function FormatoTecnologiaService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || FormatoTecnologiaService)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_5__.HttpClient));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineInjectable"]({
      token: FormatoTecnologiaService,
      factory: FormatoTecnologiaService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ },

/***/ 85462
/*!***********************************************************************************!*\
  !*** ./src/app/modules/core/services/conjunto-dados/tipo-dado-recurso.service.ts ***!
  \***********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TipoDadoRecursoService: () => (/* binding */ TipoDadoRecursoService)
/* harmony export */ });
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common/http */ 58989);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 7673);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 99437);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 96354);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 17705);





class TipoDadoRecursoService {
  constructor(http) {
    this.http = http;
    this.API_URL = src_environments_environment__WEBPACK_IMPORTED_MODULE_4__.environment.apiTipoDadosRecursos;
  }
  listar(filtro) {
    let params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_0__.HttpParams();
    if (filtro?.nome) {
      params = params.set('nome', filtro.nome);
    }
    if (filtro?.ativo !== undefined) {
      params = params.set('ativo', String(filtro.ativo));
    }
    return this.http.get(this.API_URL, {
      params
    }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.catchError)(err => (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.of)([])));
  }
  listarComoOpcoes(filtro) {
    return this.listar(filtro).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_3__.map)(tipos => tipos.map(t => ({
      code: t.id,
      name: t.nome
    }))));
  }
  static {
    this.ɵfac = function TipoDadoRecursoService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || TipoDadoRecursoService)(_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_0__.HttpClient));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjectable"]({
      token: TipoDadoRecursoService,
      factory: TipoDadoRecursoService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ },

/***/ 46383
/*!*********************************************************************************!*\
  !*** ./src/app/modules/core/services/conjunto-dados/usuario-servico.service.ts ***!
  \*********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   UsuarioServicoService: () => (/* binding */ UsuarioServicoService)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 7673);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 99437);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 96354);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common/http */ 58989);




class UsuarioServicoService {
  constructor(http) {
    this.http = http;
    this.apiUrl = src_environments_environment__WEBPACK_IMPORTED_MODULE_3__.environment.apiUsuarioServico;
  }
  listar() {
    return this.http.get(this.apiUrl).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.map)(res => res?.usuariosServico ?? []), (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.of)([])));
  }
  listarComoOpcoes() {
    return this.listar().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.map)(usuarios => usuarios.map(u => ({
      code: u.id,
      name: u.usuarioServico,
      clientId: u.clienteChave?.codigo ?? '',
      dataExpiracao: u.clienteChave?.dataExpiracao ?? ''
    }))));
  }
  static {
    this.ɵfac = function UsuarioServicoService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || UsuarioServicoService)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_5__.HttpClient));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineInjectable"]({
      token: UsuarioServicoService,
      factory: UsuarioServicoService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ },

/***/ 56172
/*!**********************************************************************!*\
  !*** ./src/app/pages/alterar-perfil/alterar-perfil-shared.module.ts ***!
  \**********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AlterarPerfilSharedModule: () => (/* binding */ AlterarPerfilSharedModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var primeng_dropdown__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! primeng/dropdown */ 88150);
/* harmony import */ var primeng_table__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! primeng/table */ 50091);
/* harmony import */ var primeng_progressspinner__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! primeng/progressspinner */ 7515);
/* harmony import */ var primeng_dialog__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! primeng/dialog */ 86781);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! primeng/button */ 81141);
/* harmony import */ var src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/shared/shared.module */ 93887);
/* harmony import */ var _components_alterar_perfil_alterar_perfil_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./components/alterar-perfil/alterar-perfil.component */ 5259);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 17705);










/**
 * Módulo de componentes SEM roteamento.
 * Usado pelo ConjuntoDadosModule para exibir <app-alterar-perfil> no tab,
 * sem conflito com RouterModule.forChild.
 */
class AlterarPerfilSharedModule {
  static {
    this.ɵfac = function AlterarPerfilSharedModule_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || AlterarPerfilSharedModule)();
    };
  }
  static {
    this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineNgModule"]({
      type: AlterarPerfilSharedModule
    });
  }
  static {
    this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineInjector"]({
      imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_7__.SharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.ReactiveFormsModule, primeng_dropdown__WEBPACK_IMPORTED_MODULE_2__.DropdownModule, primeng_table__WEBPACK_IMPORTED_MODULE_3__.TableModule, primeng_progressspinner__WEBPACK_IMPORTED_MODULE_4__.ProgressSpinnerModule, primeng_dialog__WEBPACK_IMPORTED_MODULE_5__.DialogModule, primeng_button__WEBPACK_IMPORTED_MODULE_6__.ButtonModule]
    });
  }
}
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵsetNgModuleScope"](AlterarPerfilSharedModule, {
    declarations: [_components_alterar_perfil_alterar_perfil_component__WEBPACK_IMPORTED_MODULE_8__.AlterarPerfilComponent],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_7__.SharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.ReactiveFormsModule, primeng_dropdown__WEBPACK_IMPORTED_MODULE_2__.DropdownModule, primeng_table__WEBPACK_IMPORTED_MODULE_3__.TableModule, primeng_progressspinner__WEBPACK_IMPORTED_MODULE_4__.ProgressSpinnerModule, primeng_dialog__WEBPACK_IMPORTED_MODULE_5__.DialogModule, primeng_button__WEBPACK_IMPORTED_MODULE_6__.ButtonModule],
    exports: [_components_alterar_perfil_alterar_perfil_component__WEBPACK_IMPORTED_MODULE_8__.AlterarPerfilComponent]
  });
})();

/***/ },

/***/ 5259
/*!********************************************************************************************!*\
  !*** ./src/app/pages/alterar-perfil/components/alterar-perfil/alterar-perfil.component.ts ***!
  \********************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AlterarPerfilComponent: () => (/* binding */ AlterarPerfilComponent)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 18530);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 70152);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 56977);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var src_app_modules_core_services_solicitacao_troca_perfil_solicitacao_troca_perfil_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/modules/core/services/solicitacao-troca-perfil/solicitacao-troca-perfil.service */ 17031);
/* harmony import */ var primeng_api__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! primeng/api */ 5779);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var _shared_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../shared/components/pagination/pagination.component */ 94815);
/* harmony import */ var primeng_dropdown__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! primeng/dropdown */ 88150);
/* harmony import */ var primeng_table__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! primeng/table */ 50091);
/* harmony import */ var primeng_progressspinner__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! primeng/progressspinner */ 7515);
/* harmony import */ var primeng_dialog__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! primeng/dialog */ 86781);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! primeng/button */ 81141);












const _c0 = () => ({
  width: "528px"
});
function AlterarPerfilComponent_div_21_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](1, "p-progressSpinner");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3, "Carregando solicita\u00E7\u00F5es...");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
}
function AlterarPerfilComponent_p_table_22_ng_template_1_th_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "Data da A\u00E7\u00E3o");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function AlterarPerfilComponent_p_table_22_ng_template_1_th_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "A\u00E7\u00E3o");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function AlterarPerfilComponent_p_table_22_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "tr")(1, "th", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2, " Usu\u00E1rio Solicitante ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](3, "p-sortIcon", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](4, "th", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5, " Data da Solicita\u00E7\u00E3o ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](6, "p-sortIcon", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](7, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](8, "De");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](9, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](10, "Para");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](11, AlterarPerfilComponent_p_table_22_ng_template_1_th_11_Template, 2, 0, "th", 42)(12, AlterarPerfilComponent_p_table_22_ng_template_1_th_12_Template, 2, 0, "th", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r1.mostrarColunaDataAcao);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r1.mostrarColunaAcao);
  }
}
function AlterarPerfilComponent_p_table_22_ng_template_2_td_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](2, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](2, 1, item_r3.dataAcao, "dd/MM/yyyy"), " ");
  }
}
function AlterarPerfilComponent_p_table_22_ng_template_2_td_14_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 47)(1, "button", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function AlterarPerfilComponent_p_table_22_ng_template_2_td_14_div_1_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r4);
      const item_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.aprovar(item_r3));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2, " Aprovar ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "button", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function AlterarPerfilComponent_p_table_22_ng_template_2_td_14_div_1_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r4);
      const item_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.reprovar(item_r3));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](4, " Reprovar ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](5, "button", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function AlterarPerfilComponent_p_table_22_ng_template_2_td_14_div_1_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r4);
      const item_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.verDetalhes(item_r3));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](6, " Detalhes ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
}
function AlterarPerfilComponent_p_table_22_ng_template_2_td_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](1, AlterarPerfilComponent_p_table_22_ng_template_2_td_14_div_1_Template, 7, 0, "div", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]().$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r1.podeAvaliar(item_r3));
  }
}
function AlterarPerfilComponent_p_table_22_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "tr")(1, "td")(2, "div", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](3, "img", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](4, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](8, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](9, "td", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](11, "td", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](13, AlterarPerfilComponent_p_table_22_ng_template_2_td_13_Template, 3, 4, "td", 42)(14, AlterarPerfilComponent_p_table_22_ng_template_2_td_14_Template, 2, 1, "td", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("src", item_r3.caminhoFoto || "assets/images/foto-padrao.svg", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsanitizeUrl"])("alt", item_r3.usuarioSolicitante);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](item_r3.usuarioSolicitante);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](8, 8, item_r3.dataSolicitacao, "dd/MM/yyyy"));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", ctx_r1.formatarPerfil(item_r3.perfilAtual), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", ctx_r1.formatarPerfil(item_r3.perfilDesejado), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r1.mostrarColunaDataAcao);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r1.mostrarColunaAcao);
  }
}
function AlterarPerfilComponent_p_table_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "p-table", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("sortFunction", function AlterarPerfilComponent_p_table_22_Template_p_table_sortFunction_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.customSort($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](1, AlterarPerfilComponent_p_table_22_ng_template_1_Template, 13, 2, "ng-template", 18)(2, AlterarPerfilComponent_p_table_22_ng_template_2_Template, 15, 11, "ng-template", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r1.solicitacoes)("customSort", true);
  }
}
function AlterarPerfilComponent_app_pagination_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "app-pagination", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("pageChange", function AlterarPerfilComponent_app_pagination_23_Template_app_pagination_pageChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r5);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.onPageChange($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("length", ctx_r1.total)("page", ctx_r1.page)("pageSize", ctx_r1.pageSize)("maxButtons", 7)("loading", ctx_r1.carregando);
  }
}
function AlterarPerfilComponent_div_24_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 52)(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2, "Nenhum registro localizado para os filtros selecionados");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](3, "img", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function AlterarPerfilComponent_ng_template_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 54)(1, "span", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2, "Troca de perfil");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "button", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function AlterarPerfilComponent_ng_template_26_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r6);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.cancelarConfirmacao());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](4, "img", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", ctx_r1.processandoConfirmacao);
  }
}
function AlterarPerfilComponent_ng_template_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 54)(1, "span", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2, "Solicita\u00E7\u00E3o de permiss\u00E3o");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "button", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function AlterarPerfilComponent_ng_template_40_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r7);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.fecharDetalhes());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](4, "img", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
}
/**
 * TODO: o design ainda não prevê um campo de justificativa nesta tela, mas o
 * backend exige `justificativaAvaliador` no PUT /avaliar. Enquanto isso,
 * mandamos um texto fixo (não exibido na UI) só para satisfazer o contrato.
 */
const JUSTIFICATIVA_MOCADA = {
  APROVADA: 'Aprovo solicitacao do user',
  REPROVADA: 'Reprovo solicitacao do user'
};
const PERFIL_LABELS = {
  BASICO: 'USUÁRIO COMUM',
  GESTOR_DE_DADOS: 'GESTOR DE DADOS',
  GESTOR_DE_PRODUTO: 'GESTOR DE PRODUTOS',
  GESTOR_PUBLICO: 'GESTOR PÚBLICO',
  ADMINISTRADOR: 'ADMINISTRADOR'
};
class AlterarPerfilComponent {
  constructor(fb, solicitacaoTrocaPerfilService, messageService) {
    this.fb = fb;
    this.solicitacaoTrocaPerfilService = solicitacaoTrocaPerfilService;
    this.messageService = messageService;
    this.filtroGeralOptions = [{
      label: 'Pendente',
      value: 'PENDENTE'
    }, {
      label: 'Aprovada',
      value: 'APROVADA'
    }, {
      label: 'Reprovada',
      value: 'REPROVADA'
    }];
    // TODO: por enquanto só Gestor de Dados — reativar Gestor de Produtos quando o fluxo suportar.
    this.perfilDesejadoOptions = [{
      label: 'Gestor de Dados',
      value: 'GESTOR_DE_DADOS'
    }];
    this.solicitacoes = [];
    this.total = 0;
    this.carregando = false;
    /** Página exibida na UI, 1-indexed. */
    this.page = 1;
    this.pageSize = 10;
    this.sortField = null;
    /** 1 = crescente, -1 = decrescente. */
    this.sortOrder = 0;
    this.confirmacaoDialogVisible = false;
    this.processandoConfirmacao = false;
    this.itemSelecionado = null;
    this.acaoSelecionada = null;
    this.detalhesDialogVisible = false;
    this.itemDetalhes = null;
    this.destroy$ = new rxjs__WEBPACK_IMPORTED_MODULE_0__.Subject();
    this.form = this.fb.group({
      filtroGeral: ['PENDENTE'],
      perfilDesejado: [null],
      usuarioSolicitante: ['']
    });
  }
  ngOnInit() {
    this.buscar();
    this.form.valueChanges.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_1__.debounceTime)(300), (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.takeUntil)(this.destroy$)).subscribe(() => {
      this.page = 1;
      this.buscar();
    });
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  get showEmpty() {
    return !this.carregando && this.total === 0;
  }
  buscar() {
    this.carregando = true;
    const {
      filtroGeral,
      perfilDesejado,
      usuarioSolicitante
    } = this.form.value;
    this.solicitacaoTrocaPerfilService.listar({
      status: filtroGeral,
      perfilDesejado,
      usuarioSolicitante: usuarioSolicitante?.trim() || null,
      page: this.page - 1,
      size: this.pageSize
      // TODO: backend ainda não suporta ordenação — quando suportar,
      // enviar aqui `sort: "${this.sortField},${this.sortOrder === 1 ? 'asc' : 'desc'}"`.
    }).subscribe({
      next: res => {
        this.solicitacoes = res?.content ?? res?.solicitacoes ?? res?.items ?? (Array.isArray(res) ? res : []);
        this.total = res?.totalElements ?? this.solicitacoes.length;
        this.carregando = false;
      },
      error: () => {
        this.solicitacoes = [];
        this.total = 0;
        this.carregando = false;
      }
    });
  }
  onPageChange(ev) {
    this.page = ev.page;
    this.buscar();
  }
  customSort(event) {
    const field = event.field ?? 'dataSolicitacao';
    const order = event.order ?? 1;
    if (field === this.sortField && order === this.sortOrder) {
      return;
    }
    this.sortField = field;
    this.sortOrder = order;
    this.solicitacoes = [...this.solicitacoes].sort((a, b) => {
      const result = field === 'dataSolicitacao' ? new Date(a.dataSolicitacao).getTime() - new Date(b.dataSolicitacao).getTime() : String(a[field] ?? '').localeCompare(String(b[field] ?? ''));
      return result * order;
    });
  }
  /** A coluna inteira some quando o filtro é por um status já decidido. */
  get mostrarColunaAcao() {
    const filtro = this.form.value.filtroGeral;
    return filtro !== 'APROVADA' && filtro !== 'REPROVADA';
  }
  /** Aprovar/Reprovar só fazem sentido para solicitações ainda pendentes. */
  podeAvaliar(item) {
    return (item.status ?? this.form.value.filtroGeral) === 'PENDENTE';
  }
  get mostrarColunaDataAcao() {
    return !this.mostrarColunaAcao;
  }
  formatarPerfil(valor) {
    if (!valor) {
      return '';
    }
    return PERFIL_LABELS[valor] ?? valor;
  }
  aprovar(item) {
    this.itemSelecionado = item;
    this.acaoSelecionada = 'APROVAR';
    this.confirmacaoDialogVisible = true;
  }
  reprovar(item) {
    this.itemSelecionado = item;
    this.acaoSelecionada = 'REPROVAR';
    this.confirmacaoDialogVisible = true;
  }
  cancelarConfirmacao() {
    if (this.processandoConfirmacao) {
      return;
    }
    this.confirmacaoDialogVisible = false;
    this.itemSelecionado = null;
    this.acaoSelecionada = null;
  }
  confirmarAcao() {
    if (!this.itemSelecionado || !this.acaoSelecionada) {
      return;
    }
    this.processandoConfirmacao = true;
    const decisao = this.acaoSelecionada === 'APROVAR' ? 'APROVADA' : 'REPROVADA';
    this.solicitacaoTrocaPerfilService.avaliar(this.itemSelecionado.id, {
      decisao,
      justificativaAvaliador: JUSTIFICATIVA_MOCADA[decisao]
    }).subscribe({
      next: () => {
        this.processandoConfirmacao = false;
        this.confirmacaoDialogVisible = false;
        this.itemSelecionado = null;
        this.acaoSelecionada = null;
        this.messageService.add({
          severity: 'success',
          summary: 'Sucesso',
          detail: decisao === 'APROVADA' ? 'Solicitação aprovada com sucesso.' : 'Solicitação reprovada com sucesso.'
        });
        this.buscar();
      },
      error: error => {
        this.processandoConfirmacao = false;
        console.error('Erro ao avaliar solicitação', error);
        const problem = error?.error ?? {};
        this.messageService.add({
          severity: 'error',
          summary: problem.title || 'Erro',
          detail: problem.userMessage || problem.detail || 'Não foi possível registrar a avaliação. Tente novamente.'
        });
      }
    });
  }
  verDetalhes(item) {
    this.itemDetalhes = item;
    this.detalhesDialogVisible = true;
  }
  fecharDetalhes() {
    this.detalhesDialogVisible = false;
    this.itemDetalhes = null;
  }
  static {
    this.ɵfac = function AlterarPerfilComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || AlterarPerfilComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](src_app_modules_core_services_solicitacao_troca_perfil_solicitacao_troca_perfil_service__WEBPACK_IMPORTED_MODULE_5__.SolicitacaoTrocaPerfilService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](primeng_api__WEBPACK_IMPORTED_MODULE_6__.MessageService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
      type: AlterarPerfilComponent,
      selectors: [["app-alterar-perfil"]],
      standalone: false,
      decls: 63,
      vars: 39,
      consts: [[3, "formGroup"], [1, "filtros-admin"], [1, "filtros-admin__titulo"], [1, "filtros-admin__campos"], [1, "filtros-admin__campo"], [1, "filtros-admin__label"], ["formControlName", "filtroGeral", "optionLabel", "label", "optionValue", "value", "appendTo", "body", "styleClass", "filtro-admin-dropdown", "panelStyleClass", "filtro-admin-panel", 3, "options", "showClear"], ["formControlName", "perfilDesejado", "optionLabel", "label", "optionValue", "value", "placeholder", "Selecione", "appendTo", "body", "styleClass", "filtro-admin-dropdown", "panelStyleClass", "filtro-admin-panel", 3, "options", "showClear"], [1, "filtro-pesquisa"], ["xmlns", "http://www.w3.org/2000/svg", "viewBox", "0 0 24 24", "fill", "currentColor", 1, "filtro-pesquisa__icon"], ["d", "M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"], ["type", "text", "placeholder", "Digite o nome aqui", "formControlName", "usuarioSolicitante", 1, "filtro-pesquisa__input"], [1, "tabela-solicitacoes"], ["class", "loading-container", 4, "ngIf"], ["responsiveLayout", "scroll", "styleClass", "tabela-alterar-perfil", 3, "value", "customSort", "sortFunction", 4, "ngIf"], [3, "length", "page", "pageSize", "maxButtons", "loading", "pageChange", 4, "ngIf"], ["class", "tabela-solicitacoes__vazio", 4, "ngIf"], ["styleClass", "custom-delete-dialog", 3, "visibleChange", "onHide", "visible", "modal", "closable", "draggable", "resizable", "baseZIndex"], ["pTemplate", "header"], [1, "delete-dialog-content"], [1, "delete-message"], [1, "delete-actions"], ["label", "Cancelar", "styleClass", "btn-cancelar", 3, "onClick", "disabled"], ["label", "Confirmar", "styleClass", "btn-confirmar-verde", 3, "onClick", "loading"], [1, "delete-dialog-content", "detalhes-content"], [1, "detalhes-usuario"], [1, "detalhes-usuario__avatar", 3, "src", "alt"], [1, "detalhes-usuario__info"], [1, "detalhes-usuario__nome"], [1, "detalhes-usuario__cargo"], [1, "detalhes-resumo"], [1, "detalhes-justificativa"], [1, "detalhes-justificativa__label"], [1, "detalhes-justificativa__box"], ["label", "Ok", "styleClass", "btn-confirmar-verde", 3, "onClick"], [1, "loading-container"], ["responsiveLayout", "scroll", "styleClass", "tabela-alterar-perfil", 3, "sortFunction", "value", "customSort"], ["pTemplate", "body"], ["pSortableColumn", "usuarioSolicitante"], ["field", "usuarioSolicitante"], ["pSortableColumn", "dataSolicitacao"], ["field", "dataSolicitacao"], [4, "ngIf"], [1, "usuario-solicitante"], [1, "usuario-solicitante__avatar", 3, "src", "alt"], [1, "tabela-solicitacoes__perfil"], ["class", "tabela-solicitacoes__acoes", 4, "ngIf"], [1, "tabela-solicitacoes__acoes"], ["type", "button", 1, "btn-aprovar", 3, "click"], ["type", "button", 1, "btn-reprovar", 3, "click"], ["type", "button", 1, "btn-detalhes", 3, "click"], [3, "pageChange", "length", "page", "pageSize", "maxButtons", "loading"], [1, "tabela-solicitacoes__vazio"], ["src", "assets/images/not-found.svg", "alt", ""], [1, "custom-header"], [1, "delete-title"], ["type", "button", 1, "custom-close-btn", 3, "click", "disabled"], ["src", "assets/images/close.svg", "alt", "Fechar"], ["type", "button", 1, "custom-close-btn", 3, "click"]],
      template: function AlterarPerfilComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "form", 0)(1, "div", 1)(2, "span", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3, "Filtros de pesquisa");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](4, "div", 3)(5, "div", 4)(6, "label", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](7, "Filtro Geral");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](8, "p-dropdown", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](9, "div", 4)(10, "label", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](11, "Perfil Desejado");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](12, "p-dropdown", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](13, "div", 4)(14, "label", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](15, "Nome do usu\u00E1rio solicitante");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](16, "div", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnamespaceSVG"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](17, "svg", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](18, "path", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnamespaceHTML"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](19, "input", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](20, "div", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](21, AlterarPerfilComponent_div_21_Template, 4, 0, "div", 13)(22, AlterarPerfilComponent_p_table_22_Template, 3, 2, "p-table", 14)(23, AlterarPerfilComponent_app_pagination_23_Template, 1, 5, "app-pagination", 15)(24, AlterarPerfilComponent_div_24_Template, 4, 0, "div", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](25, "p-dialog", 17);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayListener"]("visibleChange", function AlterarPerfilComponent_Template_p_dialog_visibleChange_25_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayBindingSet"](ctx.confirmacaoDialogVisible, $event) || (ctx.confirmacaoDialogVisible = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("onHide", function AlterarPerfilComponent_Template_p_dialog_onHide_25_listener() {
            return ctx.cancelarConfirmacao();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](26, AlterarPerfilComponent_ng_template_26_Template, 5, 1, "ng-template", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](27, "div", 19)(28, "p", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](29, " Deseja realmente ");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](30, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](31);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](32, " a troca de perfil do usu\u00E1rio ");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](33, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](34);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](35);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](36, "div", 21)(37, "p-button", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("onClick", function AlterarPerfilComponent_Template_p_button_onClick_37_listener() {
            return ctx.cancelarConfirmacao();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](38, "p-button", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("onClick", function AlterarPerfilComponent_Template_p_button_onClick_38_listener() {
            return ctx.confirmarAcao();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](39, "p-dialog", 17);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayListener"]("visibleChange", function AlterarPerfilComponent_Template_p_dialog_visibleChange_39_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayBindingSet"](ctx.detalhesDialogVisible, $event) || (ctx.detalhesDialogVisible = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("onHide", function AlterarPerfilComponent_Template_p_dialog_onHide_39_listener() {
            return ctx.fecharDetalhes();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](40, AlterarPerfilComponent_ng_template_40_Template, 5, 0, "ng-template", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](41, "div", 24)(42, "div", 25);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](43, "img", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](44, "div", 27)(45, "span", 28);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](46);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](47, "span", 29);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](48);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](49, "p", 30);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](50, " Solicita\u00E7\u00E3o de permiss\u00E3o do ");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](51, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](52);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](53, " para o perfil de ");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](54, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](55);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](56, "div", 31)(57, "label", 32);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](58, "Justificativa Enviada");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](59, "div", 33);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](60);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](61, "div", 21)(62, "p-button", 34);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("onClick", function AlterarPerfilComponent_Template_p_button_onClick_62_listener() {
            return ctx.fecharDetalhes();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("formGroup", ctx.form);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("options", ctx.filtroGeralOptions)("showClear", false);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("options", ctx.perfilDesejadoOptions)("showClear", true);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](9);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.carregando);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", !ctx.carregando && !ctx.showEmpty);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.total > 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.showEmpty);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵstyleMap"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction0"](37, _c0));
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayProperty"]("visible", ctx.confirmacaoDialogVisible);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("modal", true)("closable", true)("draggable", false)("resizable", false)("baseZIndex", 11000);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx.acaoSelecionada);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx.itemSelecionado == null ? null : ctx.itemSelecionado.usuarioSolicitante);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" para ", ctx.formatarPerfil(ctx.itemSelecionado == null ? null : ctx.itemSelecionado.perfilDesejado), "? ");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", ctx.processandoConfirmacao);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("loading", ctx.processandoConfirmacao);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵstyleMap"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction0"](38, _c0));
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayProperty"]("visible", ctx.detalhesDialogVisible);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("modal", true)("closable", true)("draggable", false)("resizable", false)("baseZIndex", 11000);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("src", (ctx.itemDetalhes == null ? null : ctx.itemDetalhes.caminhoFoto) || "assets/images/foto-padrao.svg", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsanitizeUrl"])("alt", ctx.itemDetalhes == null ? null : ctx.itemDetalhes.usuarioSolicitante);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx.itemDetalhes == null ? null : ctx.itemDetalhes.usuarioSolicitante);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx.itemDetalhes == null ? null : ctx.itemDetalhes.cargoUsuario);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx.formatarPerfil(ctx.itemDetalhes == null ? null : ctx.itemDetalhes.perfilAtual));
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx.formatarPerfil(ctx.itemDetalhes == null ? null : ctx.itemDetalhes.perfilDesejado));
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", ctx.itemDetalhes == null ? null : ctx.itemDetalhes.justificativa, " ");
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_7__.NgIf, _shared_components_pagination_pagination_component__WEBPACK_IMPORTED_MODULE_8__.PaginationComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_4__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControlName, primeng_dropdown__WEBPACK_IMPORTED_MODULE_9__.Dropdown, primeng_api__WEBPACK_IMPORTED_MODULE_6__.PrimeTemplate, primeng_table__WEBPACK_IMPORTED_MODULE_10__.Table, primeng_table__WEBPACK_IMPORTED_MODULE_10__.SortableColumn, primeng_table__WEBPACK_IMPORTED_MODULE_10__.SortIcon, primeng_progressspinner__WEBPACK_IMPORTED_MODULE_11__.ProgressSpinner, primeng_dialog__WEBPACK_IMPORTED_MODULE_12__.Dialog, primeng_button__WEBPACK_IMPORTED_MODULE_13__.Button, _angular_common__WEBPACK_IMPORTED_MODULE_7__.DatePipe],
      styles: [".filtros-admin[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.2rem;\n  padding: 1.6rem 2rem;\n  border-radius: 0.6rem;\n  background: #f5f7fa;\n  margin-bottom: 2rem;\n}\n.filtros-admin__titulo[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 700;\n  color: #36434d;\n}\n.filtros-admin__campos[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  gap: 1.6rem;\n}\n.filtros-admin__campo[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n  flex: 1 1 22rem;\n  min-width: 22rem;\n}\n.filtros-admin__label[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n  font-weight: 400;\n  color: #36434d;\n}\n@media (max-width: 768px) {\n  .filtros-admin[_ngcontent-%COMP%] {\n    padding: 1.4rem 1.6rem;\n  }\n  .filtros-admin__campos[_ngcontent-%COMP%] {\n    gap: 1.2rem;\n  }\n  .filtros-admin__campo[_ngcontent-%COMP%] {\n    flex: 1 1 100%;\n    min-width: 0;\n  }\n}\n@media (max-width: 480px) {\n  .filtros-admin[_ngcontent-%COMP%] {\n    padding: 1.2rem 1.4rem;\n  }\n}\n\n  .filtro-admin-dropdown {\n  width: 100%;\n}\n  .filtro-admin-dropdown.p-dropdown {\n  width: 100%;\n  height: 3.6rem;\n  border: 0.1rem solid #c5d3de;\n  border-radius: 0.4rem;\n  background: #fff !important;\n  box-shadow: none !important;\n}\n  .filtro-admin-dropdown.p-dropdown:not(.p-disabled):hover {\n  border-color: #c5d3de;\n  background: #fff !important;\n}\n  .filtro-admin-dropdown.p-dropdown.p-focus,   .filtro-admin-dropdown.p-dropdown.p-inputwrapper-focus,   .filtro-admin-dropdown.p-dropdown.p-select-open {\n  border-color: #c5d3de;\n  background: #fff !important;\n  box-shadow: none !important;\n}\n  .filtro-admin-dropdown .p-select-label {\n  font-size: 1.4rem;\n  color: #36434d;\n  padding: 0 0.8rem;\n  line-height: 3.4rem;\n}\n  .filtro-admin-dropdown .p-select-label.p-placeholder {\n  color: #64748B;\n  font-weight: 400;\n  font-size: 16px;\n}\n  .filtro-admin-dropdown .p-select-dropdown {\n  width: 3rem;\n  color: #8c9aab;\n}\n  .filtro-admin-dropdown .p-select-clear-icon {\n  color: #8c9aab;\n  font-size: 1.2rem;\n}\n  .filtro-admin-dropdown .p-select-clear-icon:hover {\n  color: #36434d;\n}\n\n.filtro-pesquisa[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.8rem;\n  border: 0.1rem solid #c5d3de;\n  border-radius: 0.4rem;\n  padding: 0 1.2rem;\n  height: 3.6rem;\n  background: #fff;\n  min-width: 18rem;\n  transition: border-color 0.2s;\n}\n.filtro-pesquisa[_ngcontent-%COMP%]:focus-within {\n  border-color: #038e57;\n}\n.filtro-pesquisa__icon[_ngcontent-%COMP%] {\n  width: 1.6rem;\n  height: 1.6rem;\n  color: #8c9aab;\n  flex-shrink: 0;\n}\n.filtro-pesquisa__input[_ngcontent-%COMP%] {\n  border: none;\n  outline: none;\n  font-size: 1.4rem;\n  color: #36434d;\n  background: transparent;\n  width: 100%;\n}\n.filtro-pesquisa__input[_ngcontent-%COMP%]::placeholder {\n  color: #64748b;\n  font-weight: 400;\n}\n\n.loading-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 1.2rem;\n  min-height: 40rem;\n  text-align: center;\n  color: #5a6a76;\n  font-size: 1.4rem;\n}\n.loading-container[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n}\n\n.usuario-solicitante[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.8rem;\n  font-size: 1.6rem;\n}\n.usuario-solicitante__avatar[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border-radius: 50%;\n  object-fit: cover;\n  flex-shrink: 0;\n}\n\n.tabela-solicitacoes__vazio[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 1.6rem;\n  padding: 2.4rem;\n  border-radius: 0.6rem;\n  background: #fff;\n  color: #646464;\n  font-size: 2.2rem;\n  font-weight: 500;\n  text-align: center;\n  min-height: 500px;\n}\n.tabela-solicitacoes__vazio[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 18.8rem;\n  height: 14rem;\n  max-width: 100%;\n}\n.tabela-solicitacoes__acoes[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.8rem;\n}\n.tabela-solicitacoes__perfil[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 700;\n  text-transform: uppercase;\n}\n\n  .tabela-alterar-perfil {\n  font-size: 1.4rem;\n  background: #f8f8f8;\n  margin-bottom: 5rem;\n}\n  .tabela-alterar-perfil .p-datatable-thead > tr > th {\n  background: #f8f8f8;\n  color: #36434d;\n  font-size: 1.3rem;\n  font-weight: 700;\n  border-color: #d9d9d9;\n  white-space: nowrap;\n  padding: 0.6rem 1.6rem;\n}\n  .tabela-alterar-perfil .p-datatable-tbody > tr > td {\n  background: #f8f8f8;\n  color: #36434d;\n  border-color: #d9d9d9;\n  vertical-align: middle;\n  padding: 0.8rem 1.8rem;\n}\n  .tabela-alterar-perfil .p-sortable-column .p-sortable-column-icon {\n  color: #8c9aab;\n}\n  .tabela-alterar-perfil .p-sortable-column.p-highlight, \n  .tabela-alterar-perfil .p-sortable-column.p-highlight .p-sortable-column-icon {\n  color: #038e57;\n  background: #f8f8f8;\n}\n\napp-pagination[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 1.6rem;\n  margin-bottom: 5rem;\n}\n\n.btn-aprovar[_ngcontent-%COMP%], \n.btn-reprovar[_ngcontent-%COMP%], \n.btn-detalhes[_ngcontent-%COMP%] {\n  height: 2.8rem;\n  padding: 0 1.5rem;\n  border-radius: 0.4rem;\n  font-size: 1.3rem;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: filter 0.2s;\n}\n.btn-aprovar[_ngcontent-%COMP%]:hover, \n.btn-reprovar[_ngcontent-%COMP%]:hover, \n.btn-detalhes[_ngcontent-%COMP%]:hover {\n  filter: brightness(0.95);\n}\n\n.btn-aprovar[_ngcontent-%COMP%] {\n  background: #038e57;\n  color: #fff;\n  border: none;\n}\n\n.btn-reprovar[_ngcontent-%COMP%] {\n  background: #ea5455;\n  color: #fff;\n  border: 0.1rem solid #ea5455;\n}\n\n.btn-detalhes[_ngcontent-%COMP%] {\n  color: #4B4B4B;\n  border-radius: 0.4rem;\n  border: 1px solid #4B4B4B;\n}\n\n[_nghost-%COMP%]     .custom-delete-dialog .p-dialog {\n  max-width: calc(100vw - 3.2rem) !important;\n  border-radius: 8px !important;\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15) !important;\n}\n[_nghost-%COMP%]     .custom-delete-dialog .p-dialog-header {\n  padding: 0 !important;\n  border-bottom: 1px solid #d9e2ec !important;\n}\n[_nghost-%COMP%]     .custom-delete-dialog .p-dialog-content {\n  padding: 0 !important;\n}\n[_nghost-%COMP%]     .custom-delete-dialog .p-dialog-header-icons {\n  display: none !important;\n}\n\n.custom-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  width: 100%;\n  padding: 28px 32px;\n}\n@media (max-width: 480px) {\n  .custom-header[_ngcontent-%COMP%] {\n    padding: 1.6rem 2rem;\n  }\n}\n\n.delete-title[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 700;\n  color: #23272f;\n  line-height: 1.2;\n}\n\n.custom-close-btn[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  cursor: pointer;\n  padding: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: opacity 0.2s;\n}\n.custom-close-btn[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n}\n.custom-close-btn[_ngcontent-%COMP%]:hover {\n  opacity: 0.6;\n}\n.custom-close-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n\n.delete-dialog-content[_ngcontent-%COMP%] {\n  padding: 28px 36px 32px;\n  min-height: 170px;\n  box-sizing: border-box;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n}\n@media (max-width: 480px) {\n  .delete-dialog-content[_ngcontent-%COMP%] {\n    padding: 2rem 2rem 2.4rem;\n  }\n}\n\n.delete-message[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.8rem;\n  line-height: 1.35;\n  color: #3a4756;\n  max-width: 1100px;\n}\n\n.delete-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 24px;\n  margin-top: 40px;\n  flex-wrap: wrap;\n}\n\n  p-button.btn-cancelar .p-button, \n  .p-button.btn-cancelar {\n  background: #ffffff !important;\n  border: 1px solid #038e57 !important;\n  color: #038e57 !important;\n  padding: 0 2.4rem !important;\n  height: 40px !important;\n  min-width: 10rem !important;\n  border-radius: 4px !important;\n  font-size: 1.6rem !important;\n  font-weight: 500 !important;\n  transition: all 0.2s !important;\n}\n  p-button.btn-cancelar .p-button:hover, \n  .p-button.btn-cancelar:hover {\n  background: rgba(3, 142, 87, 0.05) !important;\n}\n\n  p-button.btn-confirmar-verde .p-button, \n  .p-button.btn-confirmar-verde {\n  background: #038e57 !important;\n  border: 1px solid #038e57 !important;\n  color: #ffffff !important;\n  padding: 0 2.4rem !important;\n  height: 40px !important;\n  min-width: 10rem !important;\n  border-radius: 4px !important;\n  font-size: 1.6rem !important;\n  font-weight: 500 !important;\n  transition: all 0.2s !important;\n}\n  p-button.btn-confirmar-verde .p-button:hover, \n  .p-button.btn-confirmar-verde:hover {\n  background: rgb(2.4724137931, 117.0275862069, 71.7) !important;\n  border-color: rgb(2.4724137931, 117.0275862069, 71.7) !important;\n}\n\n.detalhes-content[_ngcontent-%COMP%] {\n  gap: 1.6rem;\n}\n\n.detalhes-usuario[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1.2rem;\n  padding: 1.6rem;\n  border-radius: 10px;\n  background: #FAFAFA;\n}\n.detalhes-usuario__avatar[_ngcontent-%COMP%] {\n  width: 56px;\n  height: 56px;\n  border-radius: 50%;\n  object-fit: cover;\n  flex-shrink: 0;\n}\n.detalhes-usuario__info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.2rem;\n}\n.detalhes-usuario__nome[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 700;\n  color: #23272f;\n}\n.detalhes-usuario__cargo[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n  color: #5a6a76;\n}\n\n.detalhes-resumo[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 14px;\n  color: #646464;\n}\n.detalhes-resumo[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #23272f;\n}\n\n.detalhes-justificativa[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.8rem;\n}\n.detalhes-justificativa__label[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 400;\n  color: #26272B;\n}\n.detalhes-justificativa__box[_ngcontent-%COMP%] {\n  max-height: 264px;\n  overflow-y: auto;\n  padding: 24px 16px;\n  border-radius: 5px;\n  font-weight: 400;\n  background: #F2F2F2;\n  font-size: 14px;\n  line-height: 18px;\n  color: #3F3F46;\n}"]
    });
  }
}

/***/ },

/***/ 81823
/*!*************************************************************************************!*\
  !*** ./src/app/pages/conjunto-de-dados/components/card-user/card-user.component.ts ***!
  \*************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CardUserComponent: () => (/* binding */ CardUserComponent)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 18530);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 56977);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/modules/core/services/usuario/usuario.service */ 885);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var _shared_components_card_usuario_card_usuario_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../shared/components/card-usuario/card-usuario.component */ 59125);





function CardUserComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "app-card-usuario", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("usuario", ctx_r0.usuario);
  }
}
function CardUserComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 7)(1, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2, "Carregando informa\u00E7\u00F5es do usu\u00E1rio...");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
}
function CardUserComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 8)(1, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2, "Erro ao carregar informa\u00E7\u00F5es do usu\u00E1rio.");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
}
class CardUserComponent {
  constructor(usuarioService) {
    this.usuarioService = usuarioService;
    this.usuario = null;
    this.isLoading = false;
    this.hasError = false;
    this.destroy$ = new rxjs__WEBPACK_IMPORTED_MODULE_0__.Subject();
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
    this.usuarioService.getUsuario().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_1__.takeUntil)(this.destroy$)).subscribe({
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
  static {
    this.ɵfac = function CardUserComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || CardUserComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_3__.UsuarioService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
      type: CardUserComponent,
      selectors: [["app-card-user"]],
      standalone: false,
      decls: 5,
      vars: 3,
      consts: [[1, "content"], [1, "header"], ["class", "usuario", 4, "ngIf"], ["class", "loading", 4, "ngIf"], ["class", "error", 4, "ngIf"], [1, "usuario"], [3, "usuario"], [1, "loading"], [1, "error"]],
      template: function CardUserComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "div", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](2, CardUserComponent_div_2_Template, 2, 1, "div", 2)(3, CardUserComponent_div_3_Template, 3, 0, "div", 3)(4, CardUserComponent_div_4_Template, 3, 0, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx.isLoading && !ctx.hasError && ctx.usuario);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.isLoading);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.hasError);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_4__.NgIf, _shared_components_card_usuario_card_usuario_component__WEBPACK_IMPORTED_MODULE_5__.CardUsuarioComponent],
      styles: [".content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  width: 100%;\n  color: #36434d;\n  overflow-x: hidden;\n}\n\n.header[_ngcontent-%COMP%] {\n  width: 100vw;\n  height: 22rem;\n  background-color: #013c25;\n  margin-left: calc(-50vw + 50%);\n}\n\n.usuario[_ngcontent-%COMP%] {\n  margin-top: -5.6rem;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  width: 100%;\n}\n\n.loading[_ngcontent-%COMP%], \n.error[_ngcontent-%COMP%] {\n  margin-top: 2rem;\n  font-size: 1.4rem;\n  color: #5a6a76;\n  text-align: center;\n}\n.loading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], \n.error[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n}\n\n.error[_ngcontent-%COMP%] {\n  color: #c0392b;\n}\n\n@media (max-width: 768px) {\n  .header[_ngcontent-%COMP%] {\n    height: 12rem;\n  }\n  .usuario[_ngcontent-%COMP%] {\n    margin-top: -3rem;\n  }\n}"]
    });
  }
}

/***/ },

/***/ 94091
/*!*******************************************************************************************************************************!*\
  !*** ./src/app/pages/conjunto-de-dados/components/configuracao-formulario-acesso/configuracao-formulario-acesso.component.ts ***!
  \*******************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ConfiguracaoFormularioAcessoComponent: () => (/* binding */ ConfiguracaoFormularioAcessoComponent)
/* harmony export */ });
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var primeng_inputtext__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! primeng/inputtext */ 22242);
/* harmony import */ var primeng_dropdown__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! primeng/dropdown */ 88150);
/* harmony import */ var primeng_api__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! primeng/api */ 5779);
/* harmony import */ var primeng_dialog__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! primeng/dialog */ 86781);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! primeng/button */ 81141);









const _c0 = () => ({
  width: "528px"
});
function ConfiguracaoFormularioAcessoComponent_div_12_span_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "span", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1, "* ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
}
function ConfiguracaoFormularioAcessoComponent_div_12_ng_container_26_small_45_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "small", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1, " Tamanho permitido de 30MB. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
}
function ConfiguracaoFormularioAcessoComponent_div_12_ng_container_26_div_46_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](1, "i", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](2, "span", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "button", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function ConfiguracaoFormularioAcessoComponent_div_12_ng_container_26_div_46_Template_button_click_4_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r5);
      const i_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2).index;
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r3.removeTemplate(i_r3));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](5, "i", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    let tmp_5_0;
    const campo_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", (tmp_5_0 = campo_r6.get("nomeArquivoTemplate")) == null ? null : tmp_5_0.value, " ");
  }
}
function ConfiguracaoFormularioAcessoComponent_div_12_ng_container_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "div", 35)(2, "label", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3, " Tipos de arquivos aceitos (M\u00E1ximo de 30 Mega Bytes) ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "div", 37)(5, "label", 38)(6, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("change", function ConfiguracaoFormularioAcessoComponent_div_12_ng_container_26_Template_input_change_6_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r2);
      const i_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]().index;
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r3.onTipoArquivoChange(i_r3, ".pdf", $event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](7, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](8, ".pdf");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](9, "label", 38)(10, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("change", function ConfiguracaoFormularioAcessoComponent_div_12_ng_container_26_Template_input_change_10_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r2);
      const i_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]().index;
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r3.onTipoArquivoChange(i_r3, ".doc", $event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](11, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](12, ".doc");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](13, "label", 38)(14, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("change", function ConfiguracaoFormularioAcessoComponent_div_12_ng_container_26_Template_input_change_14_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r2);
      const i_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]().index;
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r3.onTipoArquivoChange(i_r3, ".docx", $event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](15, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](16, ".docx");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](17, "label", 38)(18, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("change", function ConfiguracaoFormularioAcessoComponent_div_12_ng_container_26_Template_input_change_18_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r2);
      const i_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]().index;
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r3.onTipoArquivoChange(i_r3, ".xls", $event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](19, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](20, ".xls");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](21, "label", 38)(22, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("change", function ConfiguracaoFormularioAcessoComponent_div_12_ng_container_26_Template_input_change_22_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r2);
      const i_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]().index;
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r3.onTipoArquivoChange(i_r3, ".xlsx", $event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](23, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](24, ".xlsx");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](25, "label", 38)(26, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("change", function ConfiguracaoFormularioAcessoComponent_div_12_ng_container_26_Template_input_change_26_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r2);
      const i_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]().index;
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r3.onTipoArquivoChange(i_r3, ".jpg", $event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](27, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](28, ".jpg");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](29, "label", 38)(30, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("change", function ConfiguracaoFormularioAcessoComponent_div_12_ng_container_26_Template_input_change_30_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r2);
      const i_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]().index;
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r3.onTipoArquivoChange(i_r3, ".png", $event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](31, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](32, ".png");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](33, "hr", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](34, "div", 26)(35, "label", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](36, " Arquivo de Exemplo (Template) ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](37, "span", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](38, " Forne\u00E7a um modelo para o usu\u00E1rio baixar e preencher. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](39, "div", 42)(40, "label", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](41, "i", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](42, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](43, "Carregar Modelo");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](44, "input", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("change", function ConfiguracaoFormularioAcessoComponent_div_12_ng_container_26_Template_input_change_44_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r2);
      const i_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]().index;
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r3.onPickTemplate(i_r3, $event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](45, ConfiguracaoFormularioAcessoComponent_div_12_ng_container_26_small_45_Template, 2, 0, "small", 46)(46, ConfiguracaoFormularioAcessoComponent_div_12_ng_container_26_div_46_Template, 6, 1, "div", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    let tmp_12_0;
    const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    const campo_r6 = ctx_r6.$implicit;
    const i_r3 = ctx_r6.index;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("checked", ctx_r3.hasTipoArquivo(i_r3, ".pdf"));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("checked", ctx_r3.hasTipoArquivo(i_r3, ".doc"));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("checked", ctx_r3.hasTipoArquivo(i_r3, ".docx"));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("checked", ctx_r3.hasTipoArquivo(i_r3, ".xls"));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("checked", ctx_r3.hasTipoArquivo(i_r3, ".xlsx"));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("checked", ctx_r3.hasTipoArquivo(i_r3, ".jpg"));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("checked", ctx_r3.hasTipoArquivo(i_r3, ".png"));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r3.erroTamanhoArquivo[i_r3]);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", (tmp_12_0 = campo_r6.get("nomeArquivoTemplate")) == null ? null : tmp_12_0.value);
  }
}
function ConfiguracaoFormularioAcessoComponent_div_12_ng_container_27_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "div", 54)(2, "div", 20)(3, "label", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](4, " Texto Explicativo ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](5, "input", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](6, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](8, "div", 20)(9, "label", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](10, " M\u00E1ximo de Caracteres ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](11, "input", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    const campo_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵclassProp"]("limite-proximo", (((tmp_4_0 = campo_r6.get("textoExplicativo")) == null ? null : tmp_4_0.value) || "").length >= 130);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", (((tmp_5_0 = campo_r6.get("textoExplicativo")) == null ? null : tmp_5_0.value) || "").length, "/100 ");
  }
}
function ConfiguracaoFormularioAcessoComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 16)(1, "div", 17)(2, "div", 18)(3, "div", 19)(4, "div", 20)(5, "label", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](6, ConfiguracaoFormularioAcessoComponent_div_12_span_6_Template, 2, 0, "span", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](8, "input", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](9, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](11, "div", 20)(12, "label", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](13, " Tipo do Campo ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](14, "p-dropdown", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](15, "div", 26)(16, "label", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](17, " Descri\u00E7\u00E3o / Ajuda (Opcional) ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](18, "input", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](19, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](20);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](21, "div", 26)(22, "label", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](23, "input", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](24, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](25, "Campo Obrigat\u00F3rio?");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](26, ConfiguracaoFormularioAcessoComponent_div_12_ng_container_26_Template, 47, 9, "ng-container", 30)(27, ConfiguracaoFormularioAcessoComponent_div_12_ng_container_27_Template, 12, 3, "ng-container", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](28, "div", 31)(29, "button", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function ConfiguracaoFormularioAcessoComponent_div_12_Template_button_click_29_listener() {
      const i_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1).index;
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r3.excluirItem(i_r3));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](30, "i", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    let tmp_7_0;
    let tmp_8_0;
    let tmp_11_0;
    let tmp_12_0;
    const campo_r6 = ctx.$implicit;
    const i_r3 = ctx.index;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("formGroupName", i_r3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r3.isTipoCampo(campo_r6, "DATA") || ctx_r3.isTipoCampo(campo_r6, "SIM_NAO"));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", ctx_r3.isTipoCampo(campo_r6, "DATA") ? "Data" : "Nome do Campo", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("placeholder", ctx_r3.isTipoCampo(campo_r6, "DATA") || ctx_r3.isTipoCampo(campo_r6, "SIM_NAO") ? "Digite o label do campo" : "Ex.: Documento de Identifica\u00E7\u00E3o");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵclassProp"]("limite-proximo", (((tmp_7_0 = campo_r6.get("nomeCampo")) == null ? null : tmp_7_0.value) || "").length >= 130);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", (((tmp_8_0 = campo_r6.get("nomeCampo")) == null ? null : tmp_8_0.value) || "").length, "/100 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("options", ctx_r3.tipoCampoOptions)("showClear", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵclassProp"]("limite-proximo", (((tmp_11_0 = campo_r6.get("descricao")) == null ? null : tmp_11_0.value) || "").length >= 130);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", (((tmp_12_0 = campo_r6.get("descricao")) == null ? null : tmp_12_0.value) || "").length, "/150 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r3.isTipoCampo(campo_r6, "UPLOAD_ARQUIVO"));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r3.isTipoCampo(campo_r6, "TEXTO_CURTO") || ctx_r3.isTipoCampo(campo_r6, "TEXTO_LONGO"));
  }
}
function ConfiguracaoFormularioAcessoComponent_ng_template_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 57)(1, "span", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "button", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function ConfiguracaoFormularioAcessoComponent_ng_template_14_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r8);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r3.fecharModais());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](4, "img", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r3.dialogConfig.title);
  }
}
function ConfiguracaoFormularioAcessoComponent_p_button_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "p-button", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("onClick", function ConfiguracaoFormularioAcessoComponent_p_button_19_Template_p_button_onClick_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r9);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r3.fecharModais());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("label", ctx_r3.dialogConfig.cancelLabel);
  }
}
class ConfiguracaoFormularioAcessoComponent {
  constructor(fb, controlContainer) {
    this.fb = fb;
    this.controlContainer = controlContainer;
    this.dialogVisible = false;
    this.itemIndexParaExcluir = null;
    this.dialogConfig = {
      title: '',
      message: '',
      confirmLabel: '',
      cancelLabel: '',
      showCancel: false,
      showConfirm: true,
      icon: 'pi pi-info-circle',
      iconColor: '#ed3237'
    };
    this.tipoCampoOptions = [{
      label: 'Upload de Arquivo',
      value: 'UPLOAD_ARQUIVO'
    }, {
      label: 'Texto Curto',
      value: 'TEXTO_CURTO'
    }, {
      label: 'Texto Longo',
      value: 'TEXTO_LONGO'
    }, {
      label: 'Números',
      value: 'NUMERO'
    }, {
      label: 'E-mail',
      value: 'EMAIL'
    }, {
      label: 'Data',
      value: 'DATA'
    }, {
      label: 'Sim ou Não',
      value: 'SIM_NAO'
    }];
    this.MAX_ARQUIVO_BYTES = 30 * 1024 * 1024; // 30 MB
    this.erroTamanhoArquivo = {};
  }
  ngOnInit() {
    if (!this.form.contains('camposSolicitacaoAcesso')) {
      this.form.addControl('camposSolicitacaoAcesso', this.fb.array([]));
    }
  }
  ngOnDestroy() {
    if (this.form.contains('camposSolicitacaoAcesso')) {
      this.form.removeControl('camposSolicitacaoAcesso');
    }
  }
  preencherCampos(camposApi) {
    while (this.campos.length) {
      this.campos.removeAt(0);
    }
    if (!Array.isArray(camposApi) || camposApi.length === 0) {
      return;
    }
    camposApi.forEach(campo => {
      const fg = this.buildCampoForm();
      let tiposAceitos = [];
      if (Array.isArray(campo.tipoArquivoAceito)) {
        tiposAceitos = campo.tipoArquivoAceito.map(s => s.startsWith('.') ? s.toLowerCase() : `.${s.toLowerCase()}`);
      } else if (typeof campo.tipoArquivoAceito === 'string' && campo.tipoArquivoAceito) {
        tiposAceitos = campo.tipoArquivoAceito.split(',').map(s => s.trim()).filter(s => !!s).map(s => s.startsWith('.') ? s.toLowerCase() : `.${s.toLowerCase()}`);
      }
      const urlTemplate = campo.urlDocumento ?? campo.descUrlArquivoTemplate ?? campo.urlArquivoTemplate ?? '';
      const nomeTemplate = urlTemplate ? urlTemplate.split('/').pop() ?? '' : '';
      const idCampoFormulario = campo.idCampoFormulario ?? campo.id ?? campo.codigo ?? campo.codCampoFormulario ?? campo.idCampo ?? null;
      const nomeCampo = campo.nomeCampo ?? campo.nome ?? '';
      const tipoCampo = campo.tipoCampo ?? null;
      const descricao = campo.descCampo ?? campo.descricao ?? campo.descTextoExplicativo ?? campo.textoExplicativo ?? nomeCampo ?? '';
      const obrigatorio = campo.indiCampoObrigatorio === 'SIM' || campo.obrigatorio === true;
      fg.patchValue({
        id: idCampoFormulario,
        idCampoFormulario,
        nomeCampo,
        tipoCampo,
        descricao,
        obrigatorio,
        tiposArquivoAceitos: tiposAceitos,
        arquivoTemplate: null,
        nomeArquivoTemplate: nomeTemplate,
        // Guarda a URL completa do S3 para reenviar no payload
        // quando o usuário editar sem trocar o arquivo.
        urlDocumento: urlTemplate,
        textoExplicativo: campo.descTextoExplicativo ?? campo.textoExplicativo ?? '',
        maxCaracteres: campo.numrMaximoCaractere ?? campo.maxCaracteres ?? null,
        nomeCampoOriginal: nomeCampo,
        tipoCampoOriginal: tipoCampo,
        descricaoOriginal: descricao,
        obrigatorioOriginal: obrigatorio,
        tiposArquivoAceitosOriginal: tiposAceitos
      }, {
        emitEvent: false
      });
      this.campos.push(fg);
    });
  }
  get form() {
    return this.controlContainer.control;
  }
  get campos() {
    return this.form.get('camposSolicitacaoAcesso');
  }
  addCampo() {
    this.campos.push(this.buildCampoForm());
  }
  buildCampoForm() {
    const fg = this.fb.group({
      id: [null],
      idCampoFormulario: [null],
      nomeCampo: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_0__.Validators.required],
      tipoCampo: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.Validators.required],
      descricao: [''],
      obrigatorio: [false],
      nomeCampoOriginal: [''],
      tipoCampoOriginal: [null],
      descricaoOriginal: [''],
      obrigatorioOriginal: [false],
      tiposArquivoAceitosOriginal: [[]],
      tiposArquivoAceitos: [[]],
      arquivoTemplate: [null],
      nomeArquivoTemplate: [''],
      textoExplicativo: [''],
      maxCaracteres: [null],
      // URL completa do arquivo template já salvo no S3.
      // Preenchido na edição via preencherCampos; usado no payload quando
      // não há novo arquivo sendo feito upload.
      urlDocumento: ['']
    });
    fg.get('tipoCampo')?.valueChanges.subscribe(tipo => {
      fg.patchValue({
        tiposArquivoAceitos: [],
        arquivoTemplate: null,
        nomeArquivoTemplate: '',
        urlDocumento: '',
        textoExplicativo: '',
        maxCaracteres: null
      }, {
        emitEvent: false
      });
      fg.get('tipoCampo')?.markAsDirty();
      fg.get('tipoCampo')?.updateValueAndValidity({
        emitEvent: false
      });
    });
    return fg;
  }
  isTipoCampo(campo, tipo) {
    return campo?.get('tipoCampo')?.value === tipo;
  }
  hasTipoArquivo(index, extensao) {
    const fg = this.campos.at(index);
    const tiposAceitos = fg.get('tiposArquivoAceitos')?.value || [];
    return tiposAceitos.includes(extensao);
  }
  onTipoArquivoChange(index, extensao, event) {
    const isChecked = event.target.checked;
    const fg = this.campos.at(index);
    const controle = fg.get('tiposArquivoAceitos');
    let tiposAceitos = controle?.value || [];
    if (isChecked) {
      tiposAceitos.push(extensao);
    } else {
      tiposAceitos = tiposAceitos.filter(tipo => tipo !== extensao);
    }
    controle?.setValue(tiposAceitos);
  }
  verificarTamanhoArquivo(file) {
    return file != null && file.size > this.MAX_ARQUIVO_BYTES;
  }
  onPickTemplate(index, event) {
    const input = event.target;
    const file = input.files?.[0] ?? null;
    if (this.verificarTamanhoArquivo(file)) {
      this.erroTamanhoArquivo = {
        ...this.erroTamanhoArquivo,
        [index]: true
      };
      input.value = '';
      return;
    }
    this.erroTamanhoArquivo = {
      ...this.erroTamanhoArquivo,
      [index]: false
    };
    const fg = this.campos.at(index);
    fg.patchValue({
      arquivoTemplate: file,
      nomeArquivoTemplate: file?.name ?? ''
    });
    input.value = '';
  }
  removeTemplate(index) {
    const fg = this.campos.at(index);
    fg.patchValue({
      arquivoTemplate: null,
      nomeArquivoTemplate: '',
      urlDocumento: ''
    });
    this.erroTamanhoArquivo = {
      ...this.erroTamanhoArquivo,
      [index]: false
    };
  }
  excluirItem(index) {
    this.itemIndexParaExcluir = index;
    this.dialogConfig = {
      title: 'Deseja Excluir o Campo?',
      message: 'Tem certeza que deseja excluir este campo da configuração de acesso?',
      confirmLabel: 'Sim, excluir',
      cancelLabel: 'Cancelar',
      showCancel: true,
      showConfirm: true,
      icon: 'pi pi-info-circle',
      iconColor: '#ed3237'
    };
    this.dialogVisible = true;
  }
  onDialogConfirm() {
    if (this.itemIndexParaExcluir !== null) {
      this.campos.removeAt(this.itemIndexParaExcluir);
    }
    this.fecharModais();
  }
  fecharModais() {
    this.dialogVisible = false;
    this.itemIndexParaExcluir = null;
  }
  static {
    this.ɵfac = function ConfiguracaoFormularioAcessoComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ConfiguracaoFormularioAcessoComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_0__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_0__.ControlContainer));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
      type: ConfiguracaoFormularioAcessoComponent,
      selectors: [["app-configuracao-formulario-acesso"]],
      standalone: false,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵProvidersFeature"]([], [{
        provide: _angular_forms__WEBPACK_IMPORTED_MODULE_0__.ControlContainer,
        useExisting: _angular_forms__WEBPACK_IMPORTED_MODULE_0__.FormGroupDirective
      }])],
      decls: 21,
      vars: 13,
      consts: [[1, "cfg"], [1, "cfg__head"], [1, "cfg__text"], [1, "cfg__title"], [1, "cfg__subtitle"], ["type", "button", 1, "cfg__add", 3, "click"], [1, "cfg__plus"], ["formArrayName", "camposSolicitacaoAcesso", 1, "cfg__list"], ["class", "field-card", 3, "formGroupName", 4, "ngFor", "ngForOf"], ["styleClass", "custom-delete-dialog", 3, "visibleChange", "visible", "modal", "closable", "draggable", "resizable", "baseZIndex"], ["pTemplate", "header"], [1, "delete-dialog-content"], [1, "delete-message"], [1, "delete-actions"], ["styleClass", "btn-cancelar", 3, "label", "onClick", 4, "ngIf"], ["styleClass", "btn-confirmar-verde", 3, "onClick", "label"], [1, "field-card", 3, "formGroupName"], [1, "field-card__main"], [1, "field-card__content"], [1, "field-grid", 2, "grid-template-columns", "1fr 260px", "align-items", "flex-start"], [1, "form-field"], [1, "form-label"], ["class", "req", 4, "ngIf"], ["pInputText", "", "type", "text", "aria-label", "input", "formControlName", "nomeCampo", "maxlength", "100", 1, "form-input", 3, "placeholder"], [1, "contador-caracteres"], ["formControlName", "tipoCampo", "optionLabel", "label", "optionValue", "value", "placeholder", "Selecione", "styleClass", "w-full", "appendTo", "body", 3, "options", "showClear"], [1, "form-field", "field--full"], ["pInputText", "", "type", "text", "placeholder", "Texto de apoio exibido abaixo do campo", "formControlName", "descricao", "maxlength", "150", 1, "form-input"], [1, "chk", "chk--switch"], ["type", "checkbox", "formControlName", "obrigatorio"], [4, "ngIf"], [1, "field-card__actions", 2, "margin-top", "2.6rem"], ["type", "button", "title", "Remover", 1, "icon-btn", 3, "click"], [1, "pi", "pi-trash", 2, "font-size", "1.8rem", "color", "#e53935"], [1, "req"], [1, "form-field", "field--full", 2, "margin-top", "1rem"], [1, "form-label", 2, "margin-bottom", "0.8rem"], [1, "checkbox-list", 2, "display", "flex", "gap", "1.6rem", "flex-wrap", "wrap"], [1, "chk"], ["type", "checkbox", 3, "change", "checked"], [2, "width", "100%", "border", "none", "border-top", "1px solid #e5e7eb", "margin", "2rem 0"], [2, "font-size", "1.3rem", "color", "#8c9aab", "margin-top", "0.2rem", "margin-bottom", "1.6rem"], [1, "upload-row", 2, "display", "flex", "gap", "1.6rem", "align-items", "center"], [1, "upload-btn-dashed"], [1, "pi", "pi-upload"], ["type", "file", "hidden", "", 3, "change"], ["class", "erro-tamanho-arquivo", 4, "ngIf"], ["class", "file-pill", "style", "\n                                        display: flex;\n                                        align-items: center;\n                                        background: #f8fafc;\n                                        padding: 0.8rem 1.2rem;\n                                        border-radius: 6px;\n                                        border: 1px solid #e5e7eb;\n                                    ", 4, "ngIf"], [1, "erro-tamanho-arquivo"], [1, "file-pill", 2, "display", "flex", "align-items", "center", "background", "#f8fafc", "padding", "0.8rem 1.2rem", "border-radius", "6px", "border", "1px solid #e5e7eb"], [1, "pi", "pi-file", 2, "margin-right", "0.8rem", "color", "#8c9aab"], [2, "font-size", "1.4rem", "color", "#333", "margin-right", "1.6rem"], ["type", "button", "aria-label", "Remover arquivo", "title", "Remover", 1, "icon-btn", 2, "width", "28px", "height", "28px", 3, "click"], [1, "pi", "pi-trash", 2, "font-size", "1.4rem", "color", "#e53935"], [2, "display", "grid", "grid-template-columns", "1fr 1fr", "gap", "2.4rem"], ["pInputText", "", "type", "text", "placeholder", "Texto de exemplo dentro do campo", "formControlName", "textoExplicativo", "maxlength", "100", 1, "form-input"], ["pInputText", "", "type", "number", "min", "1", "placeholder", "Opcional", "formControlName", "maxCaracteres", 1, "form-input"], [1, "custom-header"], [1, "delete-title"], ["type", "button", 1, "custom-close-btn", 3, "click"], ["src", "assets/images/close.svg", "alt", "Fechar"], ["styleClass", "btn-cancelar", 3, "onClick", "label"]],
      template: function ConfiguracaoFormularioAcessoComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](4, "Configura\u00E7\u00E3o do Formul\u00E1rio de Acesso");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](5, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](6, " Defina os campos que o usu\u00E1rio dever\u00E1 preencher para solicitar acesso a este conjunto de dados. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](7, "button", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function ConfiguracaoFormularioAcessoComponent_Template_button_click_7_listener() {
            return ctx.addCampo();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](8, "span", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](9, "+");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](10, " Adicionar Campo ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](11, "div", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](12, ConfiguracaoFormularioAcessoComponent_div_12_Template, 31, 14, "div", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](13, "p-dialog", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayListener"]("visibleChange", function ConfiguracaoFormularioAcessoComponent_Template_p_dialog_visibleChange_13_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayBindingSet"](ctx.dialogVisible, $event) || (ctx.dialogVisible = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](14, ConfiguracaoFormularioAcessoComponent_ng_template_14_Template, 5, 1, "ng-template", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](15, "div", 11)(16, "p", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](17);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](18, "div", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](19, ConfiguracaoFormularioAcessoComponent_p_button_19_Template, 1, 1, "p-button", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](20, "p-button", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("onClick", function ConfiguracaoFormularioAcessoComponent_Template_p_button_onClick_20_listener() {
            return ctx.onDialogConfirm();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](12);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngForOf", ctx.campos.controls);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵstyleMap"](_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpureFunction0"](12, _c0));
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtwoWayProperty"]("visible", ctx.dialogVisible);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("modal", true)("closable", false)("draggable", false)("resizable", false)("baseZIndex", 11000);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", ctx.dialogConfig.message, " ");
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.dialogConfig.showCancel);
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("label", ctx.dialogConfig.confirmLabel);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_2__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.NumberValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.CheckboxControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.MaxLengthValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.MinValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.FormControlName, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.FormGroupName, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.FormArrayName, primeng_inputtext__WEBPACK_IMPORTED_MODULE_3__.InputText, primeng_dropdown__WEBPACK_IMPORTED_MODULE_4__.Dropdown, primeng_api__WEBPACK_IMPORTED_MODULE_5__.PrimeTemplate, primeng_dialog__WEBPACK_IMPORTED_MODULE_6__.Dialog, primeng_button__WEBPACK_IMPORTED_MODULE_7__.Button],
      styles: ["@charset \"UTF-8\";\n*[_ngcontent-%COMP%], \n*[_ngcontent-%COMP%]::before, \n*[_ngcontent-%COMP%]::after {\n  box-sizing: border-box;\n}\n\n.cfg[_ngcontent-%COMP%] {\n  background: #fff;\n  border: 1px solid #e5e7eb;\n  border-radius: 10px;\n  padding: 22px;\n  margin-bottom: 2rem;\n}\n\n.cfg__head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 2.4rem;\n  margin-bottom: 2.4rem;\n}\n\n.cfg__text[_ngcontent-%COMP%] {\n  flex: 1;\n  padding-right: 2rem;\n}\n\n.cfg__title[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  font-weight: 600;\n  color: #333;\n  margin-bottom: 0.6rem;\n}\n\n.cfg__subtitle[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  color: #666;\n  line-height: 1.5;\n  margin: 0;\n}\n\n.cfg__add[_ngcontent-%COMP%] {\n  background: #038e57;\n  color: #fff;\n  border: 0;\n  height: 44px;\n  padding: 0 2.4rem;\n  border-radius: 0.6rem;\n  font-weight: 500;\n  font-size: 1.4rem;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.8rem;\n  box-shadow: 0 4px 12px rgba(3, 142, 87, 0.15);\n  white-space: nowrap;\n  flex-shrink: 0;\n  transition: background-color 0.2s, transform 0.1s;\n}\n.cfg__add[_ngcontent-%COMP%]:hover {\n  background: rgb(2.4724137931, 117.0275862069, 71.7);\n  transform: translateY(-1px);\n}\n\n.cfg__plus[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  font-weight: 400;\n  line-height: 0;\n  position: relative;\n  top: -1px;\n}\n\n.cfg__list[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 16px;\n}\n\n.field-card[_ngcontent-%COMP%] {\n  display: flex;\n  border: 1px solid #d9d9d9;\n  border-radius: 10px;\n  background: #fff;\n  position: relative;\n}\n.field-card[_ngcontent-%COMP%]::before {\n  content: \"\";\n  position: absolute;\n  top: -1px;\n  bottom: -1px;\n  left: -1px;\n  width: 4px;\n  background: #038e57;\n  border-top-left-radius: 10px;\n  border-bottom-left-radius: 10px;\n  opacity: 0;\n  transition: opacity 0.2s ease;\n  pointer-events: none;\n}\n.field-card[_ngcontent-%COMP%]:hover::before, .field-card[_ngcontent-%COMP%]:focus-within::before {\n  opacity: 1;\n}\n\n.field-card__left-bar[_ngcontent-%COMP%] {\n  width: 1px;\n  background: #d9d9d9;\n  flex-shrink: 0;\n  border-top-left-radius: 10px;\n  border-bottom-left-radius: 10px;\n  transition: all 0.2s ease;\n}\n\n.field-card[_ngcontent-%COMP%]:hover   .field-card__left-bar[_ngcontent-%COMP%], \n.field-card[_ngcontent-%COMP%]:focus-within   .field-card__left-bar[_ngcontent-%COMP%] {\n  width: 4px;\n  background: #038e57;\n}\n\n.field-card__main[_ngcontent-%COMP%] {\n  display: flex;\n  flex: 1;\n  padding: 24px;\n  gap: 24px;\n  align-items: flex-start;\n}\n\n.field-card__content[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 1.6rem;\n  min-width: 0;\n}\n\n.field-grid[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 1.6rem;\n}\n\n.field--full[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n}\n\n.form-field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.8rem;\n}\n\n.form-label[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 500;\n  color: #36434d;\n}\n\n.req[_ngcontent-%COMP%] {\n  color: #c0392b;\n  margin-right: 0.2rem;\n}\n\n.form-input[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 4.4rem;\n  padding: 0 1.2rem;\n  border: 0.1rem solid #c5d3de;\n  border-radius: 0.4rem;\n  font-size: 1.4rem;\n  color: #36434d;\n  background: #fff;\n  transition: border-color 0.2s;\n  font-family: inherit;\n}\n.form-input[_ngcontent-%COMP%]::placeholder {\n  color: #8c9aab;\n}\n.form-input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #038e57;\n  box-shadow: 0 0 0 0.2rem rgba(3, 142, 87, 0.12);\n}\n\n.chk[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 1.4rem;\n  color: #4b465c;\n  height: 4.4rem;\n  margin: 0;\n  cursor: pointer;\n  white-space: nowrap;\n}\n.chk[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%] {\n  appearance: none;\n  -webkit-appearance: none;\n  width: 18px;\n  height: 18px;\n  border: 2px solid #cbd5e1;\n  border-radius: 3px;\n  background: #fff;\n  display: inline-grid;\n  place-content: center;\n  margin: 0;\n  cursor: pointer;\n}\n.chk[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%]::after {\n  content: \"\";\n  width: 10px;\n  height: 10px;\n  transform: scale(0);\n  transition: transform 0.12s ease;\n  background: #038e57;\n  border-radius: 2px;\n}\n.chk[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%]:checked {\n  border-color: #038e57;\n}\n.chk[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%]:checked::after {\n  transform: scale(1);\n}\n\n.chk--switch[_ngcontent-%COMP%] {\n  height: auto;\n  min-height: 4.4rem;\n}\n.chk--switch[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%] {\n  appearance: none;\n  -webkit-appearance: none;\n  width: 46px;\n  height: 26px;\n  border-radius: 999px;\n  border: 1px solid #d1d5db;\n  background: #e5e7eb;\n  position: relative;\n  transition: all 0.2s ease;\n  cursor: pointer;\n}\n.chk--switch[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%]::after {\n  content: \"\";\n  position: absolute;\n  top: 2px;\n  left: 2px;\n  width: 20px;\n  height: 20px;\n  border-radius: 50%;\n  background: #fff;\n  transform: none;\n  transition: all 0.2s ease;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.18);\n}\n.chk--switch[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%]:checked {\n  background: #038e57;\n  border-color: #038e57;\n}\n.chk--switch[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%]:checked::after {\n  left: 22px;\n}\n\n.icon-btn[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border: none;\n  background: #fff;\n  cursor: pointer;\n  border-radius: 8px;\n  display: grid;\n  place-items: center;\n  padding: 0;\n}\n.icon-btn[_ngcontent-%COMP%]:hover {\n  background: #fff5f5;\n}\n\n  .p-dropdown {\n  width: 100%;\n  height: 4.4rem;\n  border: 0.1rem solid #c5d3de;\n  border-radius: 0.4rem;\n  background: #fff;\n  transition: border-color 0.2s;\n}\n  .p-dropdown:not(.p-disabled):hover {\n  border-color: #c5d3de;\n}\n  .p-dropdown.p-focus {\n  outline: none;\n  border-color: #038e57;\n  box-shadow: 0 0 0 0.2rem rgba(3, 142, 87, 0.12);\n}\n  .p-dropdown .p-select-label {\n  font-size: 1.4rem;\n  font-weight: 400 !important;\n  color: #36434d;\n  font-family: inherit;\n  padding: 0 1.2rem;\n  line-height: 4.2rem;\n}\n  .p-dropdown .p-select-label.p-placeholder {\n  color: #8c9aab;\n  font-weight: 400 !important;\n}\n  .p-dropdown .p-select-dropdown {\n  width: 3.2rem;\n  color: #36434d;\n}\n\n.upload-btn-dashed[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.8rem;\n  padding: 1.2rem 2.4rem;\n  border: 1px dashed #c5d3de;\n  border-radius: 4px;\n  background-color: transparent;\n  color: #4b465c;\n  font-size: 1.4rem;\n  font-weight: 400;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.upload-btn-dashed[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #36434d;\n  font-size: 1.8rem;\n}\n.upload-btn-dashed[_ngcontent-%COMP%]:hover {\n  border-color: #038e57;\n  color: #038e57;\n  background-color: rgba(3, 142, 87, 0.05);\n}\n.upload-btn-dashed[_ngcontent-%COMP%]:hover   i[_ngcontent-%COMP%] {\n  color: #038e57;\n}\n\n.contador-caracteres[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  margin-top: 4px;\n  font-size: 12px;\n  color: #6b7280;\n}\n\n.contador-caracteres.limite-proximo[_ngcontent-%COMP%] {\n  color: #d97706;\n  font-weight: 600;\n}\n\n\n\n[_nghost-%COMP%]     .custom-delete-dialog .p-dialog-header {\n  padding: 0 !important;\n  border-bottom: 1px solid #d9e2ec !important;\n}\n\n[_nghost-%COMP%]     .custom-delete-dialog .p-dialog-content {\n  padding: 0 !important;\n}\n\n  .custom-delete-dialog .p-dialog-header {\n  padding: 2.4rem 2.4rem 1.6rem 2.4rem !important;\n  border-bottom: 1px solid #e2e8f0 !important;\n  border-radius: 8px 8px 0 0 !important;\n  display: block !important;\n  background: #ffffff !important;\n}\n  .custom-delete-dialog .p-dialog-content {\n  padding: 2.4rem !important;\n  border-radius: 0 0 8px 8px !important;\n  background: #ffffff !important;\n}\n  .custom-delete-dialog .p-dialog {\n  border-radius: 8px !important;\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15) !important;\n}\n\n.custom-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  width: 100%;\n  padding: 28px 32px;\n}\n\n.delete-title[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 700;\n  color: #23272f;\n  line-height: 1.2;\n}\n\n.custom-close-btn[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  cursor: pointer;\n  padding: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: opacity 0.2s;\n}\n.custom-close-btn[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n}\n.custom-close-btn[_ngcontent-%COMP%]:hover {\n  opacity: 0.6;\n}\n\n.delete-dialog-content[_ngcontent-%COMP%] {\n  padding: 28px 36px 32px;\n  min-height: 170px;\n  box-sizing: border-box;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n}\n\n.delete-message[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.8rem;\n  line-height: 1.35;\n  color: #3a4756;\n  max-width: 1100px;\n}\n\n.delete-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 24px;\n  margin-top: 40px;\n}\n\n  p-button.btn-cancelar .p-button, \n  .p-button.btn-cancelar {\n  background: #ffffff !important;\n  border: 1px solid #038e57 !important;\n  color: #038e57 !important;\n  padding: 0 2.4rem !important;\n  height: 40px !important;\n  border-radius: 4px !important;\n  font-size: 1.4rem !important;\n  font-weight: 600 !important;\n  transition: all 0.2s !important;\n}\n  p-button.btn-cancelar .p-button:hover, \n  .p-button.btn-cancelar:hover {\n  background: rgba(3, 142, 87, 0.05) !important;\n}\n\n  p-button.btn-confirmar-verde .p-button, \n  .p-button.btn-confirmar-verde {\n  background: #038e57 !important;\n  border: 1px solid #038e57 !important;\n  color: #ffffff !important;\n  padding: 0 2.4rem !important;\n  height: 40px !important;\n  min-width: 164px !important;\n  border-radius: 4px !important;\n  font-size: 1.4rem !important;\n  font-weight: 600 !important;\n  transition: all 0.2s !important;\n}\n  p-button.btn-confirmar-verde .p-button:hover, \n  .p-button.btn-confirmar-verde:hover {\n  background: rgb(2.4724137931, 117.0275862069, 71.7) !important;\n  border-color: rgb(2.4724137931, 117.0275862069, 71.7) !important;\n}\n\n\n\n@media (max-width: 960px) {\n  .cfg__head[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .cfg__add[_ngcontent-%COMP%] {\n    width: 100%;\n    justify-content: center;\n  }\n  .field-card__main[_ngcontent-%COMP%] {\n    flex-direction: column;\n    padding: 16px;\n    gap: 16px;\n  }\n  .field-card__actions[_ngcontent-%COMP%] {\n    align-self: flex-end;\n    margin-top: 0;\n  }\n  .field-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n@media (max-width: 768px) {\n  .cfg[_ngcontent-%COMP%] {\n    padding: 1.6rem;\n    border-radius: 0.8rem;\n  }\n  .cfg__head[_ngcontent-%COMP%] {\n    gap: 1.6rem;\n  }\n  .cfg__title[_ngcontent-%COMP%] {\n    font-size: 1.8rem;\n  }\n  .cfg__subtitle[_ngcontent-%COMP%] {\n    font-size: 1.3rem;\n  }\n  .field-card__main[_ngcontent-%COMP%] {\n    padding: 1.6rem;\n    gap: 1.6rem;\n  }\n}\n@media (max-width: 480px) {\n  .cfg[_ngcontent-%COMP%] {\n    padding: 1.2rem;\n  }\n  .form-input[_ngcontent-%COMP%] {\n    height: 4.2rem;\n  }\n  .chk[_ngcontent-%COMP%] {\n    font-size: 1.3rem;\n  }\n}\n.erro-tamanho-arquivo[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 0.4rem;\n  color: #dc2626;\n  font-size: 1.2rem;\n  font-weight: 500;\n}"]
    });
  }
}

/***/ },

/***/ 84053
/*!******************************************************************************************************************!*\
  !*** ./src/app/pages/conjunto-de-dados/components/inserir-conj-dados/dados-recursos/dados-recursos.component.ts ***!
  \******************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DadosRecursosComponent: () => (/* binding */ DadosRecursosComponent)
/* harmony export */ });
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 44668);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var src_app_modules_core_services_conjunto_dados_usuario_servico_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/modules/core/services/conjunto-dados/usuario-servico.service */ 46383);
/* harmony import */ var src_app_modules_core_services_conjunto_dados_tipo_dado_recurso_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/modules/core/services/conjunto-dados/tipo-dado-recurso.service */ 85462);
/* harmony import */ var src_app_modules_core_services_conjunto_dados_formato_tecnologia_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/modules/core/services/conjunto-dados/formato-tecnologia.service */ 89163);
/* harmony import */ var src_app_modules_core_services_conjunto_dados_conjunto_dados_regras_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/modules/core/services/conjunto-dados/conjunto-dados-regras-service */ 40253);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 83087);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var primeng_inputtext__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! primeng/inputtext */ 22242);
/* harmony import */ var primeng_dropdown__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! primeng/dropdown */ 88150);
/* harmony import */ var primeng_api__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! primeng/api */ 5779);
/* harmony import */ var primeng_dialog__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! primeng/dialog */ 86781);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! primeng/button */ 81141);















const _c0 = () => ({
  width: "528px"
});
function DadosRecursosComponent_div_13_small_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "small", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, "Refer\u00EAncia de API \u00E9 obrigat\u00F3ria");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function DadosRecursosComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "div", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "div", 19)(3, "div", 20)(4, "div", 21)(5, "label", 22)(6, "span", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](8, " Refer\u00EAncia de API");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](9, "input", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](10, DadosRecursosComponent_div_13_small_10_Template, 2, 0, "small", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("is-invalid", ctx_r0.referenciaApi.touched && !ctx_r0.referenciaApi.value.trim());
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("formControl", ctx_r0.referenciaApi);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.referenciaApi.touched && !ctx_r0.referenciaApi.value.trim());
  }
}
function DadosRecursosComponent_div_14_small_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "small", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, "Nome do recurso \u00E9 obrigat\u00F3rio");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function DadosRecursosComponent_div_14_small_25_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "small", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, "Tipo do conjunto de dados \u00E9 obrigat\u00F3rio");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function DadosRecursosComponent_div_14_label_33_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "label", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "input", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "BI Corporativo");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
}
function DadosRecursosComponent_div_14_small_34_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "small", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, " Formato do dado \u00E9 obrigat\u00F3rio ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function DadosRecursosComponent_div_14_div_35_small_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "small", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, "URL de acesso \u00E9 obrigat\u00F3ria");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function DadosRecursosComponent_div_14_div_35_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 21)(1, "label", 30)(2, "span", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4, " URL de acesso");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](5, "input", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](6, DadosRecursosComponent_div_14_div_35_small_6_Template, 2, 0, "small", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    const fg_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("is-invalid", ((tmp_4_0 = fg_r4.get("url")) == null ? null : tmp_4_0.touched) && !((tmp_4_0 = fg_r4.get("url")) == null ? null : tmp_4_0.value == null ? null : tmp_4_0.value.trim()));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ((tmp_5_0 = fg_r4.get("url")) == null ? null : tmp_5_0.touched) && !((tmp_5_0 = fg_r4.get("url")) == null ? null : tmp_5_0.value == null ? null : tmp_5_0.value.trim()));
  }
}
function DadosRecursosComponent_div_14_ng_container_36_small_27_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "small", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" A descri\u00E7\u00E3o deve ter no m\u00E1ximo ", ctx_r0.MAX_DESCRICAO_RECURSO, " caracteres ");
  }
}
function DadosRecursosComponent_div_14_ng_container_36_small_32_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "small", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, "C\u00F3digo Externo j\u00E1 cadastrado para outro conjunto de dados");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function DadosRecursosComponent_div_14_ng_container_36_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "div", 21)(2, "label", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "Usu\u00E1rio de Servi\u00E7o");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](4, "p-dropdown", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "div", 29)(6, "label", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7, "Data de Expira\u00E7\u00E3o");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](8, "input", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](9, "div", 29)(10, "label", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](11, "ID do Cliente");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](12, "input", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](13, "div", 29)(14, "label", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](15, "Espa\u00E7o de Trabalho");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](16, "input", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](17, "div", 29)(18, "label", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](19, "ID do Relat\u00F3rio");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](20, "input", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](21, "div", 21)(22, "label", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](23, "Descri\u00E7\u00E3o");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](24, "input", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](25, "small", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](26);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](27, DadosRecursosComponent_div_14_ng_container_36_small_27_Template, 2, 1, "small", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](28, "div", 21)(29, "label", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](30, "C\u00F3digo Externo");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](31, "input", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](32, DadosRecursosComponent_div_14_ng_container_36_small_32_Template, 2, 0, "small", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const fg_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("options", ctx_r0.serviceUserOptions)("placeholder", ctx_r0.serviceUserLoading ? "Carregando..." : "Selecione o Usu\u00E1rio de Servi\u00E7o")("loading", ctx_r0.serviceUserLoading)("showClear", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("readonly", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("readonly", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("maxlength", ctx_r0.MAX_DESCRICAO_RECURSO);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("limite-proximo", ctx_r0.getDescricaoLength(fg_r4) >= 130)("limite-atingido", ctx_r0.getDescricaoLength(fg_r4) >= ctx_r0.MAX_DESCRICAO_RECURSO);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate2"](" ", ctx_r0.getDescricaoLength(fg_r4), "/", ctx_r0.MAX_DESCRICAO_RECURSO, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.hasError(fg_r4, "description", "maxlength"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("is-invalid", ctx_r0.hasError(fg_r4, "externalCode", "uniqueCode"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.hasError(fg_r4, "externalCode", "uniqueCode"));
  }
}
function DadosRecursosComponent_div_14_ng_container_37_small_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "small", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" A descri\u00E7\u00E3o deve ter no m\u00E1ximo ", ctx_r0.MAX_DESCRICAO_RECURSO, " caracteres ");
  }
}
function DadosRecursosComponent_div_14_ng_container_37_ng_container_8_div_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "i", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "span", 67);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "Arquivo salvo no servidor");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "button", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function DadosRecursosComponent_div_14_ng_container_37_ng_container_8_div_10_Template_button_click_4_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r6);
      const i_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3).index;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.removeFile(i_r3));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](5, "i", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
}
function DadosRecursosComponent_div_14_ng_container_37_ng_container_8_div_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "i", 71);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "span", 67);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "button", 72);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function DadosRecursosComponent_div_14_ng_container_37_ng_container_8_div_11_Template_button_click_4_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r7);
      const i_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3).index;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.removeFile(i_r3));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "svg", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](6, "path", 74);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    let tmp_6_0;
    const fg_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"]((tmp_6_0 = fg_r4.get("fileName")) == null ? null : tmp_6_0.value);
  }
}
function DadosRecursosComponent_div_14_ng_container_37_ng_container_8_small_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "small", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, "Tamanho permitido de 30MB");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function DadosRecursosComponent_div_14_ng_container_37_ng_container_8_small_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "small", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, " A URL informada n\u00E3o est\u00E1 no formato esperado. Verifique o endere\u00E7o informado para realizar a publica\u00E7\u00E3o. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function DadosRecursosComponent_div_14_ng_container_37_ng_container_8_small_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "small", 75);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, " Informe apenas um dos campos: URL ou Arquivo de Dados. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function DadosRecursosComponent_div_14_ng_container_37_ng_container_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "div", 21)(2, "label", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, " Arquivo de Dados (M\u00E1ximo de 30 Mega Bytes) ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "div", 57)(5, "label", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](6, "i", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](7, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](8, "Carregar Arquivo");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](9, "input", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("change", function DadosRecursosComponent_div_14_ng_container_37_ng_container_8_Template_input_change_9_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r5);
      const i_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).index;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.onPickFile(i_r3, $event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](10, DadosRecursosComponent_div_14_ng_container_37_ng_container_8_div_10_Template, 6, 0, "div", 61)(11, DadosRecursosComponent_div_14_ng_container_37_ng_container_8_div_11_Template, 7, 1, "div", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](12, DadosRecursosComponent_div_14_ng_container_37_ng_container_8_small_12_Template, 2, 0, "small", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](13, "div", 21)(14, "label", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](15, "URL");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](16, "input", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](17, DadosRecursosComponent_div_14_ng_container_37_ng_container_8_small_17_Template, 2, 0, "small", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](18, DadosRecursosComponent_div_14_ng_container_37_ng_container_8_small_18_Template, 2, 0, "small", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    let tmp_6_0;
    let tmp_7_0;
    const ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    const fg_r4 = ctx_r7.$implicit;
    const i_r3 = ctx_r7.index;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("is-invalid-border", ctx_r0.hasError(fg_r4, "file", "maxFileSize") || ctx_r0.hasGroupError(fg_r4, "urlAndFile"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ((tmp_6_0 = fg_r4.get("fileName")) == null ? null : tmp_6_0.value) === "arquivo-salvo" && !((tmp_6_0 = fg_r4.get("file")) == null ? null : tmp_6_0.value));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ((tmp_7_0 = fg_r4.get("fileName")) == null ? null : tmp_7_0.value) && ((tmp_7_0 = fg_r4.get("fileName")) == null ? null : tmp_7_0.value) !== "arquivo-salvo" && !ctx_r0.hasError(fg_r4, "file", "maxFileSize"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.hasError(fg_r4, "file", "maxFileSize"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("is-invalid", ctx_r0.hasGroupError(fg_r4, "urlAndFile") || ctx_r0.isUrlPowerBiInvalida(i_r3));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.isUrlPowerBiInvalida(i_r3));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.hasGroupError(fg_r4, "urlAndFile"));
  }
}
function DadosRecursosComponent_div_14_ng_container_37_small_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "small", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, "C\u00F3digo Externo j\u00E1 cadastrado para outro conjunto de dados");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function DadosRecursosComponent_div_14_ng_container_37_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "div", 21)(2, "label", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "Descri\u00E7\u00E3o");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](4, "input", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "small", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](7, DadosRecursosComponent_div_14_ng_container_37_small_7_Template, 2, 1, "small", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](8, DadosRecursosComponent_div_14_ng_container_37_ng_container_8_Template, 19, 9, "ng-container", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](9, "div", 21)(10, "label", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](11, "C\u00F3digo Externo");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](12, "input", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](13, DadosRecursosComponent_div_14_ng_container_37_small_13_Template, 2, 0, "small", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    const fg_r4 = ctx_r7.$implicit;
    const i_r3 = ctx_r7.index;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("maxlength", ctx_r0.MAX_DESCRICAO_RECURSO);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("limite-proximo", ctx_r0.getDescricaoLength(fg_r4) >= 130)("limite-atingido", ctx_r0.getDescricaoLength(fg_r4) >= ctx_r0.MAX_DESCRICAO_RECURSO);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate2"](" ", ctx_r0.getDescricaoLength(fg_r4), "/", ctx_r0.MAX_DESCRICAO_RECURSO, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.hasError(fg_r4, "description", "maxlength"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx_r0.pedeEnderecoApi(i_r3));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("is-invalid", ctx_r0.hasError(fg_r4, "externalCode", "uniqueCode"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.hasError(fg_r4, "externalCode", "uniqueCode"));
  }
}
function DadosRecursosComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "div", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "div", 19)(3, "div", 20)(4, "div", 28)(5, "div", 29)(6, "label", 30)(7, "span", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](8, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](9, " Nome ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](10, "input", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](11, DadosRecursosComponent_div_14_small_11_Template, 2, 0, "small", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](12, "div", 32)(13, "label", 33)(14, "input", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("change", function DadosRecursosComponent_div_14_Template_input_change_14_listener($event) {
      const i_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r2).index;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.setMainItem(i_r3, $event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](15, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](16, "Esse \u00E9 o dado Principal");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](17, "div", 35)(18, "div", 36)(19, "div", 37)(20, "label", 30)(21, "span", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](22, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](23, " Tipo de Dados / Recursos ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](24, "p-dropdown", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](25, DadosRecursosComponent_div_14_small_25_Template, 2, 0, "small", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](26, "div", 39)(27, "label", 30)(28, "span", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](29, "*");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](30, " Formato do Dado ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](31, "div", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](32, "p-dropdown", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](33, DadosRecursosComponent_div_14_label_33_Template, 4, 0, "label", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](34, DadosRecursosComponent_div_14_small_34_Template, 2, 0, "small", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](35, DadosRecursosComponent_div_14_div_35_Template, 7, 3, "div", 43)(36, DadosRecursosComponent_div_14_ng_container_36_Template, 33, 17, "ng-container", 44)(37, DadosRecursosComponent_div_14_ng_container_37_Template, 14, 12, "ng-container", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](38, "button", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](39, "async");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function DadosRecursosComponent_div_14_Template_button_click_38_listener() {
      const i_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r2).index;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.excluirItem(i_r3));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](40, "i", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    let tmp_3_0;
    let tmp_17_0;
    const fg_r4 = ctx.$implicit;
    const i_r3 = ctx.index;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("field-card--principal", (tmp_3_0 = fg_r4.get("isMain")) == null ? null : tmp_3_0.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("formGroup", fg_r4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("is-invalid", ctx_r0.hasError(fg_r4, "name", "required"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.hasError(fg_r4, "name", "required"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("ng-invalid", ctx_r0.hasError(fg_r4, "resourceType", "required"))("ng-dirty", ctx_r0.hasError(fg_r4, "resourceType", "required"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("options", ctx_r0.resourceTypeOptions)("placeholder", ctx_r0.resourceTypeLoading ? "Carregando..." : "Selecione")("loading", ctx_r0.resourceTypeLoading)("showClear", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.hasError(fg_r4, "resourceType", "required"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("options", ctx_r0.getFormatoOpcoes(i_r3))("placeholder", ctx_r0.isFormatoLoading(i_r3) ? "Carregando..." : "Selecione")("loading", ctx_r0.isFormatoLoading(i_r3))("disabled", !((tmp_17_0 = fg_r4.get("resourceType")) == null ? null : tmp_17_0.value))("showClear", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.isFormatoBi(i_r3));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.hasError(fg_r4, "dataFormat", "required"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.versao === "a" && ctx_r0.isTipoApi(i_r3));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", fg_r4.get("isCorporateBI").value);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !fg_r4.get("isCorporateBI").value);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("disabled", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](39, 26, ctx_r0.podeEditarRecursos$) !== true);
  }
}
function DadosRecursosComponent_ng_template_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 76)(1, "span", 77);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "button", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function DadosRecursosComponent_ng_template_16_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r9);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.fecharModais());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](4, "img", 79);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r0.dialogConfig.title);
  }
}
function DadosRecursosComponent_p_button_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "p-button", 80);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("onClick", function DadosRecursosComponent_p_button_21_Template_p_button_onClick_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r10);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.fecharModais());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("label", ctx_r0.dialogConfig.cancelLabel);
  }
}
class DadosRecursosComponent {
  constructor(fb, controlContainer, usuarioServicoService, tipoDadoRecursoService, formatoTecnologiaService, regras, route) {
    this.fb = fb;
    this.controlContainer = controlContainer;
    this.usuarioServicoService = usuarioServicoService;
    this.tipoDadoRecursoService = tipoDadoRecursoService;
    this.formatoTecnologiaService = formatoTecnologiaService;
    this.regras = regras;
    this.route = route;
    this.isConjuntoPublicado = false;
    this.statusConjunto = null;
    this.confirmDeleteVisible = false;
    this.warningVisible = false;
    this.itemIndexParaExcluir = null;
    this.resourceTypeOptions = [];
    this.resourceTypeLoading = false;
    this.MAX_DESCRICAO_RECURSO = 150;
    this.limiteDescricao = this.MAX_DESCRICAO_RECURSO;
    this.dataFormatOptions = [{
      value: 'POWER_BI',
      label: 'Power BI'
    }, {
      value: 'CSV',
      label: 'CSV'
    }, {
      value: 'XLSX',
      label: 'Excel'
    }, {
      value: 'PDF',
      label: 'PDF'
    }];
    this.formatoOpcoesPorItem = new Map();
    this.formatoLoadingPorItem = new Map();
    this.serviceUserOptions = [];
    this.serviceUserLoading = false;
    this.serviceUserMap = new Map();
    /** Teste de usabilidade: /inserir/A ou /inserir/B. Nulo = formulário atual. */
    this.versao = null;
    /** Versão B: um único campo para todos os recursos do tipo API. */
    this.referenciaApi = new _angular_forms__WEBPACK_IMPORTED_MODULE_0__.FormControl('', {
      nonNullable: true
    });
    this.dialogVisible = false;
    this.dialogMode = null;
    this.dialogConfig = {
      title: '',
      message: '',
      confirmLabel: '',
      cancelLabel: '',
      showCancel: false,
      showConfirm: true,
      icon: 'pi pi-info-circle',
      iconColor: '#ed3237'
    };
  }
  ngOnChanges(changes) {
    if (changes.statusConjunto) {
      const status = this.statusConjunto ?? '';
      this.podeEditarRecursos$ = this.regras.podeAcessarDadosERecursos(status).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_1__.shareReplay)({
        bufferSize: 1,
        refCount: true
      }));
    }
  }
  ngOnInit() {
    this.route.paramMap.subscribe(parametros => {
      const versao = parametros.get('versao')?.toLowerCase();
      this.versao = versao === 'a' || versao === 'b' ? versao : null;
    });
    this.referenciaApi.valueChanges.subscribe(endereco => {
      this.items?.controls.forEach((fg, i) => {
        if (this.isTipoApi(i)) {
          fg.get('url')?.setValue(endereco);
        }
      });
    });
    this.carregarUsuariosServico();
    this.carregarTiposDadoRecurso();
    const status = this.statusConjunto ?? '';
    this.podeEditarRecursos$ = this.regras.podeAcessarDadosERecursos(status).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_1__.shareReplay)({
      bufferSize: 1,
      refCount: true
    }));
    if (!this.form.contains('items')) {
      this.form.addControl('items', this.fb.array([], this.requireMainValidator()));
    } else {
      const itemsArray = this.form.get('items');
      itemsArray.addValidators(this.requireMainValidator());
      itemsArray.updateValueAndValidity();
    }
  }
  carregarUsuariosServico() {
    this.serviceUserLoading = true;
    this.usuarioServicoService.listarComoOpcoes().subscribe({
      next: opcoes => {
        this.serviceUserOptions = opcoes.map(opt => ({
          value: opt.code,
          label: opt.name
        }));
        opcoes.forEach(opt => {
          this.serviceUserMap.set(opt.code, {
            clientId: opt.clientId,
            expirationDate: opt.dataExpiracao
          });
        });
        this.serviceUserLoading = false;
      },
      error: () => {
        this.serviceUserLoading = false;
      }
    });
  }
  carregarTiposDadoRecurso() {
    this.resourceTypeLoading = true;
    this.tipoDadoRecursoService.listar().subscribe({
      next: tipos => {
        this.resourceTypeOptions = tipos.map(t => ({
          value: t.id,
          label: t.nome
        }));
        this.resourceTypeLoading = false;
      },
      error: () => {
        this.resourceTypeLoading = false;
      }
    });
  }
  carregarFormatosPorTipo(idTipo, itemIndex) {
    const dataFormatCtrl = this.items.at(itemIndex)?.get('dataFormat');
    dataFormatCtrl?.setValue(null, {
      emitEvent: false
    });
    dataFormatCtrl?.markAsPristine();
    dataFormatCtrl?.markAsUntouched();
    this.carregarFormatosPorTipoEDefinir(idTipo, itemIndex, null);
  }
  fgAt(itemIndex) {
    return this.items.at(itemIndex);
  }
  carregarFormatosPorTipoEDefinir(idTipo, itemIndex, idFormatoParaDefinir) {
    const fg = this.fgAt(itemIndex);
    this.formatoLoadingPorItem.set(fg, true);
    this.formatoOpcoesPorItem.set(fg, []);
    this.formatoTecnologiaService.listarPorTipoComoOpcoes(idTipo).subscribe({
      next: opcoes => {
        this.formatoOpcoesPorItem.set(fg, opcoes);
        this.formatoLoadingPorItem.set(fg, false);
        if (idFormatoParaDefinir != null) {
          fg.get('dataFormat')?.setValue(idFormatoParaDefinir, {
            emitEvent: false
          });
        }
      },
      error: () => {
        this.formatoLoadingPorItem.set(fg, false);
      }
    });
  }
  get form() {
    return this.controlContainer.control;
  }
  get items() {
    return this.form.get('items');
  }
  getFormatoOpcoes(index) {
    const fg = this.items.at(index);
    return this.formatoOpcoesPorItem.get(fg) ?? [];
  }
  isFormatoLoading(index) {
    const fg = this.items.at(index);
    return this.formatoLoadingPorItem.get(fg) ?? false;
  }
  hasError(fg, controlName, errorName) {
    const control = fg.get(controlName);
    return !!(control?.errors?.[errorName] && (control.dirty || control.touched));
  }
  hasGroupError(fg, errorName) {
    return !!(fg.errors?.[errorName] && (fg.dirty || fg.touched));
  }
  removeFile(index) {
    const fg = this.items.at(index);
    fg.patchValue({
      file: null,
      fileName: ''
    });
    fg.get('file')?.markAsTouched();
    fg.get('url')?.markAsTouched();
    fg.updateValueAndValidity();
  }
  requireMainValidator() {
    return formArray => {
      const arr = formArray;
      if (arr.length === 0) {
        return null;
      }
      const hasMain = arr.controls.some(ctrl => ctrl.get('isMain')?.value === true);
      return hasMain ? null : {
        requireMain: true
      };
    };
  }
  urlOrFileValidator(group) {
    const file = group.get('file')?.value;
    const url = group.get('url')?.value;
    if (file && url && url.trim() !== '') {
      return {
        urlAndFile: true
      };
    }
    return null;
  }
  fileSizeValidator(maxSizeMB) {
    return control => {
      const file = control.value;
      if (file && file.size / (1024 * 1024) > maxSizeMB) {
        return {
          maxFileSize: true
        };
      }
      return null;
    };
  }
  uniqueExternalCodeValidator(control) {
    if (!control.value) {
      return null;
    }
    const currentValue = control.value.trim().toLowerCase();
    let occurrences = 0;
    this.items?.controls.forEach(group => {
      const code = group.get('externalCode')?.value;
      if (code && code.trim().toLowerCase() === currentValue) {
        occurrences++;
      }
    });
    return occurrences > 1 ? {
      uniqueCode: true
    } : null;
  }
  buildItemFormGroup(isMain = false) {
    return this.fb.group({
      name: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_0__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.Validators.maxLength(120)]],
      isMain: [isMain],
      resourceType: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.Validators.required],
      dataFormat: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.Validators.required],
      isCorporateBI: [false],
      serviceUser: [null],
      expirationDate: [{
        value: '',
        disabled: true
      }],
      clientId: [{
        value: '',
        disabled: true
      }],
      workspaceId: [''],
      reportId: [''],
      file: [null, [this.fileSizeValidator(30)]],
      fileName: [''],
      url: [''],
      description: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_0__.Validators.maxLength(this.MAX_DESCRICAO_RECURSO)]],
      externalCode: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_0__.Validators.maxLength(20), this.uniqueExternalCodeValidator.bind(this)]]
    }, {
      validators: [this.urlOrFileValidator.bind(this)]
    });
  }
  registrarListenersItem(fg) {
    fg.get('isCorporateBI')?.valueChanges.subscribe(isBI => {
      const expirationCtrl = fg.get('expirationDate');
      const clientIdCtrl = fg.get('clientId');
      if (isBI) {
        fg.patchValue({
          file: null,
          fileName: '',
          url: ''
        }, {
          emitEvent: false
        });
        expirationCtrl?.setValue('', {
          emitEvent: false
        });
        clientIdCtrl?.setValue('', {
          emitEvent: false
        });
        const currentUser = fg.get('serviceUser')?.value;
        if (currentUser) {
          const userData = this.serviceUserMap.get(Number(currentUser));
          if (userData) {
            expirationCtrl?.setValue(userData.expirationDate, {
              emitEvent: false
            });
            clientIdCtrl?.setValue(userData.clientId, {
              emitEvent: false
            });
          }
        }
      } else {
        fg.patchValue({
          serviceUser: null,
          expirationDate: '',
          clientId: '',
          workspaceId: '',
          reportId: ''
        }, {
          emitEvent: false
        });
      }
    });
    fg.get('serviceUser')?.valueChanges.subscribe(idUsuario => {
      const expirationCtrl = fg.get('expirationDate');
      const clientIdCtrl = fg.get('clientId');
      if (!fg.get('isCorporateBI')?.value) {
        expirationCtrl?.setValue('', {
          emitEvent: false
        });
        clientIdCtrl?.setValue('', {
          emitEvent: false
        });
        return;
      }
      if (idUsuario == null) {
        expirationCtrl?.setValue('', {
          emitEvent: false
        });
        clientIdCtrl?.setValue('', {
          emitEvent: false
        });
        return;
      }
      const userData = this.serviceUserMap.get(Number(idUsuario));
      expirationCtrl?.setValue(userData?.expirationDate ?? '', {
        emitEvent: false
      });
      clientIdCtrl?.setValue(userData?.clientId ?? '', {
        emitEvent: false
      });
    });
    fg.get('dataFormat')?.valueChanges.subscribe(formatValue => {
      const indexAtual = this.items.controls.indexOf(fg);
      const opcoesFormato = this.getFormatoOpcoes(indexAtual);
      const option = opcoesFormato.find(item => item.code === formatValue);
      const nomeFormato = (option?.name || '').toLowerCase().trim();
      const isPowerBi = nomeFormato.includes('power bi') || nomeFormato === 'bi';
      const deveMostrarBI = isPowerBi && this.isTipoPainel(indexAtual);
      if (!deveMostrarBI) {
        fg.patchValue({
          isCorporateBI: false,
          serviceUser: null,
          expirationDate: '',
          clientId: '',
          workspaceId: '',
          reportId: ''
        }, {
          emitEvent: false
        });
      }
    });
    fg.get('resourceType')?.valueChanges.subscribe(idTipo => {
      const indexAtual = this.items.controls.indexOf(fg);
      if (this.versao) {
        if (this.isTipoApi(indexAtual)) {
          fg.patchValue({
            file: null,
            fileName: '',
            url: this.versao === 'b' ? this.referenciaApi.value : ''
          }, {
            emitEvent: false
          });
        } else {
          fg.patchValue({
            url: ''
          }, {
            emitEvent: false
          });
        }
        fg.get('url')?.markAsUntouched();
      }
      if (idTipo != null) {
        this.carregarFormatosPorTipo(idTipo, indexAtual);
        // carregarFormatosPorTipo reseta dataFormat com emitEvent:false,
        // portanto o listener de dataFormat não dispara.
        // Limpamos isCorporateBI aqui quando o novo tipo não é Painel.
        if (!this.isTipoPainel(indexAtual)) {
          fg.patchValue({
            isCorporateBI: false,
            serviceUser: null,
            expirationDate: '',
            clientId: '',
            workspaceId: '',
            reportId: ''
          }, {
            emitEvent: false
          });
        }
      } else {
        this.formatoOpcoesPorItem.set(fg, []);
        const ctrl = fg.get('dataFormat');
        ctrl?.setValue(null, {
          emitEvent: false
        });
        ctrl?.markAsPristine();
        ctrl?.markAsUntouched();
        fg.patchValue({
          isCorporateBI: false,
          serviceUser: null,
          expirationDate: '',
          clientId: '',
          workspaceId: '',
          reportId: ''
        }, {
          emitEvent: false
        });
      }
    });
  }
  getDescricaoLength(resource) {
    return String(resource?.get('description')?.value ?? '').length;
  }
  getDescricaoCaracteres(index) {
    const fg = this.items.at(index);
    return this.getDescricaoLength(fg);
  }
  getDescricaoRestantes(index) {
    return Math.max(this.MAX_DESCRICAO_RECURSO - this.getDescricaoCaracteres(index), 0);
  }
  addItem() {
    const isFirstItem = this.items.length === 0;
    const fg = this.buildItemFormGroup(isFirstItem);
    this.items.insert(0, fg);
    this.registrarListenersItem(fg);
  }
  preencherItens(recursos) {
    while (this.items.length) {
      this.items.removeAt(0);
    }
    if (!recursos || recursos.length === 0) {
      return;
    }
    const comApi = recursos.find(r => String(r.tipoDadoRecurso ?? '').toLowerCase() === 'api');
    this.referenciaApi.setValue(comApi?.urlDocumento ?? '', {
      emitEvent: false
    });
    recursos.forEach(recurso => {
      const isMain = recurso.isDadoPrincipal ?? false;
      const fg = this.buildItemFormGroup(isMain);
      this.items.push(fg);
      this.registrarListenersItem(fg);
      const idTipo = recurso.idTipoDadoRecurso ? Number(recurso.idTipoDadoRecurso) : null;
      const idFormato = recurso.idFormato ? Number(recurso.idFormato) : null;
      const idServiceUser = recurso.idUsuarioServico != null ? Number(recurso.idUsuarioServico) : null;
      fg.patchValue({
        name: recurso.nome ?? '',
        isMain,
        isCorporateBI: recurso.isBICorporativo ?? false,
        workspaceId: recurso.workspaceId ?? '',
        reportId: recurso.reportId ?? '',
        description: recurso.descricao ?? '',
        externalCode: recurso.idExterno ?? '',
        url: recurso.urlDocumento ?? '',
        serviceUser: idServiceUser,
        fileName: recurso.tamanhoImagem ? 'arquivo-salvo' : ''
      }, {
        emitEvent: false
      });
      if (idTipo != null) {
        fg.get('resourceType')?.setValue(idTipo, {
          emitEvent: false
        });
        const index = this.items.controls.indexOf(fg);
        this.carregarFormatosPorTipoEDefinir(idTipo, index, idFormato);
      }
      if (recurso.isBICorporativo && idServiceUser != null) {
        const userData = this.serviceUserMap.get(idServiceUser);
        fg.patchValue({
          clientId: recurso.clientId ?? userData?.clientId ?? '',
          expirationDate: recurso.dataExpiracao ?? userData?.expirationDate ?? ''
        }, {
          emitEvent: false
        });
      } else {
        fg.patchValue({
          clientId: recurso.clientId ?? '',
          expirationDate: recurso.dataExpiracao ?? ''
        }, {
          emitEvent: false
        });
      }
    });
  }
  isTipoApi(index) {
    const valor = this.items.at(index)?.get('resourceType')?.value;
    const opcao = this.resourceTypeOptions.find(o => o.value === valor);
    return (opcao?.label ?? '').toLowerCase().trim() === 'api';
  }
  /** Nas versões A e B, o recurso do tipo API usa só o endereço de acesso. */
  pedeEnderecoApi(index) {
    return this.versao !== null && this.isTipoApi(index);
  }
  get temRecursoApi() {
    return this.items.controls.some((_, i) => this.isTipoApi(i));
  }
  isTipoPainel(index) {
    const fg = this.items.at(index);
    const selectedValue = fg.get('resourceType')?.value;
    if (selectedValue == null) {
      return false;
    }
    const option = this.resourceTypeOptions.find(o => o.value === selectedValue);
    return (option?.label ?? '').toLowerCase().trim() === 'painel';
  }
  isFormatoBi(index) {
    if (!this.isTipoPainel(index)) {
      return false;
    }
    const fg = this.items.at(index);
    const selectedValue = fg.get('dataFormat')?.value;
    if (selectedValue == null) {
      return false;
    }
    const opcoesFormato = this.getFormatoOpcoes(index);
    const option = opcoesFormato.find(item => item.code === selectedValue);
    const nomeFormato = (option?.name || '').toLowerCase().trim();
    return nomeFormato.includes('power bi') || nomeFormato === 'bi';
  }
  temUrlPowerBiValidaNaoCorporativa() {
    return this.items.controls.some((_, index) => {
      if (!this.isPowerBiNaoCorporativo(index)) {
        return false;
      }
      const url = (this.items.at(index)?.get('url')?.value || '').trim();
      return /^https?:\/\/app\.powerbi\./i.test(url);
    });
  }
  isPowerBiNaoCorporativo(index) {
    return this.isFormatoBi(index) && !this.items.at(index)?.get('isCorporateBI')?.value;
  }
  isUrlPowerBiInvalida(index) {
    if (!this.isPowerBiNaoCorporativo(index)) {
      return false;
    }
    const url = (this.items.at(index)?.get('url')?.value || '').trim();
    if (!url) {
      return false;
    }
    return !/^https?:\/\/app\.powerbi\./i.test(url);
  }
  todosItensValidos() {
    if (this.items.length === 0) {
      return false;
    }
    const semEndereco = this.items.controls.some((fg, i) => this.pedeEnderecoApi(i) && !String(fg.get('url')?.value ?? '').trim());
    if (semEndereco) {
      this.items.markAllAsTouched();
      this.referenciaApi.markAsTouched();
      return false;
    }
    return this.items.controls.every((ctrl, index) => {
      const fg = ctrl;
      const isBI = fg.get('isCorporateBI')?.value ?? false;
      const nome = (fg.get('name')?.value ?? '').trim();
      const resourceType = fg.get('resourceType')?.value;
      const dataFormat = fg.get('dataFormat')?.value;
      if (!nome || !resourceType || !dataFormat) {
        return false;
      }
      if (isBI && !fg.get('serviceUser')?.value) {
        return false;
      }
      if (this.isUrlPowerBiInvalida(index)) {
        return false;
      }
      return true;
    });
  }
  setMainItem(indexClicked, event) {
    const checkbox = event.target;
    if (!checkbox.checked) {
      event.preventDefault();
      this.items.at(indexClicked).get('isMain')?.setValue(true, {
        emitEvent: false
      });
      return;
    }
    if (checkbox.checked) {
      // Apenas desmarca os demais — sem reordenar o array.
      this.items.controls.forEach((ctrl, i) => {
        if (i !== indexClicked) {
          ctrl.get('isMain')?.setValue(false, {
            emitEvent: false
          });
        }
      });
    }
  }
  onPickFile(index, ev) {
    const input = ev.target;
    const file = input.files?.[0] ?? null;
    const fg = this.items.at(index);
    fg.patchValue({
      file,
      fileName: file?.name ?? ''
    });
    fg.get('file')?.markAsTouched();
    fg.get('url')?.markAsTouched();
    input.value = '';
  }
  abrirDialogConfirmacaoExclusao(index) {
    this.itemIndexParaExcluir = index;
    this.dialogMode = 'confirm-delete';
    this.dialogConfig = {
      title: 'Deseja Excluir Conjunto?',
      message: 'Tem certeza que deseja excluir o conjunto de dados?',
      confirmLabel: 'Sim, estou ciente',
      cancelLabel: 'Cancelar',
      showCancel: true,
      showConfirm: true,
      icon: 'pi pi-info-circle',
      iconColor: '#ed3237'
    };
    this.dialogVisible = true;
  }
  abrirDialogAcaoNaoPermitida() {
    this.dialogMode = 'warning';
    this.dialogConfig = {
      title: 'Ação não permitida',
      message: 'Todo conjunto de dados publicado precisa ter pelo menos um recurso disponível.',
      confirmLabel: 'Entendi',
      cancelLabel: '',
      showCancel: false,
      showConfirm: true,
      icon: 'pi pi-info-circle',
      iconColor: '#ed3237'
    };
    this.dialogVisible = true;
  }
  excluirItem(index) {
    if (this.isConjuntoPublicado && this.items.length <= 1) {
      this.abrirDialogAcaoNaoPermitida();
      return;
    }
    this.abrirDialogConfirmacaoExclusao(index);
  }
  onDialogConfirm() {
    if (this.dialogMode === 'confirm-delete') {
      this.confirmarExclusao();
      return;
    }
    this.fecharModais();
  }
  confirmarExclusao() {
    if (this.itemIndexParaExcluir !== null) {
      const isDeletingMain = this.items.at(this.itemIndexParaExcluir).get('isMain')?.value;
      this.items.removeAt(this.itemIndexParaExcluir);
      if (isDeletingMain && this.items.length > 0) {
        this.items.at(0).get('isMain')?.setValue(true, {
          emitEvent: false
        });
      }
      this.items.controls.forEach(group => {
        group.get('externalCode')?.updateValueAndValidity();
      });
    }
    this.fecharModais();
  }
  fecharModais() {
    this.dialogVisible = false;
    this.dialogMode = null;
    this.itemIndexParaExcluir = null;
  }
  trackByIndex(i) {
    return i;
  }
  static {
    this.ɵfac = function DadosRecursosComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || DadosRecursosComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_0__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_0__.ControlContainer), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](src_app_modules_core_services_conjunto_dados_usuario_servico_service__WEBPACK_IMPORTED_MODULE_3__.UsuarioServicoService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](src_app_modules_core_services_conjunto_dados_tipo_dado_recurso_service__WEBPACK_IMPORTED_MODULE_4__.TipoDadoRecursoService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](src_app_modules_core_services_conjunto_dados_formato_tecnologia_service__WEBPACK_IMPORTED_MODULE_5__.FormatoTecnologiaService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](src_app_modules_core_services_conjunto_dados_conjunto_dados_regras_service__WEBPACK_IMPORTED_MODULE_6__.ConjuntoDadosRegrasService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_7__.ActivatedRoute));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
      type: DadosRecursosComponent,
      selectors: [["app-dados-recursos"]],
      inputs: {
        isConjuntoPublicado: "isConjuntoPublicado",
        statusConjunto: "statusConjunto"
      },
      standalone: false,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵNgOnChangesFeature"]],
      decls: 23,
      vars: 19,
      consts: [[1, "cfg"], [1, "cfg__head"], [1, "cfg__text"], [1, "cfg__title"], [1, "cfg__subtitle"], ["type", "button", 1, "cfg__add", 3, "click", "disabled"], [1, "cfg__plus"], [1, "cfg__list"], ["class", "field-card", 4, "ngIf"], ["class", "field-card", 3, "field-card--principal", "formGroup", 4, "ngFor", "ngForOf", "ngForTrackBy"], ["styleClass", "custom-delete-dialog", 3, "visibleChange", "visible", "modal", "closable", "draggable", "resizable", "baseZIndex"], ["pTemplate", "header"], [1, "delete-dialog-content"], [1, "delete-message"], [1, "delete-actions"], ["styleClass", "btn-cancelar", 3, "label", "onClick", 4, "ngIf"], [3, "onClick", "label", "styleClass"], [1, "field-card"], ["aria-hidden", "true", 1, "field-card__left-bar"], [1, "field-card__main"], [1, "field-card__content"], [1, "form-field", "field--full"], ["for", "referenciaApi", 1, "form-label"], [1, "req"], ["pInputText", "", "id", "referenciaApi", "type", "text", "placeholder", "Digite aqui a URL de acesso", 1, "form-input", 3, "formControl"], ["class", "error-msg", 4, "ngIf"], [1, "error-msg"], [1, "field-card", 3, "formGroup"], [1, "field-grid"], [1, "form-field"], [1, "form-label"], ["pInputText", "", "type", "text", "placeholder", "Ex.: Documento de Identifica\u00E7\u00E3o", "formControlName", "name", 1, "form-input"], [1, "form-field", 2, "justify-content", "flex-end"], [1, "chk"], ["type", "checkbox", "formControlName", "isMain", 3, "change"], [1, "field-card__body"], [1, "tipo-formato-row", "field--full"], [1, "form-field", "tipo-col"], ["formControlName", "resourceType", "optionLabel", "label", "optionValue", "value", "styleClass", "w-full", "appendTo", "body", 3, "options", "placeholder", "loading", "showClear"], [1, "form-field", "formato-col"], [1, "formato-bi-inline"], ["formControlName", "dataFormat", "optionLabel", "name", "optionValue", "code", "styleClass", "w-full", "appendTo", "body", 3, "options", "placeholder", "loading", "disabled", "showClear"], ["class", "chk", 4, "ngIf"], ["class", "form-field field--full", 4, "ngIf"], [4, "ngIf"], ["type", "button", "title", "Remover", 1, "icon-btn", 3, "click", "disabled"], [1, "pi", "pi-trash", 2, "font-size", "1.8rem", "color", "#e53935"], ["type", "checkbox", "formControlName", "isCorporateBI"], ["pInputText", "", "type", "text", "placeholder", "Digite aqui a URL de acesso", "formControlName", "url", 1, "form-input"], ["formControlName", "serviceUser", "optionLabel", "label", "optionValue", "value", "styleClass", "w-full", "appendTo", "body", 3, "options", "placeholder", "loading", "showClear"], ["pInputText", "", "type", "text", "placeholder", "00/00/0000", "formControlName", "expirationDate", "tabindex", "-1", 1, "form-input", "form-input--gray", 3, "readonly"], ["pInputText", "", "type", "text", "aria-label", "ID cliente", "formControlName", "clientId", "tabindex", "-1", 1, "form-input", "form-input--gray", 3, "readonly"], ["pInputText", "", "type", "text", "placeholder", "Digite o ID do Espa\u00E7o de Trabalho", "formControlName", "workspaceId", 1, "form-input"], ["pInputText", "", "type", "text", "placeholder", "Digite o ID do Relat\u00F3rio", "formControlName", "reportId", 1, "form-input"], ["pInputText", "", "type", "text", "placeholder", "Texto de apoio a ser exibido abaixo do dado/recurso", "formControlName", "description", 1, "form-input"], [1, "contador-caracteres"], ["pInputText", "", "type", "text", "placeholder", "Digite o C\u00F3digo Externo", "formControlName", "externalCode", 1, "form-input"], [1, "upload-row"], [1, "upload-btn"], ["aria-hidden", "true", 1, "pi", "pi-upload", 2, "font-size", "1.6rem"], ["type", "file", "hidden", "", 3, "change"], ["class", "file-pill file-pill--salvo", "title", "Arquivo salvo anteriormente no servidor", 4, "ngIf"], ["class", "file-pill", 4, "ngIf"], ["pInputText", "", "type", "text", "placeholder", "Endere\u00E7o / URL", "formControlName", "url", 1, "form-input"], ["class", "error-msg field--full", "style", "margin-top: -1rem", 4, "ngIf"], ["title", "Arquivo salvo anteriormente no servidor", 1, "file-pill", "file-pill--salvo"], ["alt", "", "aria-hidden", "true", 1, "pi", "pi-file"], [1, "file-pill__name"], ["type", "button", "aria-label", "Remover arquivo salvo", "title", "Substituir arquivo", 1, "file-pill__remove", 3, "click"], [1, "pi", "pi-trash", 2, "font-size", "1.6rem", "color", "#5E6C84"], [1, "file-pill"], ["aria-hidden", "true", 1, "pi", "pi-file", "file-pill__icon"], ["type", "button", "aria-label", "Remover arquivo", "title", "Remover", 1, "file-pill__remove", 3, "click"], ["width", "24", "height", "24", "viewBox", "0 0 24 24", "fill", "none", "xmlns", "http://www.w3.org/2000/svg"], ["d", "M18 6L6 18M6 6L18 18", "stroke", "#5E6C84", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], [1, "error-msg", "field--full", 2, "margin-top", "-1rem"], [1, "custom-header"], [1, "delete-title"], ["type", "button", 1, "custom-close-btn", 3, "click"], ["src", "assets/images/close.svg", "alt", "Fechar"], ["styleClass", "btn-cancelar", 3, "onClick", "label"]],
      template: function DadosRecursosComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4, "Configura\u00E7\u00E3o de Dados e Recursos");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](6, " Defina quais os dados e recursos ser\u00E3o disponibilizados para o usu\u00E1rio ");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](7, "button", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](8, "async");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function DadosRecursosComponent_Template_button_click_7_listener() {
            return ctx.addItem();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](9, "span", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](10, "+");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](11, " Adicionar Dados e Recursos ");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](12, "div", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](13, DadosRecursosComponent_div_13_Template, 11, 4, "div", 8)(14, DadosRecursosComponent_div_14_Template, 41, 28, "div", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](15, "p-dialog", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtwoWayListener"]("visibleChange", function DadosRecursosComponent_Template_p_dialog_visibleChange_15_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtwoWayBindingSet"](ctx.dialogVisible, $event) || (ctx.dialogVisible = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](16, DadosRecursosComponent_ng_template_16_Template, 5, 1, "ng-template", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](17, "div", 12)(18, "p", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](19);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](20, "div", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](21, DadosRecursosComponent_p_button_21_Template, 1, 1, "p-button", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](22, "p-button", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("onClick", function DadosRecursosComponent_Template_p_button_onClick_22_listener() {
            return ctx.onDialogConfirm();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("disabled", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](8, 16, ctx.podeEditarRecursos$) !== true);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.versao === "b" && ctx.temRecursoApi);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx.items.controls)("ngForTrackBy", ctx.trackByIndex);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵstyleMap"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpureFunction0"](18, _c0));
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtwoWayProperty"]("visible", ctx.dialogVisible);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("modal", true)("closable", false)("draggable", false)("resizable", false)("baseZIndex", 11000);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", ctx.dialogConfig.message, " ");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.dialogConfig.showCancel);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("label", ctx.dialogConfig.confirmLabel)("styleClass", ctx.dialogMode === "confirm-delete" ? "btn-confirmar-verde" : "btn-confirmar-verde");
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_8__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_8__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.CheckboxControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.FormControlDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.FormControlName, primeng_inputtext__WEBPACK_IMPORTED_MODULE_9__.InputText, primeng_dropdown__WEBPACK_IMPORTED_MODULE_10__.Dropdown, primeng_api__WEBPACK_IMPORTED_MODULE_11__.PrimeTemplate, primeng_dialog__WEBPACK_IMPORTED_MODULE_12__.Dialog, primeng_button__WEBPACK_IMPORTED_MODULE_13__.Button, _angular_common__WEBPACK_IMPORTED_MODULE_8__.AsyncPipe],
      styles: ["@charset \"UTF-8\";\n*[_ngcontent-%COMP%], \n*[_ngcontent-%COMP%]::before, \n*[_ngcontent-%COMP%]::after {\n  box-sizing: border-box;\n}\n\n.cfg[_ngcontent-%COMP%] {\n  background: #fff;\n  border: 1px solid #e5e7eb;\n  border-radius: 10px;\n  padding: 22px;\n  margin-bottom: 2rem;\n}\n\n.cfg__head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 2.4rem;\n  margin-bottom: 2.4rem;\n}\n\n.cfg__text[_ngcontent-%COMP%] {\n  flex: 1;\n  padding-right: 2rem;\n}\n\n.cfg__title[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  font-weight: 600;\n  color: #333;\n  margin-bottom: 0.6rem;\n}\n\n.cfg__subtitle[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  color: #666;\n  line-height: 1.5;\n  margin: 0;\n}\n\n.cfg__add[_ngcontent-%COMP%] {\n  background: #038e57;\n  color: #fff;\n  border: 0;\n  height: 44px;\n  padding: 0 2.4rem;\n  border-radius: 0.6rem;\n  font-weight: 500;\n  font-size: 1.4rem;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.8rem;\n  box-shadow: 0 4px 12px rgba(3, 142, 87, 0.15);\n  white-space: nowrap;\n  flex-shrink: 0;\n  transition: background-color 0.2s, transform 0.1s;\n}\n.cfg__add[_ngcontent-%COMP%]:hover {\n  background: rgb(2.4724137931, 117.0275862069, 71.7);\n  transform: translateY(-1px);\n}\n\n.cfg__plus[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  font-weight: 400;\n  line-height: 0;\n  position: relative;\n  top: -1px;\n}\n\n.cfg__list[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 16px;\n}\n\n.field-card[_ngcontent-%COMP%] {\n  display: flex;\n  border: 2px solid #d9d9d9;\n  border-left: none;\n  border-radius: 10px;\n  background: #fff;\n  overflow: hidden;\n}\n\n.field-card__left-bar[_ngcontent-%COMP%] {\n  width: 4px;\n  background: #d9d9d9;\n  flex-shrink: 0;\n  transition: background-color 0.2s;\n}\n\n.field-card[_ngcontent-%COMP%]:hover   .field-card__left-bar[_ngcontent-%COMP%] {\n  background: #038e57;\n}\n\n.field-card--principal[_ngcontent-%COMP%]   .field-card__left-bar[_ngcontent-%COMP%] {\n  width: 6px;\n}\n\n.field-card__main[_ngcontent-%COMP%] {\n  display: flex;\n  flex: 1;\n  padding: 24px;\n  gap: 24px;\n  align-items: flex-start;\n}\n\n.field-card__content[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 1.6rem;\n  min-width: 0;\n}\n\n.field-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 260px;\n  gap: 1.6rem;\n  align-items: flex-end;\n}\n\n.field-card__body[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 1.6rem;\n  align-items: flex-end;\n}\n\n.row-3[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr 260px;\n  gap: 1.6rem;\n  align-items: flex-end;\n}\n\n.field--full[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n}\n\n.form-field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.8rem;\n}\n\n.form-label[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 500;\n  color: #36434d;\n}\n\n.req[_ngcontent-%COMP%] {\n  color: #c0392b;\n  margin-right: 0.2rem;\n}\n\n.form-input[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 4.4rem; \n\n  padding: 0 1.2rem;\n  border: 0.1rem solid #c5d3de;\n  border-radius: 0.4rem;\n  font-size: 1.4rem;\n  color: #36434d;\n  background: #fff;\n  transition: border-color 0.2s;\n  font-family: inherit;\n}\n.form-input[_ngcontent-%COMP%]::placeholder {\n  color: #8c9aab;\n}\n.form-input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #038e57;\n  box-shadow: 0 0 0 0.2rem rgba(3, 142, 87, 0.12);\n}\n.form-input--gray[_ngcontent-%COMP%] {\n  background-color: #f3f4f6;\n}\n\n.chk[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 1.4rem;\n  color: #4b465c;\n  height: 4.4rem;\n  margin: 0;\n  cursor: pointer;\n  white-space: nowrap;\n}\n.chk[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%] {\n  appearance: none;\n  -webkit-appearance: none;\n  width: 18px;\n  height: 18px;\n  border: 2px solid #cbd5e1;\n  border-radius: 3px;\n  background: #fff;\n  display: inline-grid;\n  place-content: center;\n  margin: 0;\n  cursor: pointer;\n}\n.chk[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%]::after {\n  content: \"\";\n  width: 10px;\n  height: 10px;\n  transform: scale(0);\n  transition: transform 0.12s ease;\n  background: #038e57;\n  border-radius: 2px;\n}\n.chk[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%]:checked {\n  border-color: #038e57;\n}\n.chk[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%]:checked::after {\n  transform: scale(1);\n}\n\n.field-card__actions[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  margin-top: 2.6rem;\n}\n\n.icon-btn[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border: none;\n  background: #fff;\n  cursor: pointer;\n  border-radius: 8px;\n  display: grid;\n  place-items: center;\n  padding: 0;\n}\n.icon-btn[_ngcontent-%COMP%]:hover {\n  background: #fff5f5;\n}\n.icon-btn__icon[_ngcontent-%COMP%] {\n  width: 2rem;\n  display: block;\n}\n\n  .dialog-delete-conjunto .p-dialog-header {\n  padding: 2.4rem 2.4rem 1.6rem 2.4rem !important;\n  border-bottom: 1px solid #e2e8f0 !important;\n  border-radius: 8px 8px 0 0 !important;\n  display: block !important;\n  background: #ffffff !important;\n}\n  .dialog-delete-conjunto .p-dialog-content {\n  padding: 2.4rem !important;\n  border-radius: 0 0 8px 8px !important;\n  background: #ffffff !important;\n}\n  .dialog-delete-conjunto .p-dialog {\n  border-radius: 8px !important;\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15) !important;\n}\n\n.custom-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  width: 100%;\n  padding: 28px 32px;\n}\n\n.delete-title[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 700;\n  color: #23272f;\n  line-height: 1.2;\n}\n\n.custom-close-btn[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  cursor: pointer;\n  padding: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: opacity 0.2s;\n}\n.custom-close-btn[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n}\n.custom-close-btn[_ngcontent-%COMP%]:hover {\n  opacity: 0.6;\n}\n\n.delete-dialog-content[_ngcontent-%COMP%] {\n  padding: 28px 36px 32px;\n  min-height: 170px;\n  box-sizing: border-box;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n}\n\n.delete-message[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.8rem;\n  line-height: 1.35;\n  color: #3a4756;\n  max-width: 1100px;\n}\n\n.delete-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 24px;\n  margin-top: 40px;\n  flex-wrap: nowrap;\n}\n\n  p-button.btn-cancelar .p-button, \n  .p-button.btn-cancelar {\n  background: #ffffff !important;\n  border: 1px solid #038e57 !important;\n  color: #038e57 !important;\n  padding: 0 2.4rem !important;\n  height: 40px !important;\n  border-radius: 4px !important;\n  font-size: 1.4rem !important;\n  font-weight: 600 !important;\n  transition: all 0.2s !important;\n}\n  p-button.btn-cancelar .p-button:hover, \n  .p-button.btn-cancelar:hover {\n  background: rgba(3, 142, 87, 0.05) !important;\n}\n\n  p-button.btn-confirmar-verde .p-button, \n  .p-button.btn-confirmar-verde {\n  background: #038e57 !important;\n  border: 1px solid #038e57 !important;\n  color: #ffffff !important;\n  padding: 0 2.4rem !important;\n  height: 40px !important;\n  min-width: 164px !important;\n  border-radius: 4px !important;\n  font-size: 1.4rem !important;\n  font-weight: 600 !important;\n  transition: all 0.2s !important;\n}\n  p-button.btn-confirmar-verde .p-button:hover, \n  .p-button.btn-confirmar-verde:hover {\n  background: rgb(2.4724137931, 117.0275862069, 71.7) !important;\n  border-color: rgb(2.4724137931, 117.0275862069, 71.7) !important;\n}\n\n.error-msg[_ngcontent-%COMP%] {\n  color: #ea5455;\n  font-size: 1.2rem;\n  font-weight: 500;\n  margin-top: 0.2rem;\n  display: block;\n  animation: _ngcontent-%COMP%_fadeIn 0.3s ease-in-out;\n}\n\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(-4px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.form-input.is-invalid[_ngcontent-%COMP%] {\n  border-color: #ea5455 !important;\n  box-shadow: 0 0 0 0.2rem rgba(234, 84, 85, 0.1) !important;\n}\n\n.upload-btn.is-invalid-border[_ngcontent-%COMP%] {\n  border-color: #ea5455 !important;\n  color: #ea5455 !important;\n  background-color: rgba(234, 84, 85, 0.03);\n}\n.upload-btn.is-invalid-border[_ngcontent-%COMP%]   .upload-btn__icon[_ngcontent-%COMP%] {\n  filter: invert(41%) sepia(85%) saturate(1512%) hue-rotate(326deg) brightness(98%) contrast(92%);\n}\n\n@media (max-width: 960px) {\n  .cfg__head[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .cfg__add[_ngcontent-%COMP%] {\n    width: 100%;\n    justify-content: center;\n  }\n  .field-card__main[_ngcontent-%COMP%] {\n    flex-direction: column;\n    padding: 16px;\n    gap: 16px;\n  }\n  .field-card__actions[_ngcontent-%COMP%] {\n    align-self: flex-end;\n    margin-top: 0;\n  }\n  .field-grid[_ngcontent-%COMP%], \n   .field-card__body[_ngcontent-%COMP%], \n   .row-3[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.upload-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  gap: 1.2rem;\n  width: 100%;\n}\n\n.upload-btn[_ngcontent-%COMP%] {\n  height: 4.4rem;\n  padding: 0 2rem;\n  border: 1.5px dashed #d9d9d9;\n  border-radius: 6px;\n  cursor: pointer;\n  background: #fff;\n  font-size: 1.4rem;\n  color: #646464;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 1rem;\n  transition: all 0.2s;\n  flex-shrink: 0;\n}\n.upload-btn[_ngcontent-%COMP%]:hover {\n  border-color: #038e57;\n  background: #f4fbf8;\n  color: #038e57;\n}\n.upload-btn__icon[_ngcontent-%COMP%] {\n  width: 1.8rem;\n  height: 1.8rem;\n  display: block;\n}\n\n.file-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 1.2rem;\n  padding: 0.8rem 1.6rem 0.8rem 1.2rem;\n  background-color: #ffffff;\n  border: 1px solid #c5d3de;\n  border-radius: 0.6rem;\n  height: 4.4rem;\n  max-width: 100%;\n}\n.file-pill__icon[_ngcontent-%COMP%] {\n  width: 2.4rem;\n  height: 2.4rem;\n  flex-shrink: 0;\n}\n.file-pill__name[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n  color: #36434d;\n  font-weight: 400;\n  max-width: 200px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.file-pill__remove[_ngcontent-%COMP%] {\n  background: transparent !important;\n  border: none !important;\n  box-shadow: none !important;\n  cursor: pointer;\n  padding: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-left: 0.4rem;\n  transition: opacity 0.2s ease, transform 0.1s;\n}\n.file-pill__remove[_ngcontent-%COMP%]:hover {\n  opacity: 0.6;\n  transform: scale(1.05);\n}\n.file-pill__remove[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 2.4rem;\n  height: 2.4rem;\n}\n\n@media (max-width: 768px) {\n  .cfg__text[_ngcontent-%COMP%] {\n    padding-right: 0;\n  }\n}\n@media (max-width: 1400px) {\n  .row-3[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n  .row-3[_ngcontent-%COMP%]    > .form-field[_ngcontent-%COMP%]:nth-child(3) {\n    grid-column: 1/-1;\n    justify-content: flex-start !important;\n  }\n}\n.row-tipo-formato[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 1.6rem;\n  align-items: flex-end;\n}\n\n.formato-bi-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1.2rem;\n}\n.formato-bi-row[_ngcontent-%COMP%]   p-dropdown[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.formato-bi-row[_ngcontent-%COMP%]   .chk[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  white-space: nowrap;\n}\n\n  p-dropdown.ng-dirty.ng-invalid > .p-dropdown, \n  p-dropdown .p-dropdown.p-invalid {\n  border-color: #c0392b;\n}\n  .p-dropdown {\n  width: 100%;\n  height: 4.4rem;\n  border: 0.1rem solid #c5d3de;\n  border-radius: 0.4rem;\n  background: #fff;\n  transition: border-color 0.2s;\n}\n  .p-dropdown:not(.p-disabled):hover {\n  border-color: #c5d3de;\n}\n  .p-dropdown.p-focus {\n  outline: none;\n  border-color: #038e57;\n  box-shadow: 0 0 0 0.2rem rgba(3, 142, 87, 0.12);\n}\n  .p-dropdown .p-select-label {\n  font-size: 1.4rem;\n  font-weight: 400 !important;\n  color: #36434d;\n  font-family: inherit;\n  padding: 0 1.2rem;\n  line-height: 4.2rem;\n}\n  .p-dropdown .p-select-label.p-placeholder {\n  color: #8c9aab;\n  font-weight: 400 !important;\n}\n  .p-dropdown .p-select-dropdown {\n  width: 3.2rem;\n  color: #36434d;\n}\n  .p-dropdown.p-disabled {\n  background: #f3f4f6;\n  opacity: 1;\n}\n  .p-dropdown.p-disabled .p-select-label {\n  color: #8c9aab;\n}\n\n.tipo-formato-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  align-items: flex-start;\n  gap: 1.6rem;\n  flex-wrap: nowrap;\n}\n\n.tipo-col[_ngcontent-%COMP%] {\n  flex: 1 1 0;\n  min-width: 0;\n}\n\n.formato-col[_ngcontent-%COMP%] {\n  flex: 1 1 0;\n  min-width: 0;\n}\n\n.formato-bi-inline[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  gap: 1.2rem;\n  flex-wrap: nowrap;\n}\n.formato-bi-inline[_ngcontent-%COMP%]   p-dropdown[_ngcontent-%COMP%] {\n  flex: 1 1 0;\n  min-width: 0;\n}\n.formato-bi-inline[_ngcontent-%COMP%]     p-dropdown.ng-invalid > .p-dropdown, \n.formato-bi-inline[_ngcontent-%COMP%]     p-dropdown.ng-dirty.ng-invalid > .p-dropdown, \n.formato-bi-inline[_ngcontent-%COMP%]     .p-input-filled p-dropdown.ng-dirty.ng-invalid .p-dropdown {\n  border-color: #c5d3de !important;\n  box-shadow: none !important;\n  background-color: #fff !important;\n  background-image: none !important;\n}\n.formato-bi-inline[_ngcontent-%COMP%]     p-dropdown.ng-invalid > .p-dropdown .p-select-label, \n.formato-bi-inline[_ngcontent-%COMP%]     p-dropdown.ng-dirty.ng-invalid > .p-dropdown .p-select-label, \n.formato-bi-inline[_ngcontent-%COMP%]     .p-input-filled p-dropdown.ng-dirty.ng-invalid .p-dropdown .p-select-label {\n  color: inherit !important;\n}\n.formato-bi-inline[_ngcontent-%COMP%]   .chk[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.6rem;\n  font-size: 1.4rem;\n  color: #36434d;\n  white-space: nowrap;\n  cursor: pointer;\n  -webkit-user-select: none;\n          user-select: none;\n  height: 4.4rem;\n  margin: 0;\n}\n\n@media (max-width: 768px) {\n  .cfg[_ngcontent-%COMP%] {\n    padding: 1.6rem;\n    border-radius: 0.8rem;\n  }\n  .cfg__head[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n    gap: 1.6rem;\n  }\n  .cfg__text[_ngcontent-%COMP%] {\n    padding-right: 0;\n  }\n  .cfg__title[_ngcontent-%COMP%] {\n    font-size: 1.8rem;\n  }\n  .cfg__subtitle[_ngcontent-%COMP%] {\n    font-size: 1.3rem;\n  }\n  .cfg__add[_ngcontent-%COMP%] {\n    width: 100%;\n    justify-content: center;\n    padding: 0 1.6rem;\n  }\n  .field-card[_ngcontent-%COMP%] {\n    flex-direction: row;\n    align-items: stretch;\n  }\n  .field-card__main[_ngcontent-%COMP%] {\n    flex-direction: column;\n    padding: 1.6rem;\n    gap: 1.6rem;\n  }\n  .field-card__content[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .field-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 1.2rem;\n  }\n  .field-card__body[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 1.2rem;\n  }\n  .row-3[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 1.2rem;\n  }\n  .tipo-formato-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    gap: 1.2rem;\n  }\n  .tipo-col[_ngcontent-%COMP%], \n   .formato-col[_ngcontent-%COMP%] {\n    width: 100%;\n    flex: 1 1 100%;\n  }\n  .formato-bi-inline[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n    gap: 1rem;\n  }\n  .formato-bi-inline[_ngcontent-%COMP%]   .chk[_ngcontent-%COMP%] {\n    height: auto;\n    min-height: 2rem;\n    white-space: normal;\n    align-self: flex-start;\n  }\n  .upload-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n    gap: 1rem;\n  }\n  .upload-btn[_ngcontent-%COMP%] {\n    width: 100%;\n    justify-content: center;\n  }\n  .file-pill[_ngcontent-%COMP%] {\n    width: 100%;\n    max-width: 100%;\n  }\n  .file-pill__name[_ngcontent-%COMP%] {\n    max-width: none;\n    flex: 1;\n    min-width: 0;\n  }\n  .icon-btn[_ngcontent-%COMP%] {\n    align-self: flex-start;\n    margin-top: 0.4rem;\n  }\n  .form-label[_ngcontent-%COMP%] {\n    line-height: 1.4;\n  }\n}\n@media (max-width: 480px) {\n  .cfg[_ngcontent-%COMP%] {\n    padding: 1.2rem;\n  }\n  .field-card__main[_ngcontent-%COMP%] {\n    padding: 1.2rem;\n  }\n  .form-input[_ngcontent-%COMP%], \n     .p-dropdown {\n    height: 4.2rem;\n  }\n    .p-dropdown .p-select-label {\n    line-height: 4rem;\n    padding: 0 1rem;\n  }\n  .chk[_ngcontent-%COMP%] {\n    font-size: 1.3rem;\n  }\n  .cfg__title[_ngcontent-%COMP%] {\n    font-size: 1.6rem;\n  }\n  .cfg__subtitle[_ngcontent-%COMP%] {\n    font-size: 1.2rem;\n  }\n}\n[_nghost-%COMP%]     .custom-delete-dialog .p-dialog-header {\n  padding: 0 !important;\n  border-bottom: 1px solid #d9e2ec !important;\n}\n\n[_nghost-%COMP%]     .custom-delete-dialog .p-dialog-content {\n  padding: 0 !important;\n}\n\n.char-counter[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  margin-top: -0.2rem;\n  font-size: 1.2rem;\n  color: #64748b;\n  line-height: 1.4;\n}\n\n.char-counter--warning[_ngcontent-%COMP%] {\n  color: #b45309;\n}\n\n.char-counter--limit[_ngcontent-%COMP%] {\n  color: #c0392b;\n  font-weight: 600;\n}\n\n.contador-caracteres[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  width: 100%;\n  margin-top: 4px;\n  font-size: 12px;\n  color: #6b7280;\n}\n\n.contador-caracteres.limite-proximo[_ngcontent-%COMP%] {\n  color: #d97706;\n  font-weight: 600;\n}"]
    });
  }
}

/***/ },

/***/ 79952
/*!**************************************************************************************************************!*\
  !*** ./src/app/pages/conjunto-de-dados/components/inserir-conj-dados/form-inserir/form-inserir.component.ts ***!
  \**************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FormInserirComponent: () => (/* binding */ FormInserirComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 70980);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 96697);
/* harmony import */ var src_app_shared_utils_tipo_acesso_util__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/shared/utils/tipo-acesso.util */ 10373);
/* harmony import */ var src_app_shared_utilites_string_util__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/shared/utilites/string.util */ 87219);
/* harmony import */ var _dados_recursos_dados_recursos_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../dados-recursos/dados-recursos.component */ 84053);
/* harmony import */ var _configuracao_formulario_acesso_configuracao_formulario_acesso_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../configuracao-formulario-acesso/configuracao-formulario-acesso.component */ 94091);
/* harmony import */ var src_app_modules_core_services_departamento_departamento_service__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! src/app/modules/core/services/departamento/departamento.service */ 9079);
/* harmony import */ var src_app_modules_core_services_conjunto_dados_conjunto_dados_rascunho_service__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! src/app/modules/core/services/conjunto-dados/conjunto-dados-rascunho.service */ 24303);
/* harmony import */ var src_app_modules_core_services_conjunto_dados_conjunto_dados_publicacao_service__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! src/app/modules/core/services/conjunto-dados/conjunto-dados-publicacao.service */ 48351);
/* harmony import */ var src_app_modules_core_services_conjunto_dados_conjunto_dados_regras_service__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! src/app/modules/core/services/conjunto-dados/conjunto-dados-regras-service */ 40253);
/* harmony import */ var src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! src/app/modules/core/services/usuario/usuario.service */ 885);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var primeng_inputtext__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! primeng/inputtext */ 22242);
/* harmony import */ var primeng_textarea__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! primeng/textarea */ 70063);
/* harmony import */ var primeng_dropdown__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! primeng/dropdown */ 88150);
/* harmony import */ var primeng_api__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! primeng/api */ 5779);
/* harmony import */ var primeng_checkbox__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! primeng/checkbox */ 65430);
/* harmony import */ var primeng_radiobutton__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! primeng/radiobutton */ 494);
/* harmony import */ var primeng_editor__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! primeng/editor */ 21142);
/* harmony import */ var primeng_skeleton__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! primeng/skeleton */ 65716);
/* harmony import */ var primeng_tooltip__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! primeng/tooltip */ 38542);


























const _c0 = () => ({
  height: "20rem"
});
const _c1 = () => [1, 2, 3, 4];
function FormInserirComponent_div_0_div_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 45)(1, "div", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](2, "p-skeleton", 47)(3, "p-skeleton", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "div", 49)(5, "div", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](6, "p-skeleton", 31)(7, "p-skeleton", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
  }
}
function FormInserirComponent_div_0_p_skeleton_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "p-skeleton", 51);
  }
}
function FormInserirComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 25)(1, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](2, "p-skeleton", 26)(3, "p-skeleton", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](4, FormInserirComponent_div_0_div_4_Template, 8, 0, "div", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](6, "p-skeleton", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](8, "p-skeleton", 31)(9, "p-skeleton", 32)(10, "p-skeleton", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](12, "p-skeleton", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](13, "div", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](14, FormInserirComponent_div_0_p_skeleton_14_Template, 1, 0, "p-skeleton", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](15, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](16, "p-skeleton", 37)(17, "p-skeleton", 38)(18, "p-skeleton", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](19, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](20, "p-skeleton", 40)(21, "p-skeleton", 41)(22, "p-skeleton", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](23, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](24, "p-skeleton", 43)(25, "p-skeleton", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx_r1.isAdmin);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngForOf", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](2, _c1));
  }
}
function FormInserirComponent_small_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "small", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1, " Campo obrigat\u00F3rio. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
}
function FormInserirComponent_div_9_small_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "small", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1, " Campo obrigat\u00F3rio. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
}
function FormInserirComponent_div_9_small_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "small", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1, " O gestor selecionado n\u00E3o possui \u00F3rg\u00E3o associado. Selecione outro gestor. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
}
function FormInserirComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 53)(1, "div", 54)(2, "p", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "Esta se\u00E7\u00E3o \u00E9 destinada \u00E0 gest\u00E3o administrativa do conjunto de dados.");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "p", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5, "As informa\u00E7\u00F5es de Gestor do Dado e \u00D3rg\u00E3o s\u00E3o utilizadas para controle interno e defini\u00E7\u00E3o de responsabilidades.");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "div", 57)(7, "div", 58)(8, "label", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](9, "Gestor Respons\u00E1vel Pelo Dado");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](10, "p-dropdown", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("onChange", function FormInserirComponent_div_9_Template_p_dropdown_onChange_10_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r1.onGestorSelecionadoUsuario($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](11, FormInserirComponent_div_9_small_11_Template, 2, 0, "small", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](12, "div", 58)(13, "label", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](14, "\u00D3rg\u00E3o");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](15, "input", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](16, FormInserirComponent_div_9_small_16_Template, 2, 0, "small", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassProp"]("ng-invalid", ctx_r1.gestorResponsavelInvalido)("ng-dirty", ctx_r1.gestorResponsavelInvalido);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("options", ctx_r1.gestores)("filter", true)("showClear", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx_r1.gestorResponsavelInvalido);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassProp"]("ng-invalid", ctx_r1.orgaoGestorInvalido)("ng-dirty", ctx_r1.orgaoGestorInvalido);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx_r1.orgaoGestorInvalido);
  }
}
function FormInserirComponent_div_24_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](1, "p-radioButton", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "label", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](4, "i", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const tipo_r4 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("inputId", tipo_r4.value)("value", tipo_r4.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("for", tipo_r4.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", tipo_r4.label, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("pTooltip", tipo_r4.tooltip)("escape", false);
  }
}
function FormInserirComponent_app_configuracao_formulario_acesso_25_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "app-configuracao-formulario-acesso");
  }
}
function FormInserirComponent_ng_template_31_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "span", 66)(1, "select", 67)(2, "option", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "T\u00EDtulo 1");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "option", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5, "T\u00EDtulo 2");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "option", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](7, "T\u00EDtulo 3");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](8, "option", 71);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](9, "Normal");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](10, "select", 72)(11, "select", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](12, "span", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](13, "button", 74)(14, "button", 75)(15, "button", 76)(16, "button", 77);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](17, "span", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](18, "select", 78)(19, "select", 79);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](20, "span", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](21, "button", 80)(22, "button", 81);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](23, "span", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](24, "select", 82);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](25, "span", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](26, "button", 83)(27, "button", 84);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](28, "span", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](29, "button", 85)(30, "button", 86)(31, "button", 87)(32, "button", 88);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](33, "span", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](34, "button", 89)(35, "button", 90);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](36, "span", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](37, "button", 91);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
}
/** Órgão padrão exibido quando o gestor não possui órgão associado. Regra pendente validação (ver Fabrícia). */
const ORGAO_PADRAO_SEM_GESTOR = 'GERÊNCIA DE GESTÃO DA INFORMAÇÃO';
class FormInserirComponent {
  get modoEdicao() {
    return this.rascunhoId !== null && this.rascunhoId > 0;
  }
  get modoEdicaoPublicado() {
    return this.publicacaoId !== null && this.publicacaoId > 0;
  }
  /**
   * Verdadeiro enquanto qualquer endpoint de edição ainda não respondeu.
   * Em modo criação retorna false (o form abre vazio imediatamente).
   */
  get isLoading() {
    const emEdicao = this.modoEdicao || this.modoEdicaoPublicado;
    return emEdicao && (this.orgaosLoading || this.rascunhoLoading || this.gestoresLoading);
  }
  constructor(fb, departamentoService, rascunhoService, publicacaoService, cdr, regrasService, usuarioService) {
    this.fb = fb;
    this.departamentoService = departamentoService;
    this.rascunhoService = rascunhoService;
    this.publicacaoService = publicacaoService;
    this.cdr = cdr;
    this.regrasService = regrasService;
    this.usuarioService = usuarioService;
    this.rascunhoId = null;
    this.publicacaoId = null;
    this.statusAtual = 'rascunho';
    this.orgaoNomeChange = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
    this.dadosRascunhoCarregado = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
    /** Emitido quando o usuário troca o Gestor no dropdown, com o idOrgao do novo gestor. */
    this.gestorOrgaoIdChange = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
    this.tiposAcesso = [{
      label: 'Amplo',
      value: 'AMPLO',
      tooltip: 'Dados públicos, sem restrição de acesso, disponíveis a qualquer cidadão.'
    }, {
      label: 'Institucional',
      value: 'INSTITUCIONAL',
      tooltip: 'Dados restritos aos órgãos da administração pública estadual.'
    }, {
      label: 'Institucional / Dados Pessoais',
      value: 'INSTITUCIONAL_DADOS_PESSOAS',
      tooltip: 'Dados restritos aos órgãos da administração pública estadual que devem atender às exigências da LGPD, como a definição da finalidade de uso.'
    }, {
      label: 'Específico',
      value: 'ESPECIFICO',
      tooltip: 'Dados protegidos por norma específica que os classifica como sigilosos.'
    }];
    this.orgaos = [];
    this.gestores = [];
    this.isAdmin = false;
    this.orgaosLoading = false;
    this.gestoresLoading = false;
    this.rascunhoLoading = false;
    this._orgaosCarregados = false;
    this._gestorOrgaoMap = new Map(); // idUsuarioComplemento → nomeUnidadeAdmCompl
    this._rascunhoCarregado = false;
    this._gestorMantenedorId = null;
    this._gestorOrgaoFallback = null;
    this._nomeGestorPublicado = null;
    this._idGestorPublicado = null;
    /** ID original do gestor carregado da API — usado para detectar alteração antes de salvar. */
    this._gestorOriginalId = null;
    /** Nome do órgão mantenedor original (buscar-detalhes) — referência para detectar mudança de órgão. */
    this._nomeOrgaoMantenedorOriginal = null;
    /** Valor de orgaoGestor definido via siglaOrgaoGestor do rascunho; prevalece sobre o lookup do gestor. */
    this._orgaoGestorRascunho = null;
    this._quillInstance = null;
    this._editorPronto = false;
    this._descricaoPendente = null;
    /** Descrição carregada da API, reservada para reaplicação após o formulário ficar visível. */
    this._descricaoParaAplicar = '';
    this.limiteDescricao = 3800;
    this.limiteCondicoes = 3800;
    this.limiteTitulo = 100;
  }
  ngOnChanges(changes) {
    if (!this._orgaosCarregados) {
      return;
    }
    if (changes.rascunhoId && this.modoEdicao && !this._rascunhoCarregado) {
      this._rascunhoCarregado = true;
      this.carregarRascunho(this.rascunhoId);
    }
    if (changes.publicacaoId && this.modoEdicaoPublicado && !this._rascunhoCarregado) {
      this._rascunhoCarregado = true;
      this.carregarPublicado(this.publicacaoId);
    }
  }
  ngAfterViewChecked() {
    if (this._descricaoParaAplicar && !this.isLoading) {
      const desc = this._descricaoParaAplicar;
      this._descricaoParaAplicar = '';
      setTimeout(() => {
        if (this._quillInstance) {
          this.aplicarDescricaoNoEditor(desc);
        }
      }, 0);
    }
  }
  ngOnInit() {
    this.form = this.fb.group({
      titulo: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_1__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.Validators.maxLength(this.limiteTitulo)]],
      gestorResponsavel: [null],
      orgaoGestor: [{
        value: null,
        disabled: true
      }],
      orgao: [null],
      processoSei: [false],
      codigoUnidadeSei: [{
        value: '',
        disabled: true
      }],
      tipoAcesso: ['AMPLO', _angular_forms__WEBPACK_IMPORTED_MODULE_1__.Validators.required],
      descricao: [''],
      condicoes: ['', [(0,src_app_shared_utilites_string_util__WEBPACK_IMPORTED_MODULE_5__.maxCaracteresComEspeciaisValidator)(this.limiteCondicoes)]]
    });
    // Impede que "condições de uso" passe do limite quando o texto tem
    // caracteres especiais (acento, travessão, emoji…), que contam mais de
    // 1 — ver contarCaracteresComEspeciais().
    this.form.get('condicoes')?.valueChanges.subscribe(v => {
      if (typeof v !== 'string') {
        return;
      }
      if ((0,src_app_shared_utilites_string_util__WEBPACK_IMPORTED_MODULE_5__.contarCaracteresComEspeciais)(v) <= this.limiteCondicoes) {
        return;
      }
      this.form.get('condicoes')?.setValue((0,src_app_shared_utilites_string_util__WEBPACK_IMPORTED_MODULE_5__.limitarTextoComEspeciais)(v, this.limiteCondicoes), {
        emitEvent: false
      });
    });
    this.form.get('orgao')?.valueChanges.subscribe(orgaoId => {
      const orgao = this.orgaos.find(o => o.id === orgaoId);
      this.orgaoNomeChange.emit(orgao?.nome ?? '');
    });
    this.form.get('processoSei')?.valueChanges.subscribe(checked => {
      const seiFld = this.form.get('codigoUnidadeSei');
      if (checked) {
        seiFld?.enable();
      } else {
        seiFld?.disable();
      }
      if (!checked) {
        seiFld?.setValue('');
      }
    });
    this.regrasService.isAdministrador().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_3__.take)(1)).subscribe(admin => {
      this.isAdmin = admin;
      if (admin) {
        this.form.get('gestorResponsavel')?.addValidators(_angular_forms__WEBPACK_IMPORTED_MODULE_1__.Validators.required);
        this.form.get('gestorResponsavel')?.updateValueAndValidity({
          emitEvent: false
        });
        this.carregarGestores();
      }
    });
    this.carregarOrgaos();
  }
  carregarOrgaos() {
    this.orgaosLoading = true;
    this.departamentoService.listarDepartamento().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_3__.take)(1), (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.finalize)(() => this.orgaosLoading = false)).subscribe({
      next: lista => {
        this.orgaos = (lista ?? []).map(d => ({
          id: d.id,
          nome: d.nome,
          sigla: (d.sigla ?? d.siglaOrgao ?? d.siglaUnidadeAdm ?? '').toUpperCase()
        }));
        // Mapa auxiliar: id do gestor → nome do órgão (fonte garantida)
        this._gestorOrgaoMap.clear();
        for (const dep of lista ?? []) {
          for (const r of dep.responsaveisOrgao ?? []) {
            if (!this._gestorOrgaoMap.has(r.idUsuarioComplemento)) {
              this._gestorOrgaoMap.set(r.idUsuarioComplemento, r.nomeUnidadeAdmCompl ?? '');
            }
          }
        }
        this._orgaosCarregados = true;
        if (this.modoEdicaoPublicado && !this._rascunhoCarregado) {
          this._rascunhoCarregado = true;
          this.carregarPublicado(this.publicacaoId);
        } else if (this.modoEdicao && !this._rascunhoCarregado) {
          this._rascunhoCarregado = true;
          this.carregarRascunho(this.rascunhoId);
        }
      },
      error: () => {
        this.orgaos = [];
        this._orgaosCarregados = true;
        if (this.modoEdicaoPublicado && !this._rascunhoCarregado) {
          this._rascunhoCarregado = true;
          this.carregarPublicado(this.publicacaoId);
        } else if (this.modoEdicao && !this._rascunhoCarregado) {
          this._rascunhoCarregado = true;
          this.carregarRascunho(this.rascunhoId);
        }
      }
    });
  }
  /**
   * Garante que o gestor do buscar-detalhes esteja visível no p-dropdown.
   * Quando o gestor já está na lista (carregarGestores formatou com "SIGLA - Nome"),
   * não sobrescreve — a concatenação já está correta.
   * Só injeta entrada sintética quando o gestor não existe na lista.
   */
  injetarGestorPublicado() {
    if (!this.modoEdicaoPublicado || this._idGestorPublicado == null || !this._nomeGestorPublicado) {
      return;
    }
    const idx = this.gestores.findIndex(g => g.id === this._idGestorPublicado);
    if (idx < 0) {
      this.gestores = [...this.gestores, {
        id: this._idGestorPublicado,
        nome: this._nomeGestorPublicado,
        nomeUnidade: '',
        idOrgao: null,
        siglaOrgao: ''
      }];
    }
    // idx >= 0: nome já foi formatado com sigla por carregarGestores — não sobrescreve.
  }
  aplicarGestorMantenedor(id, nomeOrgaoFallback) {
    this._gestorOrgaoFallback = nomeOrgaoFallback ?? null;
    this.form.get('gestorResponsavel')?.setValue(id);
    if (id != null && this.gestores.length > 0) {
      this.onGestorChange({
        value: id
      });
    } else {
      this._gestorMantenedorId = id;
      // Preenche orgaoGestor imediatamente para que isValid não retorne false
      // enquanto carregarGestores ainda estiver em andamento (race condition:
      // buscar-detalhes resolve mais rápido que listarGestoresDados na 2ª visita).
      if (id != null) {
        this.form.get('orgaoGestor')?.setValue(nomeOrgaoFallback ?? ORGAO_PADRAO_SEM_GESTOR);
      }
    }
  }
  /** Atualiza gestor original e órgão de referência após um salvamento bem-sucedido. */
  confirmarSalvamentoGestor() {
    this._gestorOriginalId = this.gestorAtualId;
    this._nomeOrgaoMantenedorOriginal = this.nomeOrgaoGestorAtual;
  }
  toTitleCase(str) {
    if (!str) {
      return '';
    }
    const prep = new Set(['de', 'da', 'do', 'das', 'dos', 'e', 'em', 'a', 'o', 'as', 'os', 'por', 'para', 'com', 'sem', 'sob']);
    return str.toLowerCase().split(' ').map((w, i) => w.length === 0 ? w : i === 0 || !prep.has(w) ? w[0].toUpperCase() + w.slice(1) : w).join(' ');
  }
  carregarGestores() {
    this.gestoresLoading = true;
    this.usuarioService.listarGestoresDados().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_3__.take)(1), (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.finalize)(() => this.gestoresLoading = false)).subscribe({
      next: lista => {
        this.gestores = (lista ?? []).map(g => {
          const sigla = (g.siglaOrgao ?? g.sigla ?? g.orgao?.sigla ?? '').toUpperCase();
          const nome = this.toTitleCase(g.nome ?? g.nomeUsuario ?? g.nomeUsuarioComplemento ?? '');
          return {
            id: g.id ?? g.idUsuario ?? g.idUsuarioComplemento,
            nome: sigla ? `${sigla} - ${nome}` : nome,
            nomeUnidade: g.nomeUnidade ?? g.nomeOrgao ?? g.nomeUnidadeAdmCompl ?? '',
            idOrgao: g.idOrgao ?? g.orgaoId ?? g.orgao?.id ?? null,
            siglaOrgao: sigla
          };
        }).filter(g => g.id != null);
        this.injetarGestorPublicado();
        if (this._gestorMantenedorId != null) {
          this.onGestorChange({
            value: this._gestorMantenedorId
          });
          this._gestorMantenedorId = null;
          this._gestorOrgaoFallback = null;
          // Caso gestores carregaram depois de carregarPublicado:
          // onGestorChange acabou de resolver orgaoGestor via orgaos list.
          // Re-sincroniza a referência original para usar a mesma fonte.
          if (this.modoEdicaoPublicado) {
            const orgaoResolvido = this.form.getRawValue().orgaoGestor;
            if (orgaoResolvido) {
              this._nomeOrgaoMantenedorOriginal = orgaoResolvido;
            }
          }
        }
        // Se carregarRascunho já definiu orgaoGestor via siglaOrgaoGestor,
        // restaura o valor pois onGestorChange pode tê-lo sobrescrito.
        if (this._orgaoGestorRascunho !== null) {
          this.form.get('orgaoGestor')?.setValue(this._orgaoGestorRascunho);
          this._orgaoGestorRascunho = null;
        }
      },
      error: () => this.gestores = []
    });
  }
  carregarRascunho(id) {
    this.rascunhoLoading = true;
    this.rascunhoService.detalhar(id).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_3__.take)(1), (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.finalize)(() => this.rascunhoLoading = false)).subscribe({
      next: dados => {
        const idOrgao = dados.idOrgaoCustodiante ?? dados.idOrgao ?? dados.orgaoId ?? dados.idOrgaoUsuario ?? null;
        const normalizar = s => (s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
        const nomeNormalizado = normalizar(dados.nomeOrgao ?? '');
        const orgaoPorNome = !idOrgao && nomeNormalizado ? this.orgaos.find(o => normalizar(o.nome) === nomeNormalizado) ?? this.orgaos.find(o => normalizar(o.nome).includes(nomeNormalizado) || nomeNormalizado.includes(normalizar(o.nome))) ?? null : null;
        const idOrgaoResolvido = idOrgao ?? orgaoPorNome?.id ?? null;
        const idAcesso = dados.tipoAcessoEnum ?? dados.tipoAcesso ?? dados.tipoCatalogo ?? dados.acesso ?? null;
        const temSeiResolvido = !!(dados.gerarProcessamentoSei ?? dados.gerarProcessoSei ?? dados.processoSei ?? false);
        if (temSeiResolvido) {
          this.form.get('codigoUnidadeSei')?.enable();
        } else {
          this.form.get('codigoUnidadeSei')?.disable();
        }
        const descricao = dados.descCompletaConjunto ?? dados.descricao ?? dados.resumo ?? dados.summary ?? '';
        const condicoes = dados.condicoesUso ?? dados.condicaoUso ?? dados.condicoes ?? dados.condicao ?? '';
        const seiCodigo = dados.codigoUnidadeSei ?? dados.codUnidadeSei ?? dados.unidadeSei ?? '';
        const patch = {
          titulo: dados.titulo ?? '',
          orgao: idOrgaoResolvido,
          processoSei: temSeiResolvido,
          codigoUnidadeSei: temSeiResolvido ? seiCodigo : '',
          tipoAcesso: this.mapTipoAcessoApi(idAcesso),
          descricao,
          condicoes
        };
        this.form.patchValue(patch, {
          emitEvent: true
        });
        // Popula Órgão (admin card) diretamente via siglaOrgaoGestor do response.
        // orgaos está garantidamente carregado quando carregarRascunho é invocado.
        const siglaGestor = dados.siglaOrgaoGestor ?? null;
        this._orgaoGestorRascunho = siglaGestor ? this.orgaos.find(o => o.sigla === siglaGestor)?.nome ?? siglaGestor : 'Nenhum órgão para o gestor selecionado.';
        this.aplicarGestorMantenedor(dados.idUsuarioMantenedor ?? null, this._orgaoGestorRascunho);
        // Sobrescreve imediatamente; carregarGestores também re-aplica
        // após onGestorChange caso chegue depois (ver _orgaoGestorRascunho).
        this.form.get('orgaoGestor')?.setValue(this._orgaoGestorRascunho);
        if (this._editorPronto) {
          this.aplicarDescricaoNoEditor(descricao);
        } else {
          this._descricaoPendente = descricao;
        }
        const orgaoEncontrado = this.orgaos.find(o => o.id === idOrgaoResolvido);
        const nomeOrgaoEmitido = orgaoEncontrado?.nome ?? dados.nomeOrgao ?? '';
        this.orgaoNomeChange.emit(nomeOrgaoEmitido);
        this.dadosRecursosRef?.preencherItens(dados.dadosRecursos ?? []);
        const camposRascunho = dados.camposFormulario ?? [];
        if (camposRascunho.length > 0) {
          this.cdr.detectChanges();
          this.configuracaoAcessoRef?.preencherCampos(camposRascunho);
        }
        this.dadosRascunhoCarregado.emit(dados);
      },
      error: err => {
        console.error('[FormInserir] Falha ao carregar rascunho:', err);
      }
    });
  }
  /**
   * Carrega dados de um conjunto PUBLICADO para edição.
   * GET /conjunto-dados/buscar-detalhes?conjuntoDadosId={id}
   * Segue o mesmo fluxo do carregarRascunho: busca → normaliza → aplica no form.
   */
  carregarPublicado(id) {
    this.rascunhoLoading = true;
    this.publicacaoService.detalhar(id).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_3__.take)(1), (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.finalize)(() => {
      this.rascunhoLoading = false;
      // _descricaoParaAplicar permanece definido; ngAfterViewChecked
      // aplica ao Quill assim que isLoading se tornar false.
    })).subscribe({
      next: response => {
        const dados = this.normalizarRespostaPublicado(response);
        this._nomeGestorPublicado = response.nomeGestorDado ?? dados.nomeUsuarioMantenedor ?? null;
        this._idGestorPublicado = dados.idUsuarioMantenedor ?? null;
        this._gestorOriginalId = dados.idUsuarioMantenedor ?? null;
        // Inicializado com o valor da API; será sobrescrito após onGestorChange
        // resolver o nome pelo orgaos list — garantindo mesma fonte que nomeOrgaoGestorAtual.
        this._nomeOrgaoMantenedorOriginal = dados.nomeOrgaoMantenedor ?? null;
        const idOrgao = dados.idOrgaoCustodiante ?? dados.idOrgao ?? dados.orgaoId ?? null;
        const normalizar = s => (s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
        const nomeNormalizado = normalizar(dados.nomeOrgao ?? '');
        const orgaoPorNome = !idOrgao && nomeNormalizado ? this.orgaos.find(o => normalizar(o.nome) === nomeNormalizado) ?? this.orgaos.find(o => normalizar(o.nome).includes(nomeNormalizado) || nomeNormalizado.includes(normalizar(o.nome))) ?? null : null;
        const idOrgaoResolvido = idOrgao ?? orgaoPorNome?.id ?? null;
        const temSeiResolvido = dados.gerarProcessoSei === true;
        if (temSeiResolvido) {
          this.form.get('codigoUnidadeSei')?.enable();
        } else {
          this.form.get('codigoUnidadeSei')?.disable();
        }
        const descricao = dados.descricao ?? '';
        this._descricaoParaAplicar = descricao;
        const condicoes = dados.condicoesUso ?? '';
        const seiCodigo = dados.codigoUnidadeSei ?? '';
        this.form.patchValue({
          titulo: dados.titulo ?? '',
          orgao: idOrgaoResolvido,
          processoSei: temSeiResolvido,
          codigoUnidadeSei: temSeiResolvido ? seiCodigo : '',
          tipoAcesso: this.mapTipoAcessoApi(dados.tipoAcesso),
          descricao,
          condicoes
        }, {
          emitEvent: true
        });
        this.aplicarGestorMantenedor(dados.idUsuarioMantenedor ?? null, dados.nomeOrgaoMantenedor ?? null);
        this.injetarGestorPublicado();
        // Caso gestores já estavam carregados: onGestorChange resolveu
        // orgaoGestor via orgaos list. Sincroniza a referência original
        // com essa mesma fonte para que a comparação use strings iguais.
        const orgaoResolvido = this.form.getRawValue().orgaoGestor;
        if (orgaoResolvido) {
          this._nomeOrgaoMantenedorOriginal = orgaoResolvido;
        }
        if (this._editorPronto) {
          this.aplicarDescricaoNoEditor(descricao);
        } else {
          this._descricaoPendente = descricao;
        }
        const orgaoEncontrado = this.orgaos.find(o => o.id === idOrgaoResolvido);
        this.orgaoNomeChange.emit(orgaoEncontrado?.nome ?? dados.nomeOrgao ?? '');
        this.dadosRecursosRef?.preencherItens(dados.dadosRecursos ?? []);
        const camposFormulario = dados.camposFormulario ?? [];
        if (camposFormulario.length > 0) {
          this.cdr.detectChanges();
          this.configuracaoAcessoRef?.preencherCampos(camposFormulario);
        }
        this.dadosRascunhoCarregado.emit(dados);
      },
      error: err => {
        console.error('[FormInserir] Falha ao carregar publicado:', err);
      }
    });
  }
  /**
   * Normaliza o response de GET /conjunto-dados/buscar-detalhes
   * para o mesmo contrato que o formulário espera (mesmo do rascunho).
   */
  normalizarRespostaPublicado(r) {
    const tipoAcesso = (0,src_app_shared_utils_tipo_acesso_util__WEBPACK_IMPORTED_MODULE_4__.toTipoAcessoEnum)(r.tipoAcessoEnum ?? r.tipoAcesso ?? r.statClassificacao);
    const dadosRecursos = (r.dadosRecursos ?? r.recursos ?? []).map(rec => ({
      nome: rec.nomeRecurso ?? rec.nome ?? '',
      descricao: rec.descRecurso ?? rec.descricao ?? null,
      tipoDadoRecurso: rec.tipoDadoRecurso ?? null,
      isDadoPrincipal: rec.indiPrincipal === 'S' || !!rec.isDadoPrincipal,
      isBICorporativo: rec.indCoporativo === 'S' || !!rec.isBICorporativo,
      idTipoDadoRecurso: rec.tipoTecnologia?.id ?? rec.idTipoTecnologia ?? rec.idTipoDadoRecurso ?? null,
      idFormato: rec.formato?.id ?? rec.idFormatoTecnologia ?? rec.idFormato ?? null,
      formato: typeof rec.formato === 'string' ? rec.formato : rec.formato?.descricao ?? null,
      idUsuarioServico: rec.usuarioServico?.id ?? rec.idUsuarioServico ?? null,
      // buscar-detalhes retorna nested: relatorio.espacoTrabalho.codigo e relatorio.codigo
      workspaceId: rec.relatorio?.espacoTrabalho?.codigo ?? rec.workspaceId ?? rec.idEspacoTrabalho ?? null,
      reportId: rec.relatorio?.codigo ?? rec.reportId ?? rec.codigoRelatorio ?? null,
      clientId: rec.clientId ?? null,
      secretId: rec.secretId ?? null,
      masterUser: rec.masterUser ?? null,
      masterUserPass: rec.masterUserPass ?? null,
      idExterno: rec.codExterno ?? rec.codigoExterno ?? rec.idExterno ?? null,
      urlDocumento: rec.infoUrl ?? rec.urlDocumento ?? null,
      tamanhoImagem: rec.infoTamanhoArquivo ?? rec.tamanhoImagem ?? null
    }));
    const tags = Array.isArray(r.tags) ? r.tags.map(t => typeof t === 'string' ? t : t?.name ?? t?.nome ?? String(t)) : (r.etiquetas ?? []).map(e => e.name ?? e.nome ?? String(e));
    const idAreaTematica = r.idAreaTematica ?? r.areasTematicas?.[0]?.id ?? null;
    const idProduto = r.idProduto ?? r.produtoColecao?.id ?? null;
    // ATENÇÃO: a ordem importa.
    // O dropdown de custodiante é populado via DepartamentoService.listarDepartamento(),
    // cujos IDs correspondem a `departamento.id` do response do buscar-detalhes.
    // `organizacaoAdministrativa.id` é uma entidade diferente e NÃO bate com o
    // dropdown — por isso `departamento.id` deve ter prioridade.
    const idOrgaoCustodiante = r.idOrgaoCustodiante ?? r.departamento?.id ?? r.departamento?.idOrganizacaoAdministrativa ?? r.organizacaoAdministrativa?.id ?? r.orgao?.id ?? r.idOrgao ?? r.orgaoId ?? r.custodiante?.id ?? r.orgaoCustodiante?.id ?? null;
    const nomeOrgao = r.nomeOrgao ?? r.departamento?.nome ?? r.organizacaoAdministrativa?.nome ?? r.orgao?.nome ?? r.orgaoNome ?? r.custodiante?.nome ?? r.orgaoCustodiante?.nome ?? r.usuario?.nomeOrgao ?? '';
    const statusNumMap = {
      1: 'RASCUNHO',
      2: 'PRIVADO',
      3: 'PUBLICADO',
      4: 'ERRO'
    };
    const status = typeof r.status === 'string' && r.status ? r.status : typeof r.statusPublicacao === 'number' ? statusNumMap[r.statusPublicacao] ?? 'PUBLICADO' : typeof r.statusPublicacao === 'string' && r.statusPublicacao ? r.statusPublicacao : 'PUBLICADO';
    // infoPrivado: "S"=privado, "N"=público — sincronizado com statusPublicacao.
    const infoPrivado = r.infoPrivado ?? (status === 'PRIVADO' ? 'S' : 'N');
    return {
      id: r.id,
      titulo: r.infoTitulo ?? r.infoNome ?? r.titulo ?? '',
      descricao: r.descCompletaConjunto ?? r.infoDescricao ?? r.descricao ?? '',
      condicoesUso: r.condicoesUso ?? '',
      tipoAcesso,
      tipoAcessoEnum: tipoAcesso,
      idOrgaoCustodiante,
      idOrgaoUsuario: r.idOrgaoUsuario ?? null,
      nomeOrgaoUsuario: r.nomeOrgaoUsuario ?? null,
      idOrgaoMantenedor: r.idOrgaoMantenedor ?? r.orgaoMantenedor?.id ?? null,
      nomeOrgaoMantenedor: r.nomeOrgaoMantenedor ?? r.orgaoMantenedor?.nome ?? r.usuario?.nomeOrgao ?? null,
      // buscar-detalhes retorna idUsuarioGestor; outros endpoints usam idUsuarioMantenedor
      idUsuarioMantenedor: r.idUsuarioGestor ?? r.idUsuarioMantenedor ?? null,
      nomeUsuarioMantenedor: r.nomeUsuarioMantenedor ?? null,
      nomeOrgao,
      codigoUnidadeSei: r.codigoUnidadeSei ?? null,
      gerarProcessoSei: r.gerarProcessoSei === true || r.gerarProcessoSei === 'S' || r.gerarProcessoSei === 'SIM' || r.gerarProcessamentoSei === true || r.gerarProcessamentoSei === 'S' || r.gerarProcessamentoSei === 'SIM',
      idAreaTematica,
      idProduto,
      tags,
      status,
      infoPrivado,
      dadosRecursos,
      dataCriacao: r.dataCriacao ?? null,
      dataAtualizacao: r.dataAtualizacao ?? null,
      dataAgendamento: r.dataAgendamento ?? null,
      idUsuarioCriacao: r.idUsuarioCriacao ?? null,
      nomeCriador: r.nomeCriador ?? null,
      siglaOrgaoGestor: r.siglaOrgaoGestor ?? null,
      idMidia: r.idMidia ?? null,
      caminhoImagemCapa: r.caminhoImagemCapa ?? r.urlImagem ?? r.infoUrl ?? null,
      // Normaliza os campos do formulário de acesso para o contrato
      // interno do frontend (textoExplicativo / maxCaracteres),
      // independente dos nomes que o backend retorne.
      camposFormulario: (r.camposFormulario ?? []).map(c => ({
        ...c,
        textoExplicativo: c.descTextoExplicativo ?? c.textoExplicativo ?? null,
        maxCaracteres: c.numrMaximoCaractere ?? c.maxCaracteres ?? null
      }))
    };
  }
  onEditorInit(event) {
    this._quillInstance = event?.editor ?? null;
    this._editorPronto = true;
    if (this._quillInstance) {
      this._quillInstance.on('text-change', () => {
        this.limitarDescricaoEditor();
        this.cdr.detectChanges();
      });
    }
    if (this._descricaoPendente !== null) {
      this.aplicarDescricaoNoEditor(this._descricaoPendente);
      this.form.get('descricao')?.setValue(this._descricaoPendente, {
        emitEvent: false
      });
      this._descricaoPendente = null;
    }
  }
  aplicarDescricaoNoEditor(html) {
    if (!this._quillInstance) {
      return;
    }
    const conteudo = html ?? '';
    this._quillInstance.setContents([]);
    this._quillInstance.clipboard.dangerouslyPasteHTML(conteudo);
    this.limitarDescricaoEditor();
    this.cdr.detectChanges();
  }
  get tituloCaracteres() {
    return (this.form?.get('titulo')?.value ?? '').length;
  }
  get tituloCaracteresRestantes() {
    return Math.max(this.limiteTitulo - this.tituloCaracteres, 0);
  }
  get descricaoCaracteres() {
    return this.contarTextoEditor(this.form?.get('descricao')?.value ?? '');
  }
  get descricaoCaracteresRestantes() {
    return Math.max(this.limiteDescricao - this.descricaoCaracteres, 0);
  }
  get condicoesCaracteres() {
    return (0,src_app_shared_utilites_string_util__WEBPACK_IMPORTED_MODULE_5__.contarCaracteresComEspeciais)(this.form?.get('condicoes')?.value);
  }
  get condicoesCaracteresRestantes() {
    return Math.max(this.limiteCondicoes - this.condicoesCaracteres, 0);
  }
  contarTextoEditor(valor) {
    const texto = this.extrairTextoEditor(valor);
    return texto.length;
  }
  extrairTextoEditor(valor) {
    const div = document.createElement('div');
    div.innerHTML = valor ?? '';
    return (div.textContent ?? div.innerText ?? '').replace(/\n$/, '');
  }
  limitarDescricaoEditor() {
    if (!this._quillInstance) {
      return;
    }
    const tamanhoTexto = Math.max(this._quillInstance.getLength() - 1, 0);
    if (tamanhoTexto > this.limiteDescricao) {
      this._quillInstance.deleteText(this.limiteDescricao, tamanhoTexto - this.limiteDescricao, 'silent');
    }
    const html = this._quillInstance.root?.innerHTML ?? '';
    const descricaoControl = this.form.get('descricao');
    if (descricaoControl?.value !== html) {
      // emitModelToViewChange: false evita que writeValue seja chamado de volta no p-editor,
      // prevenindo o loop: text-change → setValue → writeValue → setContents → text-change
      descricaoControl?.setValue(html, {
        emitEvent: false,
        emitModelToViewChange: false
      });
      descricaoControl?.markAsDirty();
      descricaoControl?.updateValueAndValidity({
        emitEvent: false
      });
    }
  }
  mapTipoAcessoApi(valor) {
    return (0,src_app_shared_utils_tipo_acesso_util__WEBPACK_IMPORTED_MODULE_4__.toTipoAcessoEnum)(valor);
  }
  onCodigoUnidadeSeiInput(event) {
    const el = event.target;
    const raw = el?.value ?? '';
    const sanitized = raw.replace(/[^0-9]/g, '').slice(0, 15);
    if (sanitized !== raw) {
      this.form.get('codigoUnidadeSei')?.setValue(sanitized, {
        emitEvent: false
      });
    }
  }
  /** Handler do (onChange) do dropdown — interação real do usuário. */
  onGestorSelecionadoUsuario(event) {
    this.onGestorChange(event);
    const gestor = this.gestores.find(g => g.id === event.value) ?? null;
    this.gestorOrgaoIdChange.emit(gestor?.idOrgao ?? null);
  }
  onGestorChange(event) {
    const gestor = this.gestores.find(g => g.id === event.value) ?? null;
    if (!gestor) {
      this.form.get('orgaoGestor')?.setValue(this._gestorOrgaoFallback ?? ORGAO_PADRAO_SEM_GESTOR);
      this._gestorOrgaoFallback = null;
      return;
    }
    if (!gestor.siglaOrgao) {
      this.form.get('orgaoGestor')?.setValue(this._gestorOrgaoFallback ?? ORGAO_PADRAO_SEM_GESTOR);
      this._gestorOrgaoFallback = null;
      return;
    }
    const orgao = this.orgaos.find(o => o.sigla === gestor.siglaOrgao) ?? null;
    this.form.get('orgaoGestor')?.setValue(orgao?.nome ?? this._gestorOrgaoFallback ?? ORGAO_PADRAO_SEM_GESTOR);
    this._gestorOrgaoFallback = null;
  }
  get formValue() {
    return this.form.getRawValue();
  }
  /** ID do gestor carregado originalmente da API (para detecção de mudança). */
  get gestorOriginalId() {
    return this._gestorOriginalId;
  }
  /** ID do gestor atualmente selecionado no formulário. */
  get gestorAtualId() {
    return this.form.getRawValue().gestorResponsavel ?? null;
  }
  /** Objeto completo do gestor atualmente selecionado. */
  get gestorAtualObj() {
    const id = this.gestorAtualId;
    return id != null ? this.gestores.find(g => g.id === id) ?? null : null;
  }
  /** Objeto completo do gestor original carregado da API. */
  get gestorOriginalObj() {
    return this._gestorOriginalId != null ? this.gestores.find(g => g.id === this._gestorOriginalId) ?? null : null;
  }
  /** Nome do órgão vinculado ao gestor atualmente selecionado no formulário. */
  get nomeOrgaoGestorAtual() {
    return this.form.getRawValue().orgaoGestor ?? null;
  }
  /** Nome do órgão mantenedor original carregado do buscar-detalhes (referência de comparação). */
  get nomeOrgaoMantenedorOriginal() {
    return this._nomeOrgaoMantenedorOriginal;
  }
  /** Verdadeiro quando o gestor foi alterado em relação ao valor carregado. */
  get gestorAlterado() {
    return this.modoEdicaoPublicado && this._gestorOriginalId !== this.gestorAtualId;
  }
  /** Exibe erro no dropdown de gestor (obrigatório para admin). */
  get gestorResponsavelInvalido() {
    if (!this.isAdmin) {
      return false;
    }
    const ctrl = this.form.get('gestorResponsavel');
    return !!ctrl?.invalid && !!ctrl?.touched;
  }
  /**
   * Exibe erro no campo Órgão quando um gestor foi selecionado mas
   * o órgão correspondente não pôde ser resolvido.
   * Usa getRawValue() pois o campo é disabled.
   */
  get orgaoGestorInvalido() {
    if (!this.isAdmin) {
      return false;
    }
    const gestorCtrl = this.form.get('gestorResponsavel');
    if (!gestorCtrl?.touched || !gestorCtrl?.value) {
      return false;
    }
    const orgao = this.form.getRawValue().orgaoGestor;
    return !orgao;
  }
  get isValid() {
    if (!this.form.valid) {
      return false;
    }
    if (this.isAdmin) {
      const raw = this.form.getRawValue();
      if (!raw.gestorResponsavel) {
        return false;
      }
      const orgao = raw.orgaoGestor;
      return !!orgao;
    }
    return true;
  }
  get exibirConfiguracaoSolicitacaoAcesso() {
    const tipo = this.form?.get('tipoAcesso')?.value;
    return ['INSTITUCIONAL', 'INSTITUCIONAL_DADOS_PESSOAS', 'ESPECIFICO'].includes((tipo ?? '').toUpperCase());
  }
  static {
    this.ɵfac = function FormInserirComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || FormInserirComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_modules_core_services_departamento_departamento_service__WEBPACK_IMPORTED_MODULE_8__.DepartamentoService), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_modules_core_services_conjunto_dados_conjunto_dados_rascunho_service__WEBPACK_IMPORTED_MODULE_9__.ConjuntoDadoRascunhoService), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_modules_core_services_conjunto_dados_conjunto_dados_publicacao_service__WEBPACK_IMPORTED_MODULE_10__.ConjuntoDadoPublicacaoService), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_0__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_modules_core_services_conjunto_dados_conjunto_dados_regras_service__WEBPACK_IMPORTED_MODULE_11__.ConjuntoDadosRegrasService), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_12__.UsuarioService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: FormInserirComponent,
      selectors: [["app-form-inserir"]],
      viewQuery: function FormInserirComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵviewQuery"](_dados_recursos_dados_recursos_component__WEBPACK_IMPORTED_MODULE_6__.DadosRecursosComponent, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵviewQuery"](_configuracao_formulario_acesso_configuracao_formulario_acesso_component__WEBPACK_IMPORTED_MODULE_7__.ConfiguracaoFormularioAcessoComponent, 5);
        }
        if (rf & 2) {
          let _t;
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵloadQuery"]()) && (ctx.dadosRecursosRef = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵloadQuery"]()) && (ctx.configuracaoAcessoRef = _t.first);
        }
      },
      inputs: {
        rascunhoId: "rascunhoId",
        publicacaoId: "publicacaoId",
        statusAtual: "statusAtual"
      },
      outputs: {
        orgaoNomeChange: "orgaoNomeChange",
        dadosRascunhoCarregado: "dadosRascunhoCarregado",
        gestorOrgaoIdChange: "gestorOrgaoIdChange"
      },
      standalone: false,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵNgOnChangesFeature"]],
      decls: 43,
      vars: 35,
      consts: [["editorDescricao", ""], ["class", "form-skeleton", "aria-busy", "true", "aria-label", "Carregando formul\u00E1rio", 4, "ngIf"], [1, "form-inserir", 3, "formGroup", "hidden"], [1, "form-field"], ["for", "titulo", 1, "form-label", "form-label--required"], ["pInputText", "", "id", "titulo", "formControlName", "titulo", "placeholder", "Insira o seu t\u00EDtulo de conjunto de dados.", 1, "form-input"], ["aria-live", "polite", 1, "char-counter"], ["class", "form-error", 4, "ngIf"], ["class", "admin-card", 4, "ngIf"], ["for", "orgao", 1, "form-label"], [1, "custodiante-row"], ["inputId", "orgao", "formControlName", "orgao", "optionLabel", "nome", "optionValue", "id", "placeholder", "Lista para selecionar o \u00F3rg\u00E3o", 1, "custodiante-dropdown", 3, "options", "showClear"], [1, "processo-sei"], ["formControlName", "processoSei", "inputId", "processoSei", 3, "binary"], ["for", "processoSei", 1, "p-checkbox-label"], ["pInputText", "", "type", "text", "inputmode", "numeric", "pattern", "[0-9]*", "maxlength", "15", "formControlName", "codigoUnidadeSei", "placeholder", "C\u00F3digo da Unidade SEI", 1, "form-input", "form-input--sei", 3, "input", "disabled"], [1, "form-label"], [1, "tipo-acesso-group"], ["class", "tipo-acesso-item", 4, "ngFor", "ngForOf"], [4, "ngIf"], ["formControlName", "descricao", "styleClass", "form-editor", 3, "onInit"], ["pTemplate", "header"], [1, "form-aviso-condicoes"], ["pInputTextarea", "", "formControlName", "condicoes", "rows", "8", "placeholder", "Descreva as condi\u00E7\u00F5es para uso do dado...", 1, "form-textarea"], [3, "isConjuntoPublicado", "statusConjunto"], ["aria-busy", "true", "aria-label", "Carregando formul\u00E1rio", 1, "form-skeleton"], ["width", "4rem", "height", "1.4rem", "borderRadius", "0.4rem"], ["height", "4rem", "borderRadius", "0.4rem"], ["class", "skeleton-admin-card", 4, "ngIf"], ["width", "14rem", "height", "1.4rem", "borderRadius", "0.4rem"], [1, "skeleton-custodiante-row"], ["height", "4rem", "borderRadius", "0.4rem", "styleClass", "skeleton-dropdown"], ["width", "14rem", "height", "2rem", "borderRadius", "0.4rem"], ["width", "18rem", "height", "4rem", "borderRadius", "0.4rem"], ["width", "10rem", "height", "1.4rem", "borderRadius", "0.4rem"], [1, "skeleton-radio-group"], ["width", "14rem", "height", "2.2rem", "borderRadius", "2rem", 4, "ngFor", "ngForOf"], ["width", "7rem", "height", "1.4rem", "borderRadius", "0.4rem"], ["height", "4.4rem", "borderRadius", "0.4rem 0.4rem 0 0"], ["height", "20rem", "borderRadius", "0 0 0.4rem 0.4rem"], ["width", "19rem", "height", "1.4rem", "borderRadius", "0.4rem"], ["height", "6rem", "borderRadius", "0.4rem"], ["height", "16rem", "borderRadius", "0.4rem"], ["width", "13rem", "height", "1.8rem", "borderRadius", "0.4rem"], ["height", "10rem", "borderRadius", "0.6rem"], [1, "skeleton-admin-card"], [1, "skeleton-admin-card__header"], ["width", "60%", "height", "1.4rem", "borderRadius", "0.4rem"], ["width", "85%", "height", "1.2rem", "borderRadius", "0.4rem", "styleClass", "sk-mt"], [1, "skeleton-admin-card__body"], [1, "skeleton-admin-row"], ["width", "14rem", "height", "2.2rem", "borderRadius", "2rem"], [1, "form-error"], [1, "admin-card"], [1, "admin-card__body"], [1, "admin-card__title"], [1, "admin-card__subtitle"], [1, "admin-gestao-row"], [1, "admin-field"], [1, "form-label", "form-label--required"], ["formControlName", "gestorResponsavel", "optionLabel", "nome", "optionValue", "id", "filterBy", "nome", "placeholder", "Selecionar Gestor", "appendTo", "body", 1, "admin-dropdown", 3, "onChange", "options", "filter", "showClear"], ["pInputText", "", "type", "text", "formControlName", "orgaoGestor", "placeholder", "\u00D3rg\u00E3o", 1, "form-input"], [1, "tipo-acesso-item"], ["formControlName", "tipoAcesso", 3, "inputId", "value"], [1, "tipo-acesso-label", 3, "for"], ["tooltipPosition", "top", 1, "pi", "pi-exclamation-circle", "tipo-acesso-info", 3, "pTooltip", "escape"], [1, "ql-formats"], [1, "ql-header"], ["value", "1"], ["value", "2"], ["value", "3"], ["selected", ""], [1, "ql-font"], [1, "ql-size"], ["type", "button", "title", "Negrito", 1, "ql-bold"], ["type", "button", "title", "It\u00E1lico", 1, "ql-italic"], ["type", "button", "title", "Sublinhado", 1, "ql-underline"], ["type", "button", "title", "Tachado", 1, "ql-strike"], [1, "ql-color"], [1, "ql-background"], ["type", "button", "value", "sub", "title", "Subscrito", 1, "ql-script"], ["type", "button", "value", "super", "title", "Sobrescrito", 1, "ql-script"], [1, "ql-align"], ["type", "button", "title", "Cita\u00E7\u00E3o", 1, "ql-blockquote"], ["type", "button", "title", "Bloco de c\u00F3digo", 1, "ql-code-block"], ["type", "button", "value", "ordered", "title", "Lista numerada", 1, "ql-list"], ["type", "button", "value", "bullet", "title", "Lista com marcadores", 1, "ql-list"], ["type", "button", "value", "-1", "title", "Diminuir recuo", 1, "ql-indent"], ["type", "button", "value", "+1", "title", "Aumentar recuo", 1, "ql-indent"], ["type", "button", "title", "Link", 1, "ql-link"], ["type", "button", "title", "Imagem", 1, "ql-image"], ["type", "button", "title", "Limpar formata\u00E7\u00E3o", 1, "ql-clean"]],
      template: function FormInserirComponent_Template(rf, ctx) {
        if (rf & 1) {
          const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](0, FormInserirComponent_div_0_Template, 26, 3, "div", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "form", 2)(2, "div", 3)(3, "label", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](4, "T\u00EDtulo");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](5, "input", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "div", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](8, FormInserirComponent_small_8_Template, 2, 0, "small", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](9, FormInserirComponent_div_9_Template, 17, 13, "div", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](10, "div", 3)(11, "label", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](12, "Custodiante de Dados");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](13, "div", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](14, "p-dropdown", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](15, "div", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](16, "p-checkbox", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](17, "label", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](18, "Processo no SEI");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](19, "input", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("input", function FormInserirComponent_Template_input_input_19_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx.onCodigoUnidadeSeiInput($event));
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](20, "div", 3)(21, "label", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](22, "Tipo de Acesso");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](23, "div", 17);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](24, FormInserirComponent_div_24_Template, 5, 6, "div", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](25, FormInserirComponent_app_configuracao_formulario_acesso_25_Template, 1, 0, "app-configuracao-formulario-acesso", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](26, "div", 3)(27, "label", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](28, "Descri\u00E7\u00E3o");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](29, "p-editor", 20, 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("onInit", function FormInserirComponent_Template_p_editor_onInit_29_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx.onEditorInit($event));
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](31, FormInserirComponent_ng_template_31_Template, 38, 0, "ng-template", 21);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](32, "div", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](33);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](34, "div", 3)(35, "label", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](36, "Condi\u00E7\u00F5es para usar o dado");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](37, "p", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](38, " Os dados disponibilizados neste cat\u00E1logo destinam-se exclusivamente ao uso no \u00E2mbito das atribui\u00E7\u00F5es institucionais dos \u00F3rg\u00E3os e entidades da Administra\u00E7\u00E3o P\u00FAblica do Estado de Goi\u00E1s e/ou por servidores p\u00FAblicos no exerc\u00EDcio de suas fun\u00E7\u00F5es. A utiliza\u00E7\u00E3o deve observar as finalidades p\u00FAblicas previstas, respeitar a integridade e a finalidade original das informa\u00E7\u00F5es, e seguir rigorosamente as normas de seguran\u00E7a, privacidade e governan\u00E7a de dados vigentes. \u00C9 vedado o uso dos dados para fins pessoais, comerciais, il\u00EDcitos ou que contrariem o interesse p\u00FAblico e a legisla\u00E7\u00E3o aplic\u00E1vel. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](39, "textarea", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](40, "div", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](41);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](42, "app-dados-recursos", 24);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        }
        if (rf & 2) {
          let tmp_8_0;
          let tmp_13_0;
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.isLoading);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("formGroup", ctx.form)("hidden", ctx.isLoading);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵattribute"]("maxlength", ctx.limiteTitulo);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassProp"]("char-counter--warning", ctx.tituloCaracteresRestantes <= 20)("char-counter--limit", ctx.tituloCaracteresRestantes === 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate2"](" ", ctx.tituloCaracteres, "/", ctx.limiteTitulo, " ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ((tmp_8_0 = ctx.form.get("titulo")) == null ? null : tmp_8_0.invalid) && ((tmp_8_0 = ctx.form.get("titulo")) == null ? null : tmp_8_0.touched));
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.isAdmin);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("options", ctx.orgaos)("showClear", true);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("binary", true);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("disabled", !((tmp_13_0 = ctx.form.get("processoSei")) == null ? null : tmp_13_0.value));
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngForOf", ctx.tiposAcesso);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.exibirConfiguracaoSolicitacaoAcesso);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵstyleMap"](_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](34, _c0));
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassProp"]("char-counter--warning", ctx.descricaoCaracteresRestantes <= 200)("char-counter--limit", ctx.descricaoCaracteresRestantes === 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate2"](" ", ctx.descricaoCaracteres, "/", ctx.limiteDescricao, " ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassProp"]("char-counter--warning", ctx.condicoesCaracteresRestantes <= 200)("char-counter--limit", ctx.condicoesCaracteresRestantes === 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate2"](" ", ctx.condicoesCaracteres, "/", ctx.limiteCondicoes, " ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("isConjuntoPublicado", ctx.statusAtual === "publicado" || ctx.statusAtual === "privado")("statusConjunto", ctx.statusAtual);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_13__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_13__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_1__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_1__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_1__["ɵNgSelectMultipleOption"], _angular_forms__WEBPACK_IMPORTED_MODULE_1__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.MaxLengthValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.PatternValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormControlName, primeng_inputtext__WEBPACK_IMPORTED_MODULE_14__.InputText, primeng_textarea__WEBPACK_IMPORTED_MODULE_15__.Textarea, primeng_dropdown__WEBPACK_IMPORTED_MODULE_16__.Dropdown, primeng_api__WEBPACK_IMPORTED_MODULE_17__.PrimeTemplate, primeng_checkbox__WEBPACK_IMPORTED_MODULE_18__.Checkbox, primeng_radiobutton__WEBPACK_IMPORTED_MODULE_19__.RadioButton, primeng_editor__WEBPACK_IMPORTED_MODULE_20__.Editor, primeng_skeleton__WEBPACK_IMPORTED_MODULE_21__.Skeleton, primeng_tooltip__WEBPACK_IMPORTED_MODULE_22__.Tooltip, _dados_recursos_dados_recursos_component__WEBPACK_IMPORTED_MODULE_6__.DadosRecursosComponent, _configuracao_formulario_acesso_configuracao_formulario_acesso_component__WEBPACK_IMPORTED_MODULE_7__.ConfiguracaoFormularioAcessoComponent],
      styles: [".form-inserir[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2.4rem;\n  width: 100%;\n}\n\n.form-field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.8rem;\n}\n\n.form-label[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 500;\n  color: #36434d;\n}\n.form-label--required[_ngcontent-%COMP%]::before {\n  content: \"* \";\n  color: #c0392b;\n}\n\n  .p-inputtext:enabled:hover {\n  border-color: #c5d3de !important;\n  box-shadow: none !important;\n  background: #fff !important;\n}\n  .p-inputtext:enabled:focus {\n  border-color: #038e57 !important;\n  box-shadow: 0 0 0 0.2rem rgba(3, 142, 87, 0.12) !important;\n  background: #fff !important;\n}\n  .p-dropdown:not(.p-disabled):hover {\n  border-color: #c5d3de !important;\n  box-shadow: none !important;\n}\n  .p-dropdown:not(.p-disabled).p-focus {\n  border-color: #038e57 !important;\n  box-shadow: 0 0 0 0.2rem rgba(3, 142, 87, 0.12) !important;\n}\n\n.form-input[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 4rem;\n  padding: 0 1.2rem;\n  border: 0.1rem solid #c5d3de;\n  border-radius: 0.4rem;\n  font-size: 1.4rem;\n  color: #36434d;\n  background: #fff;\n  box-sizing: border-box;\n  transition: border-color 0.2s;\n}\n.form-input[_ngcontent-%COMP%]::placeholder {\n  color: #8c9aab;\n}\n.form-input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #038e57;\n  box-shadow: 0 0 0 0.2rem rgba(3, 142, 87, 0.12);\n}\n.form-input[_ngcontent-%COMP%]:disabled {\n  background: #f5f7fa;\n  color: #8c9aab;\n  cursor: not-allowed;\n  border-color: #c5d3de;\n  box-shadow: none;\n}\n.form-input--sei[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 18rem;\n}\n\n.custodiante-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1.6rem;\n  flex-wrap: wrap;\n}\n\n.custodiante-dropdown[_ngcontent-%COMP%] {\n  flex: 2;\n  min-width: 24rem;\n}\n.custodiante-dropdown[_ngcontent-%COMP%]     .p-dropdown {\n  width: 100%;\n  height: 4rem;\n  border-color: #c5d3de;\n  border-radius: 0.4rem;\n}\n.custodiante-dropdown[_ngcontent-%COMP%]     .p-dropdown:not(.p-disabled):hover, .custodiante-dropdown[_ngcontent-%COMP%]     .p-dropdown.p-focus {\n  border-color: #038e57;\n  box-shadow: 0 0 0 0.2rem rgba(3, 142, 87, 0.12);\n}\n.custodiante-dropdown[_ngcontent-%COMP%]     .p-dropdown .p-select-label {\n  font-size: 1.4rem;\n  color: #36434d;\n  padding: 0 1.2rem;\n  line-height: 4rem;\n}\n.custodiante-dropdown[_ngcontent-%COMP%]     .p-dropdown .p-select-dropdown {\n  color: #5a6a76;\n}\n\n.processo-sei[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  white-space: nowrap;\n}\n.processo-sei[_ngcontent-%COMP%]     .p-checkbox-label {\n  font-size: 1.4rem;\n  color: #36434d;\n  margin-left: 0.8rem;\n  cursor: pointer;\n}\n.processo-sei[_ngcontent-%COMP%]     .p-checkbox .p-checkbox-box {\n  border-color: #c5d3de;\n  border-radius: 0.3rem;\n}\n.processo-sei[_ngcontent-%COMP%]     .p-checkbox .p-checkbox-box.p-highlight {\n  background: #038e57;\n  border-color: #038e57;\n}\n\n.admin-card[_ngcontent-%COMP%] {\n  border: 0.1rem solid #c5d3de;\n  border-radius: 0.6rem;\n}\n\n.admin-card__title[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  font-weight: 600;\n  color: #36434d;\n  margin: 0 0 0.4rem;\n  line-height: 1.4;\n}\n\n.admin-card__subtitle[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  color: #5a6a76;\n  margin: 0 0 1.6rem;\n  line-height: 1.4;\n}\n\n.admin-card__body[_ngcontent-%COMP%] {\n  padding: 1.6rem 2rem;\n  display: flex;\n  flex-direction: column;\n  gap: 1.6rem;\n}\n\n.admin-gestao-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1.6rem;\n  align-items: flex-start;\n}\n\n.admin-field[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 0.8rem;\n  min-width: 0;\n}\n\n.admin-dropdown[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.admin-dropdown[_ngcontent-%COMP%]     .p-dropdown {\n  width: 100%;\n  height: 4rem;\n  border-color: #c5d3de;\n  border-radius: 0.4rem;\n}\n.admin-dropdown[_ngcontent-%COMP%]     .p-dropdown:not(.p-disabled):hover, .admin-dropdown[_ngcontent-%COMP%]     .p-dropdown.p-focus {\n  border-color: #038e57;\n  box-shadow: 0 0 0 0.2rem rgba(3, 142, 87, 0.12);\n}\n.admin-dropdown[_ngcontent-%COMP%]     .p-dropdown.p-disabled {\n  background: #f5f7fa !important;\n  opacity: 1;\n  cursor: not-allowed;\n}\n.admin-dropdown[_ngcontent-%COMP%]     .p-dropdown.p-disabled .p-select-label {\n  background: #f5f7fa !important;\n  color: #8c9aab;\n  cursor: not-allowed;\n}\n.admin-dropdown[_ngcontent-%COMP%]     .p-dropdown.p-disabled .p-select-dropdown {\n  background: #f5f7fa !important;\n  cursor: not-allowed;\n}\n.admin-dropdown[_ngcontent-%COMP%]     .p-dropdown .p-select-label {\n  font-size: 1.4rem;\n  color: #36434d;\n  padding: 0 1.2rem;\n  line-height: 4rem;\n}\n.admin-dropdown[_ngcontent-%COMP%]     .p-dropdown .p-select-dropdown {\n  color: #5a6a76;\n}\n\n@media (max-width: 768px) {\n  .admin-gestao-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    gap: 1.2rem;\n  }\n  .admin-card__body[_ngcontent-%COMP%] {\n    padding: 1.2rem 1.4rem;\n  }\n}\n.tipo-acesso-group[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 2.4rem;\n  flex-wrap: wrap;\n}\n\n.tipo-acesso-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.6rem;\n}\n\n.tipo-acesso-label[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  color: #36434d;\n  cursor: pointer;\n  margin: 0;\n}\n\n.tipo-acesso-info[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  color: #8c9aab;\n  cursor: pointer;\n  transition: color 0.2s;\n}\n.tipo-acesso-info[_ngcontent-%COMP%]:hover {\n  color: #36434d;\n}\n\n.tipo-acesso-radio[_ngcontent-%COMP%]     .p-radiobutton-label {\n  font-size: 1.4rem;\n  color: #36434d;\n  margin-left: 0.6rem;\n  cursor: pointer;\n}\n.tipo-acesso-radio[_ngcontent-%COMP%]     .p-radiobutton .p-radiobutton-box {\n  border-color: #c5d3de;\n}\n.tipo-acesso-radio[_ngcontent-%COMP%]     .p-radiobutton .p-radiobutton-box.p-highlight {\n  border-color: #038e57;\n}\n.tipo-acesso-radio[_ngcontent-%COMP%]     .p-radiobutton .p-radiobutton-box.p-highlight .p-radiobutton-icon {\n  background: #038e57;\n}\n\n.form-editor[_ngcontent-%COMP%]     .p-editor-container {\n  border: 0.1rem solid #c5d3de !important;\n  border-radius: 0.4rem;\n  overflow: hidden;\n  transition: border-color 0.2s, box-shadow 0.2s;\n}\n.form-editor[_ngcontent-%COMP%]     .p-editor-container:focus-within {\n  border-color: #038e57 !important;\n  box-shadow: 0 0 0 0.2rem rgba(3, 142, 87, 0.12) !important;\n}\n.form-editor[_ngcontent-%COMP%]     .p-editor-container .p-editor-toolbar {\n  background: #f8fafb !important;\n  border-bottom: 0.1rem solid #c5d3de !important;\n  padding: 0.6rem 0.8rem;\n}\n.form-editor[_ngcontent-%COMP%]     .p-editor-container .p-editor-toolbar .ql-stroke {\n  stroke: #5a6a76;\n}\n.form-editor[_ngcontent-%COMP%]     .p-editor-container .p-editor-toolbar .ql-fill {\n  fill: #5a6a76;\n}\n.form-editor[_ngcontent-%COMP%]     .p-editor-container .p-editor-toolbar .ql-picker-label {\n  color: #5a6a76;\n}\n.form-editor[_ngcontent-%COMP%]     .p-editor-container .p-editor-toolbar button:hover, \n.form-editor[_ngcontent-%COMP%]     .p-editor-container .p-editor-toolbar button.ql-active, \n.form-editor[_ngcontent-%COMP%]     .p-editor-container .p-editor-toolbar .ql-picker-label:hover {\n  color: #038e57 !important;\n}\n.form-editor[_ngcontent-%COMP%]     .p-editor-container .p-editor-toolbar button:hover .ql-stroke, \n.form-editor[_ngcontent-%COMP%]     .p-editor-container .p-editor-toolbar button.ql-active .ql-stroke, \n.form-editor[_ngcontent-%COMP%]     .p-editor-container .p-editor-toolbar .ql-picker-label:hover .ql-stroke {\n  stroke: #038e57 !important;\n}\n.form-editor[_ngcontent-%COMP%]     .p-editor-container .p-editor-toolbar button:hover .ql-fill, \n.form-editor[_ngcontent-%COMP%]     .p-editor-container .p-editor-toolbar button.ql-active .ql-fill, \n.form-editor[_ngcontent-%COMP%]     .p-editor-container .p-editor-toolbar .ql-picker-label:hover .ql-fill {\n  fill: #038e57 !important;\n}\n.form-editor[_ngcontent-%COMP%]     .p-editor-container .p-editor-content .ql-editor {\n  font-size: 1.4rem;\n  font-family: inherit;\n  color: #36434d;\n  line-height: 1.6;\n  padding: 1.2rem;\n}\n.form-editor[_ngcontent-%COMP%]     .p-editor-container .p-editor-content .ql-editor.ql-blank::before {\n  font-style: normal;\n  color: #8c9aab;\n}\n.form-editor[_ngcontent-%COMP%]     .p-editor-container .p-editor-content:hover {\n  background: #fff !important;\n}\n\n.form-textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 16rem;\n  padding: 1.2rem;\n  border: 0.1rem solid #c5d3de;\n  border-radius: 0.4rem;\n  font-size: 1.4rem;\n  font-family: inherit;\n  color: #36434d;\n  background: #fff;\n  resize: vertical;\n  box-sizing: border-box;\n  line-height: 1.6;\n  transition: border-color 0.2s;\n}\n.form-textarea[_ngcontent-%COMP%]::placeholder {\n  color: #8c9aab;\n}\n.form-textarea[_ngcontent-%COMP%]:hover {\n  border-color: #c5d3de !important;\n  box-shadow: none !important;\n  background: #fff !important;\n}\n.form-textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #038e57 !important;\n  box-shadow: 0 0 0 0.2rem rgba(3, 142, 87, 0.12) !important;\n  background: #fff !important;\n}\n\n.form-error[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  color: #c0392b;\n  margin-top: -0.4rem;\n}\n\n@media (max-width: 768px) {\n  .custodiante-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n    gap: 1.2rem;\n  }\n  .custodiante-dropdown[_ngcontent-%COMP%] {\n    min-width: unset;\n    width: 100%;\n  }\n  .processo-sei[_ngcontent-%COMP%] {\n    width: 100%;\n    justify-content: flex-start;\n  }\n  .form-input--sei[_ngcontent-%COMP%] {\n    width: 100%;\n    min-width: 0;\n    flex: none;\n    display: block;\n  }\n  .tipo-acesso-group[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 1.2rem;\n  }\n}\n.form-aviso-condicoes[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  text-align: justify;\n  color: #6b7280;\n  line-height: 1.4;\n  margin-bottom: 0.75rem;\n  background: #f9fafb;\n  padding: 0.75rem;\n  border-left: 3px solid #d1d5db;\n  border-radius: 4px;\n}\n\n.char-counter[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  margin-top: 0.4rem;\n  font-size: 1.2rem;\n  color: #64748b;\n  line-height: 1.4;\n}\n\n.char-counter--warning[_ngcontent-%COMP%] {\n  color: #b45309;\n}\n\n.char-counter--limit[_ngcontent-%COMP%] {\n  color: #c0392b;\n  font-weight: 600;\n}\n\n.form-skeleton[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2.4rem;\n  width: 100%;\n}\n.form-skeleton[_ngcontent-%COMP%]     .p-skeleton {\n  background: #e9eef3;\n}\n.form-skeleton[_ngcontent-%COMP%]     .p-skeleton::after {\n  background: linear-gradient(90deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.55) 50%, rgba(255, 255, 255, 0) 100%);\n}\n\n.skeleton-admin-card[_ngcontent-%COMP%] {\n  border: 0.1rem solid #e9eef3;\n  border-radius: 0.6rem;\n  overflow: hidden;\n}\n\n.skeleton-admin-card__header[_ngcontent-%COMP%] {\n  padding: 1.6rem 2rem 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0.8rem;\n}\n\n.skeleton-admin-card__body[_ngcontent-%COMP%] {\n  padding: 1.6rem 2rem;\n  display: flex;\n  flex-direction: column;\n  gap: 1.6rem;\n}\n\n.skeleton-admin-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1.6rem;\n}\n.skeleton-admin-row[_ngcontent-%COMP%]   .skeleton-dropdown[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n\n  .sk-mt {\n  margin-top: 0.4rem;\n}\n\n.skeleton-custodiante-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1.6rem;\n  flex-wrap: wrap;\n}\n.skeleton-custodiante-row[_ngcontent-%COMP%]   .skeleton-dropdown[_ngcontent-%COMP%] {\n  flex: 2;\n  min-width: 24rem;\n}\n\n.skeleton-radio-group[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 2.4rem;\n  flex-wrap: wrap;\n}\n\n@media (max-width: 768px) {\n  .skeleton-custodiante-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .skeleton-custodiante-row[_ngcontent-%COMP%]   .skeleton-dropdown[_ngcontent-%COMP%] {\n    min-width: unset;\n    width: 100%;\n  }\n  .skeleton-radio-group[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 1.2rem;\n  }\n}\n.form-inserir[hidden][_ngcontent-%COMP%] {\n  display: none !important;\n}"]
    });
  }
}

/***/ },

/***/ 44315
/*!**********************************************************************************************************!*\
  !*** ./src/app/pages/conjunto-de-dados/components/inserir-conj-dados/info-right/info-right.component.ts ***!
  \**********************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   InfoRightComponent: () => (/* binding */ InfoRightComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 70980);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 96697);
/* harmony import */ var src_app_modules_core_services_area_tematica_area_tematica_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/modules/core/services/area-tematica/area-tematica.service */ 46289);
/* harmony import */ var src_app_modules_core_services_produto_produto_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/modules/core/services/produto/produto.service */ 20601);
/* harmony import */ var src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/modules/core/services/usuario/usuario.service */ 885);
/* harmony import */ var src_app_modules_core_services_departamento_departamento_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/modules/core/services/departamento/departamento.service */ 9079);
/* harmony import */ var src_app_modules_core_services_conjunto_dados_conjunto_dados_regras_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/modules/core/services/conjunto-dados/conjunto-dados-regras-service */ 40253);
/* harmony import */ var primeng_api__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! primeng/api */ 5779);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var _imagem_capa_imagem_capa_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../imagem-capa/imagem-capa.component */ 12435);
/* harmony import */ var primeng_dropdown__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! primeng/dropdown */ 88150);
/* harmony import */ var primeng_radiobutton__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! primeng/radiobutton */ 494);
/* harmony import */ var primeng_chips__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! primeng/chips */ 29322);















const _c0 = ["imagemCapa"];
function InfoRightComponent_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "button", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function InfoRightComponent_button_2_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r2);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.salvarRascunho());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1, " Salvar Como Rascunho ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
}
function InfoRightComponent_span_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "span", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx_r2.ultimaEdicao);
  }
}
function InfoRightComponent_label_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "label", 19)(1, "p-radioButton", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayListener"]("ngModelChange", function InfoRightComponent_label_8_Template_p_radioButton_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r4);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayBindingSet"](ctx_r2.statusSelecionado, $event) || (ctx_r2.statusSelecionado = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("onClick", function InfoRightComponent_label_8_Template_p_radioButton_onClick_1_listener() {
      const status_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r4).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.onStatusClick(status_r5.value));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "div", 21)(3, "span", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "span", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const status_r5 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("value", status_r5.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.statusSelecionado);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("inputId", status_r5.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](status_r5.label);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](status_r5.desc);
  }
}
function InfoRightComponent_ng_container_9_div_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 24)(1, "p-dropdown", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayListener"]("ngModelChange", function InfoRightComponent_ng_container_9_div_6_Template_p_dropdown_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r7);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayBindingSet"](ctx_r2.produtoSelecionado, $event) || (ctx_r2.produtoSelecionado = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.produtoSelecionado);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("options", ctx_r2.produtos)("loading", ctx_r2.produtosLoading)("showClear", true);
  }
}
function InfoRightComponent_ng_container_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "div", 11)(2, "button", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function InfoRightComponent_ng_container_9_Template_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r6);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.toggleProduto());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "span", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](4, "Produto");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](5, "i", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](6, InfoRightComponent_ng_container_9_div_6_Template, 2, 4, "div", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngClass", ctx_r2.produtoAberto ? "pi-chevron-up" : "pi-chevron-down");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx_r2.produtoAberto);
  }
}
function InfoRightComponent_ng_container_10_div_6_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "p-dropdown", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayListener"]("ngModelChange", function InfoRightComponent_ng_container_10_div_6_ng_container_1_Template_p_dropdown_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r9);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayBindingSet"](ctx_r2.orgaoIdSelecionado, $event) || (ctx_r2.orgaoIdSelecionado = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("ngModelChange", function InfoRightComponent_ng_container_10_div_6_ng_container_1_Template_p_dropdown_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r9);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.onOrgaoChange($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.orgaoIdSelecionado);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("options", ctx_r2.orgaos)("loading", ctx_r2.orgaosLoading)("showClear", true);
  }
}
function InfoRightComponent_ng_container_10_div_6_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "p", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipe"](2, "titlecase");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipeBind1"](2, 1, ctx_r2.orgaoNome || "Nenhum \u00F3rg\u00E3o dispon\u00EDvel"), " ");
  }
}
function InfoRightComponent_ng_container_10_div_6_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](1, "hr", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "span", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "Produto");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "p-dropdown", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayListener"]("ngModelChange", function InfoRightComponent_ng_container_10_div_6_ng_container_4_Template_p_dropdown_ngModelChange_4_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r10);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayBindingSet"](ctx_r2.produtoSelecionado, $event) || (ctx_r2.produtoSelecionado = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.produtoSelecionado);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("options", ctx_r2.produtos)("loading", ctx_r2.produtosLoading)("showClear", true);
  }
}
function InfoRightComponent_ng_container_10_div_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](1, InfoRightComponent_ng_container_10_div_6_ng_container_1_Template, 2, 4, "ng-container", 26)(2, InfoRightComponent_ng_container_10_div_6_ng_template_2_Template, 3, 3, "ng-template", null, 1, _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplateRefExtractor"])(4, InfoRightComponent_ng_container_10_div_6_ng_container_4_Template, 5, 4, "ng-container", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const orgaoTexto_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵreference"](3);
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx_r2.isAdministrador)("ngIfElse", orgaoTexto_r11);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx_r2.exibirProduto);
  }
}
function InfoRightComponent_ng_container_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "div", 11)(2, "button", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function InfoRightComponent_ng_container_10_Template_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r8);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.toggleOrgao());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "span", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](4, "\u00D3rg\u00E3o");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](5, "i", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](6, InfoRightComponent_ng_container_10_div_6_Template, 5, 3, "div", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngClass", ctx_r2.orgaoAberto ? "pi-chevron-up" : "pi-chevron-down");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx_r2.orgaoAberto);
  }
}
function InfoRightComponent_div_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 24)(1, "p-dropdown", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayListener"]("ngModelChange", function InfoRightComponent_div_16_Template_p_dropdown_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r12);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayBindingSet"](ctx_r2.areaSelecionada, $event) || (ctx_r2.areaSelecionada = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.areaSelecionada);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("options", ctx_r2.areasTematicas)("loading", ctx_r2.areasTematicasLoading);
  }
}
function InfoRightComponent_div_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 24)(1, "div", 31)(2, "p-chips", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayListener"]("ngModelChange", function InfoRightComponent_div_22_Template_p_chips_ngModelChange_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r13);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayBindingSet"](ctx_r2.tags, $event) || (ctx_r2.tags = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("onAdd", function InfoRightComponent_div_22_Template_p_chips_onAdd_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r13);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.onTagAdd());
    })("ngModelChange", function InfoRightComponent_div_22_Template_p_chips_ngModelChange_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r13);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.onTagsChange());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "p", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](4, " Separe por v\u00EDrgulas ou com a tecla Enter. M\u00E1ximo permitido de 10 tags. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.tags);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("max", 10);
  }
}
class InfoRightComponent {
  set statusSelecionado(valor) {
    this._statusSelecionado = this.normalizarStatus(valor);
    this.atualizarVisibilidadeBotaoRascunho();
  }
  get statusSelecionado() {
    return this._statusSelecionado;
  }
  constructor(areaTematicaService, produtoService, usuarioService, departamentoService, regrasService, cdr, messageService) {
    this.areaTematicaService = areaTematicaService;
    this.produtoService = produtoService;
    this.usuarioService = usuarioService;
    this.departamentoService = departamentoService;
    this.regrasService = regrasService;
    this.cdr = cdr;
    this.messageService = messageService;
    this.orgaoNome = '';
    this.isEdicaoPublicado = false;
    this.carregandoDados = false;
    this.orgaoIdChange = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
    this._statusSelecionado = 'rascunho';
    this.salvarRascunhoEvent = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
    this.statusChange = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
    this.ultimaEdicao = '';
    this.erroTagsMax = false;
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
      label: 'Público',
      desc: 'Visível para todos'
    }];
    this.agendamentoAberto = true;
    this.agendarPublicacao = false;
    this.dataAgendada = {
      dia: '',
      mes: 'JAN',
      ano: '',
      hora: '',
      minuto: ''
    };
    this.meses = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
    this.orgaoAberto = true;
    this.produtoAberto = true;
    /** Lista de órgãos exibida apenas para administrador */
    this.orgaos = [];
    this.orgaosLoading = false;
    /** ID do órgão selecionado no dropdown (apenas para administrador) */
    this.orgaoIdSelecionado = null;
    this._orgaoIdPendente = null;
    this._orgaoNomePendente = null;
    this._orgaoNomeLogado = '';
    this._orgaoNomeDefinidoExternamente = false;
    /** Indica se o usuário logado é administrador */
    this.isAdministrador = false;
    /**
     * Controla a exibição do campo Produto (oculto para Gestor de Dados).
     * Começa `false` (oculto) de propósito: como a checagem de perfil é
     * assíncrona, exibir por padrão e ocultar depois causaria um "flash"
     * do campo antes de sumir para quem é Gestor de Dados.
     */
    this.exibirProduto = false;
    this.produtos = [];
    this.produtosLoading = false;
    this.produtoSelecionado = null;
    this._produtoPendente = null;
    this.areaTematicaAberta = true;
    this.areaSelecionada = null;
    this.areasTematicas = [];
    this.areasTematicasLoading = false;
    this.tagsAberto = true;
    this.tags = [];
  }
  ngOnInit() {
    this.atualizarUltimaEdicao();
    this.carregarPerfil();
    this.carregarProdutosPorOrganizacao();
    this.carregarAreasTematicas();
  }
  carregarPerfil() {
    this.carregarUsuarioLogado();
    this.regrasService.isAdministrador().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.take)(1)).subscribe({
      next: isAdmin => {
        this.isAdministrador = isAdmin;
        if (isAdmin) {
          this.carregarOrgaosAdmin();
        }
      },
      error: () => {
        this.isAdministrador = false;
      }
    });
    this.regrasService.isGestorDeDados().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.take)(1)).subscribe({
      next: isGestorDeDados => {
        this.exibirProduto = !isGestorDeDados;
        this.cdr.markForCheck();
      },
      error: () => {
        // Falha ao verificar o perfil: mantém o campo visível
        // (comportamento anterior à regra) em vez de ocultar
        // por engano.
        this.exibirProduto = true;
        this.cdr.markForCheck();
      }
    });
  }
  carregarOrgaosAdmin() {
    this.orgaosLoading = true;
    this.departamentoService.listarDepartamento().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.take)(1), (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.finalize)(() => this.orgaosLoading = false)).subscribe({
      next: lista => {
        this.orgaos = (lista ?? []).map(d => ({
          id: d.id,
          nome: d.nome
        }));
        this.aplicarOrgaoPendente();
        this.aplicarOrgaoPorNomePendente();
        this.cdr.markForCheck();
      },
      error: () => {
        this.orgaos = [];
        this.cdr.markForCheck();
      }
    });
  }
  aplicarOrgaoPendente() {
    if (this._orgaoIdPendente == null) {
      return;
    }
    if (!this.isAdministrador) {
      return;
    }
    const id = this._orgaoIdPendente;
    const orgao = this.orgaos.find(o => o.id === id);
    if (orgao) {
      this.orgaoIdSelecionado = orgao.id;
      this.orgaoNome = orgao.nome;
      this._orgaoIdPendente = null;
      this.orgaoIdChange.emit(orgao.id);
      this.cdr.markForCheck();
    }
  }
  aplicarOrgaoPorNomePendente() {
    if (!this._orgaoNomePendente) {
      return;
    }
    this.aplicarOrgaoPorNome(this._orgaoNomePendente);
  }
  aplicarOrgaoPorNome(nome) {
    const normalizar = s => s.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    const nomeBusca = normalizar(nome);
    const orgao = this.orgaos.find(o => normalizar(o.nome) === nomeBusca);
    if (orgao) {
      this.orgaoIdSelecionado = orgao.id;
      this.orgaoNome = orgao.nome;
      this._orgaoNomePendente = null;
      this.orgaoIdChange.emit(orgao.id);
      this.cdr.markForCheck();
    }
  }
  onOrgaoChange(id) {
    const orgao = this.orgaos.find(o => o.id === id);
    this.orgaoNome = orgao?.nome ?? '';
    this.orgaoIdChange.emit(id);
  }
  carregarProdutosPorOrganizacao() {
    this.produtosLoading = true;
    this.produtoService.listarPorOrganizacao().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.take)(1)).subscribe({
      next: produtos => {
        this.produtos = (produtos ?? []).map(produto => ({
          code: produto.id,
          name: produto.nome,
          sigla: produto.sigla ?? undefined,
          quantity: produto.quantidadeConjuntosDados ?? undefined
        }));
        // Se listarPorOrganizacao retornou vazio, tenta a lista completa
        // para garantir que o produto pendente seja encontrado.
        if (this.produtos.length === 0) {
          this.carregarTodosProdutos();
        } else {
          this.aplicarProdutoPendente();
        }
      },
      error: () => {
        this.carregarTodosProdutos();
      }
    });
  }
  carregarTodosProdutos() {
    this.produtoService.listar().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.take)(1), (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.finalize)(() => this.produtosLoading = false)).subscribe({
      next: options => {
        this.produtos = options ?? [];
        this.aplicarProdutoPendente(true);
        this.cdr.markForCheck();
      },
      error: () => {
        this.produtos = [];
        this.produtosLoading = false;
      }
    });
  }
  aplicarProdutoPendente(tentouListaCompleta = false) {
    if (this._produtoPendente == null) {
      this.produtosLoading = false;
      return;
    }
    const id = this._produtoPendente;
    const existe = this.produtos.some(p => p.code === id);
    if (existe) {
      this.produtoSelecionado = id;
      this._produtoPendente = null;
      this.produtosLoading = false;
      this.cdr.markForCheck();
    } else if (!tentouListaCompleta) {
      // Produto não está na lista da organização — busca a lista completa uma vez.
      this.carregarTodosProdutosComCallback();
    } else {
      // Produto não encontrado nem na lista completa — encerra loading.
      this.produtosLoading = false;
    }
  }
  carregarTodosProdutosComCallback() {
    this.produtoService.listar().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.take)(1), (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.finalize)(() => this.produtosLoading = false)).subscribe({
      next: options => {
        this.produtos = options ?? [];
        this.aplicarProdutoPendente(true);
      },
      error: () => {
        this.produtos = [];
        this.produtosLoading = false;
      }
    });
  }
  carregarUsuarioLogado() {
    this.usuarioService.getUsuario().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.take)(1)).subscribe({
      next: usuario => {
        this._orgaoNomeLogado = usuario?.nomeOrgao ?? '';
        if (!this.orgaoIdSelecionado && !this._orgaoIdPendente && !this._orgaoNomePendente && !this._orgaoNomeDefinidoExternamente) {
          this.orgaoNome = this._orgaoNomeLogado;
        }
      },
      error: () => {
        this._orgaoNomeLogado = '';
      }
    });
  }
  carregarAreasTematicas() {
    this.areasTematicasLoading = true;
    this.areaTematicaService.listar().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.take)(1), (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.finalize)(() => this.areasTematicasLoading = false)).subscribe({
      next: options => {
        this.areasTematicas = options ?? [];
      },
      error: () => {
        this.areasTematicas = [];
      }
    });
  }
  preencherComRascunho(dados) {
    if (!dados) {
      return;
    }
    const statusMap = {
      RASCUNHO: 'rascunho',
      PRIVADO: 'privado',
      PUBLICADO: 'publicado',
      PUBLICO: 'publicado',
      PÚBLICO: 'publicado',
      INATIVO: 'rascunho'
    };
    const statusApi = String(dados.status ?? dados.statusAtual ?? '').toUpperCase();
    if (statusApi) {
      this.statusSelecionado = statusMap[statusApi] ?? 'rascunho';
      this.statusChange.emit(this.statusSelecionado);
    }
    // Órgão do painel info-right.
    // Para publicado: idOrgaoMantenedor ou idOrgaoUsuario.
    // Para rascunho de admin: idOrgaoUsuario.
    // Para rascunho de gestor: sem ID disponível — busca pelo nomeOrgao na lista.
    // idOrgaoCustodiante é ignorado aqui (campo separado no formulário).
    const idOrgaoPainel = dados.idOrgaoUsuario ?? dados.idOrgaoMantenedor ?? dados.idOrgao ?? dados.orgaoId ?? null;
    if (idOrgaoPainel != null) {
      const id = Number(idOrgaoPainel);
      this._orgaoIdPendente = id;
      if (this.isAdministrador && this.orgaos.length > 0) {
        const orgao = this.orgaos.find(o => o.id === id);
        if (orgao) {
          this.orgaoIdSelecionado = orgao.id;
          this.orgaoNome = orgao.nome;
          this._orgaoIdPendente = null;
          this.orgaoIdChange.emit(orgao.id);
        }
      }
    }
    if (this.isAdministrador) {
      const nomeOrgaoPainel = dados.nomeOrgaoMantenedor ?? dados.nomeOrgao ?? null;
      if (nomeOrgaoPainel) {
        this.orgaoNome = nomeOrgaoPainel;
        if (idOrgaoPainel == null) {
          if (this.orgaos.length > 0) {
            this.aplicarOrgaoPorNome(nomeOrgaoPainel);
          } else {
            this._orgaoNomePendente = nomeOrgaoPainel;
          }
        }
      }
    } else if (dados.nomeOrgaoUsuario) {
      this.orgaoNome = dados.nomeOrgaoUsuario;
      this._orgaoNomeDefinidoExternamente = true;
    }
    const idProduto = dados.idProduto ?? dados.produto?.id ?? dados.produtoId ?? null;
    if (idProduto != null) {
      const id = Number(idProduto);
      // Sempre grava pendente; aplicarProdutoPendente resolve quando a lista estiver pronta.
      this._produtoPendente = id;
      // Aplica imediatamente se a lista já estiver disponível.
      if (this.produtos.length > 0) {
        const existe = this.produtos.some(p => p.code === id);
        if (existe) {
          this.produtoSelecionado = id;
          this._produtoPendente = null;
        }
      }
    }
    const idArea = dados.idAreaTematica ?? dados.areaTematica?.id ?? dados.areaId ?? null;
    if (idArea != null) {
      this.areaSelecionada = Number(idArea);
    }
    const tagsApi = dados.tags ?? dados.palavrasChave ?? [];
    if (Array.isArray(tagsApi) && tagsApi.length > 0) {
      this.tags = tagsApi.map(t => typeof t === 'string' ? t : t?.nome ?? t?.tag ?? String(t));
    }
    if (dados.dataAtualizacao) {
      this.atualizarUltimaEdicao(dados.dataAtualizacao);
    }
    this.imagemCapaRef?.definirMidiaPorUrl(dados.caminhoImagemCapa, dados.idMidia);
    this.cdr.markForCheck();
  }
  onTagAdd() {
    if (this.tags.length >= 10) {
      this.tags = this.tags.slice(0, 10);
      this.erroTagsMax = true;
      this.messageService.add({
        severity: 'warn',
        summary: 'Atenção',
        detail: 'Máximo permitido de 10 tags',
        life: 4000
      });
      this.cdr.detectChanges();
      return;
    }
    this.erroTagsMax = false;
  }
  onTagsRemove() {
    this.erroTagsMax = false;
  }
  onTagsChange() {}
  get isStatusRascunho() {
    return this.statusSelecionado === 'rascunho';
  }
  get exibirSalvarComoRascunho() {
    return !this.isEdicaoPublicado && this.isStatusRascunho;
  }
  atualizarVisibilidadeBotaoRascunho() {
    this.cdr.markForCheck();
  }
  get isStatusPublicavel() {
    return ['privado', 'publicado'].includes(this.statusSelecionado);
  }
  onStatusClick(valor) {
    this.statusSelecionado = valor;
    this.statusChange.emit(this.statusSelecionado);
    this.atualizarVisibilidadeBotaoRascunho();
  }
  salvarRascunho() {
    this.atualizarUltimaEdicao();
    this.salvarRascunhoEvent.emit();
  }
  get imagemCapaUrl() {
    return this.imagemCapaRef?.imagemCapaUrl ?? null;
  }
  get idMidia() {
    return this.imagemCapaRef?.idMidia ?? null;
  }
  toggleAgendamento() {
    this.agendamentoAberto = !this.agendamentoAberto;
  }
  toggleOrgao() {
    this.orgaoAberto = !this.orgaoAberto;
  }
  toggleAreaTematica() {
    this.areaTematicaAberta = !this.areaTematicaAberta;
  }
  toggleTags() {
    this.tagsAberto = !this.tagsAberto;
  }
  atualizarUltimaEdicao(dataAtualizacao) {
    if (!dataAtualizacao) {
      this.ultimaEdicao = 'Última edição: agora mesmo';
      return;
    }
    const dataApi = this.parseDateApi(dataAtualizacao);
    if (!dataApi || isNaN(dataApi.getTime())) {
      this.ultimaEdicao = 'Última edição: agora mesmo';
      return;
    }
    const diffMs = Date.now() - dataApi.getTime();
    const diffMin = Math.floor(diffMs / 60000);
    if (diffMin < 1) {
      this.ultimaEdicao = 'Última edição: agora mesmo';
    } else if (diffMin === 1) {
      this.ultimaEdicao = 'Última edição: há 1 minuto';
    } else if (diffMin < 60) {
      this.ultimaEdicao = `Última edição: há ${diffMin} minutos`;
    } else if (diffMin < 1440) {
      const horas = Math.floor(diffMin / 60);
      this.ultimaEdicao = horas === 1 ? 'Última edição: há 1 hora' : `Última edição: há ${horas} horas`;
    } else {
      const dias = Math.floor(diffMin / 1440);
      this.ultimaEdicao = dias === 1 ? 'Última edição: há 1 dia' : `Última edição: há ${dias} dias`;
    }
  }
  normalizarStatus(valor) {
    const status = String(valor ?? '').trim().toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const statusMap = {
      RASCUNHO: 'rascunho',
      PRIVADO: 'privado',
      PUBLICADO: 'publicado',
      PUBLICO: 'publicado',
      INATIVO: 'rascunho'
    };
    return statusMap[status] ?? 'rascunho';
  }
  parseDateApi(valor) {
    const iso = new Date(valor);
    if (!isNaN(iso.getTime())) {
      return iso;
    }
    const partes = valor.split(' ');
    if (partes.length < 2) {
      return null;
    }
    const [datePart, timePart] = partes;
    const dateParts = datePart.split('/');
    const timeParts = timePart.split(':');
    if (dateParts.length < 3 || timeParts.length < 2) {
      return null;
    }
    const [dia, mes, ano] = dateParts;
    const [hora, minuto, segundo = '0'] = timeParts;
    const d = new Date(Number(ano), Number(mes) - 1, Number(dia), Number(hora), Number(minuto), Number(segundo));
    return isNaN(d.getTime()) ? null : d;
  }
  static {
    this.ɵfac = function InfoRightComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || InfoRightComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_modules_core_services_area_tematica_area_tematica_service__WEBPACK_IMPORTED_MODULE_3__.AreaTematicaService), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_modules_core_services_produto_produto_service__WEBPACK_IMPORTED_MODULE_4__.ProdutoService), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_5__.UsuarioService), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_modules_core_services_departamento_departamento_service__WEBPACK_IMPORTED_MODULE_6__.DepartamentoService), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_modules_core_services_conjunto_dados_conjunto_dados_regras_service__WEBPACK_IMPORTED_MODULE_7__.ConjuntoDadosRegrasService), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_0__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](primeng_api__WEBPACK_IMPORTED_MODULE_8__.MessageService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: InfoRightComponent,
      selectors: [["app-info-right"]],
      viewQuery: function InfoRightComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵviewQuery"](_c0, 5);
        }
        if (rf & 2) {
          let _t;
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵloadQuery"]()) && (ctx.imagemCapaRef = _t.first);
        }
      },
      inputs: {
        orgaoNome: "orgaoNome",
        isEdicaoPublicado: "isEdicaoPublicado",
        carregandoDados: "carregandoDados",
        statusSelecionado: "statusSelecionado"
      },
      outputs: {
        orgaoIdChange: "orgaoIdChange",
        salvarRascunhoEvent: "salvarRascunhoEvent",
        statusChange: "statusChange"
      },
      standalone: false,
      decls: 26,
      vars: 10,
      consts: [["imagemCapa", ""], ["orgaoTexto", ""], [1, "info-right"], [1, "info-section", "info-section--actions"], ["class", "btn-rascunho", "type", "button", 3, "click", 4, "ngIf"], ["class", "ultima-edicao", 4, "ngIf"], [1, "info-section", "info-section--status"], [1, "section-title"], [1, "status-options"], ["class", "status-option", 4, "ngFor", "ngForOf"], [4, "ngIf"], [1, "info-section", "info-section--collapsible"], ["type", "button", 1, "section-toggle", 3, "click"], [1, "pi", 3, "ngClass"], ["class", "collapsible-content", 4, "ngIf"], [1, "info-section"], [3, "carregando"], ["type", "button", 1, "btn-rascunho", 3, "click"], [1, "ultima-edicao"], [1, "status-option"], [3, "ngModelChange", "onClick", "value", "ngModel", "inputId"], [1, "status-option__text"], [1, "status-option__label"], [1, "status-option__desc"], [1, "collapsible-content"], ["optionLabel", "name", "optionValue", "code", "placeholder", "Selecione o Produto", 1, "dropdown-full", 3, "ngModelChange", "ngModel", "options", "loading", "showClear"], [4, "ngIf", "ngIfElse"], ["optionLabel", "nome", "optionValue", "id", "placeholder", "Selecione o \u00F3rg\u00E3o", 1, "dropdown-full", 3, "ngModelChange", "ngModel", "options", "loading", "showClear"], [1, "orgao-nome"], [1, "divider-orgao"], ["optionLabel", "name", "optionValue", "code", "placeholder", "Selecione a \u00E1rea", 1, "dropdown-full", 3, "ngModelChange", "ngModel", "options", "loading"], [1, "tags-chips"], ["separator", ",", "placeholder", "Adicionar tag", 1, "tags-input", 3, "ngModelChange", "onAdd", "ngModel", "max"], [1, "tags-hint"]],
      template: function InfoRightComponent_Template(rf, ctx) {
        if (rf & 1) {
          const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "aside", 2)(1, "div", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](2, InfoRightComponent_button_2_Template, 2, 0, "button", 4)(3, InfoRightComponent_span_3_Template, 2, 1, "span", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "div", 6)(5, "h3", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, "Status e visibilidade");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "div", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](8, InfoRightComponent_label_8_Template, 7, 5, "label", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](9, InfoRightComponent_ng_container_9_Template, 7, 2, "ng-container", 10)(10, InfoRightComponent_ng_container_10_Template, 7, 2, "ng-container", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "div", 11)(12, "button", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function InfoRightComponent_Template_button_click_12_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx.toggleAreaTematica());
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](13, "span", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](14, "\u00C1rea Tem\u00E1tica");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](15, "i", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](16, InfoRightComponent_div_16_Template, 2, 3, "div", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](17, "div", 11)(18, "button", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function InfoRightComponent_Template_button_click_18_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx.toggleTags());
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](19, "span", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](20, "Tags");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](21, "i", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](22, InfoRightComponent_div_22_Template, 5, 2, "div", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](23, "div", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](24, "app-imagem-capa", 16, 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.exibirSalvarComoRascunho);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.ultimaEdicao);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngForOf", ctx.statusOptions);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.isAdministrador);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", !ctx.isAdministrador);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngClass", ctx.areaTematicaAberta ? "pi-chevron-up" : "pi-chevron-down");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.areaTematicaAberta);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngClass", ctx.tagsAberto ? "pi-chevron-up" : "pi-chevron-down");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.tagsAberto);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("carregando", ctx.carregandoDados);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_9__.NgClass, _angular_common__WEBPACK_IMPORTED_MODULE_9__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_9__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.NgModel, _imagem_capa_imagem_capa_component__WEBPACK_IMPORTED_MODULE_11__.ImagemCapaComponent, primeng_dropdown__WEBPACK_IMPORTED_MODULE_12__.Dropdown, primeng_radiobutton__WEBPACK_IMPORTED_MODULE_13__.RadioButton, primeng_chips__WEBPACK_IMPORTED_MODULE_14__.Chips, _angular_common__WEBPACK_IMPORTED_MODULE_9__.TitleCasePipe],
      styles: [".info-right[_ngcontent-%COMP%] {\n  width: 28.8rem;\n  border-radius: 0.7rem;\n  padding-top: 1.6rem;\n  padding-bottom: 1.6rem;\n  background: #fafafa;\n  display: flex;\n  flex-direction: column;\n  gap: 0.8rem;\n  border: 0.1rem solid #d8e1e9;\n  align-self: flex-start;\n  box-sizing: border-box;\n}\n\n.info-section[_ngcontent-%COMP%] {\n  padding: 0 1.6rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.8rem;\n}\n.info-section[_ngcontent-%COMP%]:not(:last-child) {\n  padding-bottom: 0.8rem;\n  border-bottom: 0.1rem solid #d8e1e9;\n}\n.info-section--actions[_ngcontent-%COMP%] {\n  align-items: stretch;\n}\n.info-section--collapsible[_ngcontent-%COMP%] {\n  padding: 0;\n  gap: 0;\n}\n\n.info-section.info-section--status[_ngcontent-%COMP%] {\n  margin-top: 1.8rem;\n  padding-bottom: 3rem;\n}\n\n.btn-rascunho[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 3.8rem;\n  background: transparent;\n  border: 0.1rem solid #28c76f;\n  border-radius: 0.6rem;\n  font-family: \"Public Sans\", sans-serif;\n  font-size: 1.4rem;\n  font-weight: 500;\n  color: #28c76f;\n  cursor: pointer;\n  transition: background-color 0.2s;\n}\n.btn-rascunho[_ngcontent-%COMP%]:hover {\n  background: rgba(40, 199, 111, 0.06);\n}\n.btn-rascunho[_ngcontent-%COMP%]:disabled {\n  opacity: 0;\n  pointer-events: none;\n}\n\n.ultima-edicao[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  color: #8c9aab;\n  text-align: center;\n}\n\n.section-title[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 600;\n  color: #36434d;\n}\n\n.section-toggle[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 1rem 1.6rem;\n  background: none;\n  border: none;\n  cursor: pointer;\n}\n.section-toggle[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  color: #5a6a76;\n}\n.section-toggle[_ngcontent-%COMP%]:hover   .section-title[_ngcontent-%COMP%] {\n  color: #038e57;\n}\n\n.collapsible-content[_ngcontent-%COMP%] {\n  padding: 0 1.6rem 1rem;\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n\n.status-options[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.2rem;\n}\n\n.status-option[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  cursor: pointer;\n}\n.status-option__text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.2rem;\n}\n.status-option__label[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 600;\n  color: #36434d;\n  line-height: 1;\n}\n.status-option__desc[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  color: #8c9aab;\n  line-height: 1.4;\n}\n.status-option[_ngcontent-%COMP%]     .p-radiobutton {\n  margin-top: 0.1rem;\n}\n.status-option[_ngcontent-%COMP%]     .p-radiobutton .p-radiobutton-box {\n  border-color: #d8e1e9;\n}\n.status-option[_ngcontent-%COMP%]     .p-radiobutton .p-radiobutton-box.p-highlight {\n  border-color: #038e57;\n}\n.status-option[_ngcontent-%COMP%]     .p-radiobutton .p-radiobutton-box.p-highlight .p-radiobutton-icon {\n  background: #038e57;\n}\n\n.agendamento-toggle[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n}\n.agendamento-toggle[_ngcontent-%COMP%]     .p-toggleswitch.p-toggleswitch-checked .p-toggleswitch-slider {\n  background: #038e57;\n}\n\n.agendamento-label[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 600;\n  color: #36434d;\n}\n\n.agendamento-hint[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  color: #8c9aab;\n  margin: 0;\n  line-height: 1.4;\n}\n\n.agendamento-campos[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.8rem;\n}\n\n.data-row[_ngcontent-%COMP%], \n.hora-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.6rem;\n  width: 100%;\n  box-sizing: border-box;\n  overflow: hidden;\n}\n\n.campo-minuto[_ngcontent-%COMP%], .campo-hora[_ngcontent-%COMP%], .campo-ano[_ngcontent-%COMP%], .campo-dia[_ngcontent-%COMP%] {\n  height: 3.6rem;\n  text-align: center;\n  border: 0.1rem solid #d8e1e9;\n  border-radius: 0.4rem;\n  font-size: 1.4rem;\n  color: #36434d;\n  background: #fff;\n  outline: none;\n  padding: 0;\n  box-sizing: border-box;\n}\n.campo-minuto[_ngcontent-%COMP%]:focus, .campo-hora[_ngcontent-%COMP%]:focus, .campo-ano[_ngcontent-%COMP%]:focus, .campo-dia[_ngcontent-%COMP%]:focus {\n  border-color: #038e57 !important;\n  box-shadow: 0 0 0 0.2rem rgba(3, 142, 87, 0.12) !important;\n}\n\n.campo-dia[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n\n.campo-ano[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n\n.campo-hora[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n\n.campo-minuto[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n\n.campo-mes[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.campo-mes[_ngcontent-%COMP%]     .p-dropdown {\n  width: 100%;\n  height: 3.6rem;\n  border-color: #d8e1e9;\n  border-radius: 0.4rem;\n}\n.campo-mes[_ngcontent-%COMP%]     .p-dropdown .p-select-label {\n  font-size: 1.4rem;\n  color: #36434d;\n  line-height: 3.4rem;\n  padding: 0 1rem;\n}\n.campo-mes[_ngcontent-%COMP%]     .p-dropdown:not(.p-disabled):hover {\n  border-color: #d8e1e9 !important;\n  box-shadow: none !important;\n}\n.campo-mes[_ngcontent-%COMP%]     .p-dropdown.p-focus {\n  border-color: #038e57 !important;\n  box-shadow: 0 0 0 0.2rem rgba(3, 142, 87, 0.12) !important;\n}\n\n.hora-sep[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n  color: #36434d;\n  font-weight: 600;\n}\n\n.orgao-nome[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  color: #36434d;\n  font-weight: 500;\n  margin: 0;\n  line-height: 1.4;\n}\n\n.dropdown-full[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.dropdown-full[_ngcontent-%COMP%]     .p-dropdown {\n  width: 100%;\n  height: 3.6rem;\n  border-color: #d8e1e9;\n  border-radius: 0.4rem;\n}\n.dropdown-full[_ngcontent-%COMP%]     .p-dropdown .p-select-label {\n  font-size: 1.4rem;\n  color: #36434d;\n  line-height: 3.4rem;\n  padding: 0 1rem;\n}\n.dropdown-full[_ngcontent-%COMP%]     .p-dropdown .p-placeholder {\n  color: #8c9aab;\n}\n.dropdown-full[_ngcontent-%COMP%]     .p-dropdown:not(.p-disabled):hover {\n  border-color: #d8e1e9 !important;\n  box-shadow: none !important;\n}\n.dropdown-full[_ngcontent-%COMP%]     .p-dropdown.p-focus {\n  border-color: #038e57 !important;\n  box-shadow: 0 0 0 0.2rem rgba(3, 142, 87, 0.12) !important;\n}\n\n.tags-input[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.tags-input[_ngcontent-%COMP%]     .p-chips {\n  width: 100%;\n}\n.tags-input[_ngcontent-%COMP%]     .p-chips .p-chips-multiple-container {\n  width: 100%;\n  border-color: #d8e1e9;\n  border-radius: 0.4rem;\n  padding: 0.6rem 0.8rem;\n  gap: 0.4rem;\n  flex-wrap: wrap;\n  background: #fff;\n}\n.tags-input[_ngcontent-%COMP%]     .p-chips .p-chips-multiple-container:hover {\n  border-color: #d8e1e9 !important;\n  box-shadow: none !important;\n}\n.tags-input[_ngcontent-%COMP%]     .p-chips .p-chips-multiple-container.p-focus {\n  border-color: #038e57 !important;\n  box-shadow: 0 0 0 0.2rem rgba(3, 142, 87, 0.12) !important;\n}\n.tags-input[_ngcontent-%COMP%]     .p-chips .p-chips-multiple-container .p-chips-token {\n  background: #e6f4ee;\n  color: #038e57;\n  border-radius: 10rem;\n  padding: 0.2rem 0.8rem;\n  font-size: 1.2rem;\n  font-weight: 600;\n  gap: 0.4rem;\n}\n.tags-input[_ngcontent-%COMP%]     .p-chips .p-chips-multiple-container .p-chips-token .p-chips-token-icon {\n  font-size: 1rem;\n}\n.tags-input[_ngcontent-%COMP%]     .p-chips .p-chips-multiple-container input {\n  font-size: 1.3rem;\n  color: #36434d;\n  background: transparent;\n}\n.tags-input[_ngcontent-%COMP%]     .p-chips .p-chips-multiple-container input::placeholder {\n  color: #8c9aab;\n}\n\n.tags-hint[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  color: #8c9aab;\n  margin: 0;\n  line-height: 1.5;\n}\n\n.divider-orgao[_ngcontent-%COMP%] {\n  border: 0;\n  border-top: 1px solid #e0e0e0;\n  margin: 8px 0 12px 0;\n}\n\n.btn-imagem-capa[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 3.8rem;\n  background: transparent;\n  border: 0.1rem solid #038e57;\n  border-radius: 0.6rem;\n  font-size: 1.4rem;\n  font-weight: 500;\n  color: #038e57;\n  cursor: pointer;\n  transition: background-color 0.2s;\n}\n.btn-imagem-capa[_ngcontent-%COMP%]:hover {\n  background: rgba(3, 142, 87, 0.06);\n}\n\n@media (max-width: 1024px) {\n  .info-right[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}"]
    });
  }
}

/***/ },

/***/ 80171
/*!*******************************************************************************************************!*\
  !*** ./src/app/pages/conjunto-de-dados/components/inserir-conj-dados/inserir-conj-dados.component.ts ***!
  \*******************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   InserirConjDadosComponent: () => (/* binding */ InserirConjDadosComponent)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 70980);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 25558);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 96697);
/* harmony import */ var src_app_shared_utils_tipo_acesso_util__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/shared/utils/tipo-acesso.util */ 10373);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 83087);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 49870);
/* harmony import */ var primeng_api__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! primeng/api */ 5779);
/* harmony import */ var src_app_modules_core_services_conjunto_dados_conjunto_dados_rascunho_service__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! src/app/modules/core/services/conjunto-dados/conjunto-dados-rascunho.service */ 24303);
/* harmony import */ var src_app_modules_core_services_conjunto_dados_conjunto_dados_publicacao_service__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! src/app/modules/core/services/conjunto-dados/conjunto-dados-publicacao.service */ 48351);
/* harmony import */ var src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! src/app/modules/core/services/usuario/usuario.service */ 885);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var _shared_components_alert_sucesso_sucesso_rascunho_sucesso_rascunho_component__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../shared/components/alert-sucesso/sucesso-rascunho/sucesso-rascunho.component */ 29518);
/* harmony import */ var _shared_components_alert_sucesso_sucesso_publicado_sucesso_publicado_component__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../shared/components/alert-sucesso/sucesso-publicado/sucesso-publicado.component */ 79506);
/* harmony import */ var primeng_toast__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! primeng/toast */ 69998);
/* harmony import */ var primeng_dialog__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! primeng/dialog */ 86781);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! primeng/button */ 81141);
/* harmony import */ var _form_inserir_form_inserir_component__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ./form-inserir/form-inserir.component */ 79952);
/* harmony import */ var _info_right_info_right_component__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ./info-right/info-right.component */ 44315);

















const _c0 = ["formInserir"];
const _c1 = ["infoRight"];
const _c2 = () => ({
  width: "500px"
});
const _c3 = () => ({
  width: "480px"
});
function InserirConjDadosComponent_app_sucesso_rascunho_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "app-sucesso-rascunho", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("fechado", function InserirConjDadosComponent_app_sucesso_rascunho_1_Template_app_sucesso_rascunho_fechado_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r2);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.onToastRascunhoFechado());
    })("editando", function InserirConjDadosComponent_app_sucesso_rascunho_1_Template_app_sucesso_rascunho_editando_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r2);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.onContinuarEditandoRascunho());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
}
function InserirConjDadosComponent_app_sucesso_publicado_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "app-sucesso-publicado", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("fechado", function InserirConjDadosComponent_app_sucesso_publicado_2_Template_app_sucesso_publicado_fechado_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r4);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.onToastPublicadoFechado());
    })("dispensado", function InserirConjDadosComponent_app_sucesso_publicado_2_Template_app_sucesso_publicado_dispensado_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r4);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.onDispensarToastPublicado());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("statusPublicado", ctx_r2.statusPublicadoModal);
  }
}
function InserirConjDadosComponent_ng_container_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](1, "span", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2, ">");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](3, "span", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](ctx_r2.tituloDado);
  }
}
function InserirConjDadosComponent_ng_container_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](1, "span", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2, ">");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](3, "span", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](4, "Novo Conjunto");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
  }
}
function InserirConjDadosComponent_ng_container_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1, " Inserir Conjunto de Dados ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
  }
}
function InserirConjDadosComponent_ng_container_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](2, "lowercase");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](3, "titlecase");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" Rascunho: ", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](3, 3, _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](2, 1, ctx_r2.tituloDado || "Sem T\u00EDtulo")), " ");
  }
}
function InserirConjDadosComponent_ng_container_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](2, "lowercase");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](3, "titlecase");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](3, 3, _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](2, 1, ctx_r2.tituloDado || "Conjunto de Dados")), " ");
  }
}
function InserirConjDadosComponent_ng_container_27_i_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "i", 37);
  }
}
function InserirConjDadosComponent_ng_container_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](1, "button", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function InserirConjDadosComponent_ng_container_27_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r5);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.salvarAlteracoes());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](2, InserirConjDadosComponent_ng_container_27_i_2_Template, 1, 0, "i", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("disabled", ctx_r2.isSalvandoAlteracoes);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r2.isSalvandoAlteracoes);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", ctx_r2.isSalvandoAlteracoes ? "Salvando..." : "Salvar Altera\u00E7\u00F5es", " ");
  }
}
function InserirConjDadosComponent_ng_container_28_i_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "i", 37);
  }
}
function InserirConjDadosComponent_ng_container_28_i_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "i", 37);
  }
}
function InserirConjDadosComponent_ng_container_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](1, "button", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function InserirConjDadosComponent_ng_container_28_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r6);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.salvarRascunho());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](2, InserirConjDadosComponent_ng_container_28_i_2_Template, 1, 0, "i", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](4, "button", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function InserirConjDadosComponent_ng_container_28_Template_button_click_4_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r6);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.publicar());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](5, InserirConjDadosComponent_ng_container_28_i_5_Template, 1, 0, "i", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("disabled", ctx_r2.isSalvando);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r2.isSalvando);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", ctx_r2.isSalvando ? "Salvando..." : "Salvar Como Rascunho", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("disabled", ctx_r2.isPublicando);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r2.isPublicando);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", ctx_r2.isPublicando ? "Publicando..." : "Publicar Conjunto de Dados", " ");
  }
}
function InserirConjDadosComponent_ng_container_29_i_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "i", 37);
  }
}
function InserirConjDadosComponent_ng_container_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](1, "button", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function InserirConjDadosComponent_ng_container_29_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r7);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.publicar());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](2, InserirConjDadosComponent_ng_container_29_i_2_Template, 1, 0, "i", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("disabled", ctx_r2.isPublicando);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r2.isPublicando);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", ctx_r2.isPublicando ? "Publicando..." : "Publicar Conjunto de Dados", " ");
  }
}
function InserirConjDadosComponent_div_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function InserirConjDadosComponent_div_30_Template_div_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r8);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.cancelarAlteracaoGestor());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](1, "div", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function InserirConjDadosComponent_div_30_Template_div_click_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r8);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"]($event.stopPropagation());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](2, "div", 41)(3, "h2", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](4, "Alterar Gestor Respons\u00E1vel");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](5, "button", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function InserirConjDadosComponent_div_30_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r8);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.cancelarAlteracaoGestor());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](6, "i", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](7, "p", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](9, "div", 46)(10, "button", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function InserirConjDadosComponent_div_30_Template_button_click_10_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r8);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.cancelarAlteracaoGestor());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](11, " N\u00E3o ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](12, "button", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function InserirConjDadosComponent_div_30_Template_button_click_12_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r8);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.confirmarAlteracaoGestor());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](13, " Sim ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", ctx_r2.modalConfirmaGestorMensagem, " ");
  }
}
function InserirConjDadosComponent_div_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function InserirConjDadosComponent_div_31_Template_div_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r9);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.cancelarPowerBi());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](1, "div", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function InserirConjDadosComponent_div_31_Template_div_click_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r9);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"]($event.stopPropagation());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](2, "div", 41)(3, "h2", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](4, " Verifica\u00E7\u00E3o de URL ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](5, "button", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function InserirConjDadosComponent_div_31_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r9);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.cancelarPowerBi());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](6, "i", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](7, "p", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](8, " Confirme se a URL do Painel Power BI est\u00E1 ativa! ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](9, "div", 46)(10, "button", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function InserirConjDadosComponent_div_31_Template_button_click_10_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r9);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.cancelarPowerBi());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](11, " Cancelar ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](12, "button", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function InserirConjDadosComponent_div_31_Template_button_click_12_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r9);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.confirmarPowerBi());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](13, " Confirmado ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()()();
  }
}
function InserirConjDadosComponent_div_32_i_25_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "i", 37);
  }
}
function InserirConjDadosComponent_div_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function InserirConjDadosComponent_div_32_Template_div_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r10);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.fecharModalPublicacao());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](1, "div", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function InserirConjDadosComponent_div_32_Template_div_click_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r10);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"]($event.stopPropagation());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](2, "div", 41)(3, "h2", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](4, " Qual o status da publica\u00E7\u00E3o? ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](5, "button", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function InserirConjDadosComponent_div_32_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r10);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.fecharModalPublicacao());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](6, "i", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](7, "p", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](8, " Escolha o tipo de publica\u00E7\u00E3o que voc\u00EA deseja ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](9, "div", 49)(10, "label", 50)(11, "input", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayListener"]("ngModelChange", function InserirConjDadosComponent_div_32_Template_input_ngModelChange_11_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r10);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayBindingSet"](ctx_r2.statusPublicacaoModal, $event) || (ctx_r2.statusPublicacaoModal = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](12, "span", 52)(13, "span", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](14, "Privado");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](15, "span", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](16, " Vis\u00EDvel apenas para administradores ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](17, "label", 50)(18, "input", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayListener"]("ngModelChange", function InserirConjDadosComponent_div_32_Template_input_ngModelChange_18_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r10);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayBindingSet"](ctx_r2.statusPublicacaoModal, $event) || (ctx_r2.statusPublicacaoModal = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](19, "span", 52)(20, "span", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](21, "Publicado");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](22, "span", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](23, " Vis\u00EDvel para todos ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](24, "button", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function InserirConjDadosComponent_div_32_Template_button_click_24_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r10);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.confirmarPublicacaoModal());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](25, InserirConjDadosComponent_div_32_i_25_Template, 1, 0, "i", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](26);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.statusPublicacaoModal);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.statusPublicacaoModal);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("disabled", ctx_r2.isPublicando);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r2.isPublicando);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", ctx_r2.isPublicando ? "Publicando..." : "Publicar Conjunto de Dados", " ");
  }
}
function InserirConjDadosComponent_ng_template_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 57)(1, "span", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](3, "button", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function InserirConjDadosComponent_ng_template_34_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r11);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.fecharModalErroPublicacao());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](4, "img", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](ctx_r2.erroPublicacaoModal.titulo);
  }
}
function InserirConjDadosComponent_div_38_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" Status ", ctx_r2.erroPublicacaoModal.statusCode, " ");
  }
}
function InserirConjDadosComponent_ng_template_42_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 57)(1, "span", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2, "Conjunto Alterado com Sucesso");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](3, "button", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function InserirConjDadosComponent_ng_template_42_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r12);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r2.fecharModalSucessoAlteracao());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](4, "img", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
  }
}
class InserirConjDadosComponent {
  get isEdicaoPublicado() {
    return this.publicacaoId !== null;
  }
  get isStatusRascunho() {
    return this.statusAtual === 'rascunho';
  }
  get isStatusPublicavel() {
    return ['privado', 'publicado'].includes(this.statusAtual);
  }
  get podeSalvarRascunho() {
    return this.isStatusRascunho;
  }
  get podePublicar() {
    return this.isStatusPublicavel;
  }
  constructor(router, route, messageService, rascunhoService, publicacaoService, usuarioService, cdr) {
    this.router = router;
    this.route = route;
    this.messageService = messageService;
    this.rascunhoService = rascunhoService;
    this.publicacaoService = publicacaoService;
    this.usuarioService = usuarioService;
    this.cdr = cdr;
    this.rascunhoId = null;
    this.publicacaoId = null;
    this.tituloDado = '';
    this.statusAtual = 'rascunho';
    this._nomeOrgaoUsuario = '';
    /** ID do órgão selecionado no painel info-right (apenas para administrador). */
    this._orgaoIdPainelSelecionado = null;
    /** idOrgaoUsuario do rascunho/publicado carregado — preservado no payload para gestor. */
    this._idOrgaoUsuarioCarregado = null;
    /** ID do usuário logado — usado como fallback de idUsuarioMantenedor para não-admins. */
    this._idUsuarioAtual = null;
    this.mostrarToastRascunho = false;
    this.mostrarToastPublicado = false;
    this.isSalvando = false;
    this.isPublicando = false;
    this.isSalvandoAlteracoes = false;
    this.modalPublicacaoVisivel = false;
    this.statusPublicacaoModal = 'publicado';
    this.modalErroPublicacaoVisivel = false;
    this.erroPublicacaoModal = {
      titulo: 'Não foi possível publicar',
      statusCode: '',
      mensagem: ''
    };
    this.modalSucessoAlteracaoVisivel = false;
    this.modalConfirmaPowerBiVisivel = false;
    this._acaoPendentePowerBi = null;
    this.modalConfirmaGestorVisivel = false;
    this.modalConfirmaGestorMensagem = '';
    this._acaoPendenteGestor = null;
  }
  ngOnInit() {
    const idParam = this.route.snapshot.queryParamMap.get('id');
    const pubParam = this.route.snapshot.queryParamMap.get('publicacaoId');
    this.rascunhoId = idParam ? Number(idParam) : null;
    this.publicacaoId = pubParam ? Number(pubParam) : null;
    this.usuarioService.getUsuario().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.take)(1)).subscribe({
      next: usuario => {
        this._nomeOrgaoUsuario = usuario?.nomeOrgao ?? usuario?.orgao?.nome ?? usuario?.orgaoNome ?? '';
        this._idUsuarioAtual = usuario?.id ?? usuario?.idUsuario ?? null;
      }
    });
  }
  ngAfterViewInit() {
    if (this.infoRight) {
      this.statusAtual = this.infoRight.statusSelecionado;
    }
  }
  onOrgaoIdChange(id) {
    this._orgaoIdPainelSelecionado = id;
  }
  onStatusChange(status) {
    this.statusAtual = status;
    this.cdr.detectChanges();
  }
  salvarRascunho() {
    const titulo = this.formInserir?.form?.get('titulo')?.value?.trim() ?? '';
    if (!titulo) {
      this.formInserir?.form?.get('titulo')?.markAsTouched();
      this.messageService.add({
        severity: 'warn',
        summary: 'Atenção',
        detail: 'O título é obrigatório para salvar o rascunho.'
      });
      return;
    }
    this.isSalvando = true;
    this.rascunhoService.salvar(this.buildPayload('RASCUNHO')).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.take)(1), (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.finalize)(() => this.isSalvando = false)).subscribe({
      next: res => {
        if (res?.id) {
          this.rascunhoId = res.id;
          this.router.navigate([], {
            relativeTo: this.route,
            queryParams: {
              id: res.id
            },
            replaceUrl: true
          });
        }
        this.infoRight?.atualizarUltimaEdicao();
        this.mostrarToastRascunho = true;
      },
      error: err => this.onErroSalvar(err)
    });
  }
  publicar() {
    this.verificarPowerBiAntes(() => {
      if (this.isStatusRascunho) {
        this.abrirModalPublicacao();
        return;
      }
      this.executarPublicacao(this.statusAtual);
    });
  }
  verificarPowerBiAntes(acao) {
    const dadosRecursos = this.formInserir?.dadosRecursosRef;
    if (dadosRecursos?.temUrlPowerBiValidaNaoCorporativa()) {
      this._acaoPendentePowerBi = acao;
      this.modalConfirmaPowerBiVisivel = true;
      return;
    }
    acao();
  }
  confirmarPowerBi() {
    this.modalConfirmaPowerBiVisivel = false;
    this._acaoPendentePowerBi?.();
    this._acaoPendentePowerBi = null;
  }
  cancelarPowerBi() {
    this.modalConfirmaPowerBiVisivel = false;
    this._acaoPendentePowerBi = null;
  }
  abrirModalPublicacao() {
    if (!this.formInserir?.isValid) {
      this.formInserir?.form?.markAllAsTouched();
      this.messageService.add({
        severity: 'warn',
        summary: 'Atenção',
        detail: 'Preencha os campos obrigatórios antes de publicar.'
      });
      return;
    }
    const dadosRecursosComponent = this.formInserir?.dadosRecursosRef;
    if (!dadosRecursosComponent?.todosItensValidos()) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Dados e Recursos incompletos',
        detail: 'Preencha todos os campos obrigatórios dos Dados e Recursos antes de publicar.',
        life: 6000
      });
      return;
    }
    const erroUpload = this.validarTiposArquivoAceitos();
    if (erroUpload) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Tipos de arquivo obrigatórios',
        detail: erroUpload,
        life: 7000
      });
      return;
    }
    this.statusPublicacaoModal = 'publicado';
    this.modalPublicacaoVisivel = true;
  }
  confirmarPublicacaoModal() {
    this.modalPublicacaoVisivel = false;
    this.executarPublicacao(this.statusPublicacaoModal);
  }
  fecharModalPublicacao() {
    this.modalPublicacaoVisivel = false;
  }
  fecharModalErroPublicacao() {
    this.modalErroPublicacaoVisivel = false;
  }
  salvarAlteracoes() {
    if (!this.formInserir?.isValid) {
      this.formInserir?.form?.markAllAsTouched();
      this.messageService.add({
        severity: 'warn',
        summary: 'Atenção',
        detail: 'Preencha os campos obrigatórios antes de salvar.'
      });
      return;
    }
    if (!this.publicacaoId) {
      this.abrirModalErro('Não foi possível salvar as alterações', {
        status: '',
        error: {
          userMessage: 'ID da publicação não encontrado.'
        }
      });
      return;
    }
    if (this.formInserir?.gestorAlterado) {
      this._acaoPendenteGestor = () => this.executarSalvarAlteracoes();
      const normalizar = s => (s ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
      const nomeOrgaoAtual = this.formInserir.nomeOrgaoGestorAtual;
      const nomeOrgaoOriginal = this.formInserir.nomeOrgaoMantenedorOriginal;
      // orgaoAlterado = true quando os nomes de órgão são distintos (após normalização).
      // Fallback: quando um dos nomes não está disponível, usa a comparação de idOrgao.
      const orgaoAlterado = nomeOrgaoAtual != null && nomeOrgaoOriginal != null ? normalizar(nomeOrgaoAtual) !== normalizar(nomeOrgaoOriginal) : (() => {
        const ga = this.formInserir.gestorAtualObj;
        const go = this.formInserir.gestorOriginalObj;
        return ga?.idOrgao !== go?.idOrgao && !(ga?.idOrgao == null && go?.idOrgao == null);
      })();
      this.modalConfirmaGestorMensagem = orgaoAlterado ? 'O gestor selecionado pertence a outro órgão. Ao confirmar esta operação, o órgão responsável pelo conjunto de dados também será alterado. Deseja prosseguir?' : 'O Gestor Responsável pelo conjunto de dados foi alterado. Deseja continuar?';
      this.modalConfirmaGestorVisivel = true;
      return;
    }
    this.executarSalvarAlteracoes();
  }
  confirmarAlteracaoGestor() {
    this.modalConfirmaGestorVisivel = false;
    this._acaoPendenteGestor?.();
    this._acaoPendenteGestor = null;
  }
  cancelarAlteracaoGestor() {
    this.modalConfirmaGestorVisivel = false;
    this._acaoPendenteGestor = null;
  }
  executarSalvarAlteracoes() {
    this.isSalvandoAlteracoes = true;
    const payload = this.buildPayloadEdicaoPublicado();
    this.publicacaoService.editar(this.publicacaoId, payload).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.take)(1), (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.finalize)(() => {
      this.isSalvandoAlteracoes = false;
      this.cdr.detectChanges();
    })).subscribe({
      next: () => {
        this.formInserir?.confirmarSalvamentoGestor();
        this.modalSucessoAlteracaoVisivel = true;
      },
      error: err => {
        console.error('ERRO AO SALVAR PUBLICADO', err?.error ?? err);
        this.onErroSalvar(err);
      }
    });
  }
  fecharModalSucessoAlteracao() {
    this.modalSucessoAlteracaoVisivel = false;
    this.router.navigate(['/conjuntodedados']);
  }
  executarPublicacao(statusEfetivo) {
    if (!this.formInserir?.isValid) {
      this.formInserir?.form?.markAllAsTouched();
      this.messageService.add({
        severity: 'warn',
        summary: 'Atenção',
        detail: 'Preencha os campos obrigatórios antes de publicar.'
      });
      return;
    }
    const dadosRecursosComponent = this.formInserir?.dadosRecursosRef;
    if (!dadosRecursosComponent?.todosItensValidos()) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Dados e Recursos incompletos',
        detail: 'Preencha todos os campos obrigatórios dos Dados e Recursos antes de publicar.',
        life: 6000
      });
      return;
    }
    const erroUpload = this.validarTiposArquivoAceitos();
    if (erroUpload) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Tipos de arquivo obrigatórios',
        detail: erroUpload,
        life: 7000
      });
      return;
    }
    const statusMap = {
      publicado: 'PUBLICADO',
      privado: 'PRIVADO'
    };
    const statusApi = statusMap[statusEfetivo] ?? 'PUBLICADO';
    this.isPublicando = true;
    // Passo 1: salva via multipart (garante upload de arquivos e retorna ID)
    // Passo 2: publica via JSON com todos os campos do contrato
    this.rascunhoService.salvar(this.buildPayload('RASCUNHO')).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.take)(1), (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.switchMap)(res => {
      if (res?.id) {
        this.rascunhoId = res.id;
        this.router.navigate([], {
          relativeTo: this.route,
          queryParams: {
            id: res.id
          },
          replaceUrl: true
        });
      }
      return this.rascunhoService.publicar(this.rascunhoId, this.buildPayloadPublicar(statusApi));
    }), (0,rxjs__WEBPACK_IMPORTED_MODULE_0__.finalize)(() => this.isPublicando = false)).subscribe({
      next: () => {
        this.infoRight?.atualizarUltimaEdicao();
        this.onPublicadoComSucesso();
      },
      error: err => this.onErroPublicar(err)
    });
  }
  normalizarRascunhoClonado(dados) {
    const safe = dados && typeof dados === 'object' ? {
      ...dados
    } : {};
    if (typeof safe.titulo !== 'string') {
      safe.titulo = 'Sem título';
    }
    if (!Array.isArray(safe.tags)) {
      safe.tags = [];
    }
    if (!Array.isArray(safe.dadosRecursos)) {
      safe.dadosRecursos = [];
    }
    safe.dadosRecursos = safe.dadosRecursos.map(item => {
      if (!item || typeof item !== 'object') {
        return {};
      }
      return {
        ...item,
        nome: typeof item.nome === 'string' ? item.nome : '',
        descricao: typeof item.descricao === 'string' ? item.descricao : '',
        isDadoPrincipal: !!item.isDadoPrincipal,
        isBICorporativo: !!item.isBICorporativo,
        idUsuarioServico: item.idUsuarioServico ?? null,
        idTipoTecnologia: item.idTipoTecnologia ?? null,
        idFormatoTecnologia: item.idFormatoTecnologia ?? null,
        idEspacoTrabalho: item.idEspacoTrabalho ?? null,
        codigoRelatorio: item.codigoRelatorio ?? null,
        codigoExterno: item.codigoExterno ?? null,
        urlDocumento: item.urlDocumento ?? null,
        tipoUrl: item.tipoUrl ?? null,
        file: item.file ?? null
      };
    });
    return {
      dadosNormalizados: safe
    };
  }
  onRascunhoCarregado(dados) {
    const {
      dadosNormalizados
    } = this.normalizarRascunhoClonado(dados);
    this.tituloDado = dadosNormalizados.titulo;
    if (dadosNormalizados.idOrgaoUsuario != null) {
      this._idOrgaoUsuarioCarregado = Number(dadosNormalizados.idOrgaoUsuario);
    }
    if (this.infoRight) {
      this.infoRight.preencherComRascunho(dadosNormalizados);
    }
  }
  onToastRascunhoFechado() {
    this.mostrarToastRascunho = false;
    this.router.navigate(['/conjuntodedados']);
  }
  /** Fecha a modal de rascunho salvo e mantém o usuário na tela de edição. */
  onContinuarEditandoRascunho() {
    this.mostrarToastRascunho = false;
  }
  onToastPublicadoFechado() {
    this.mostrarToastPublicado = false;
    this.router.navigate(['/conjuntodedados']);
  }
  /** Fecha a modal de publicado (botão X) e navega para a lista de conjuntos. */
  onDispensarToastPublicado() {
    this.mostrarToastPublicado = false;
    this.router.navigate(['/conjuntodedados']);
  }
  onPublicadoComSucesso() {
    this.mostrarToastPublicado = true;
  }
  onErroSalvar(err) {
    this.abrirModalErro('Não foi possível salvar o rascunho', err);
  }
  onErroPublicar(err) {
    this.abrirModalErro('Não foi possível publicar', err);
  }
  abrirModalErro(titulo, err) {
    const body = err?.error;
    const mensagemTratada = this.extrairMensagemErroPublicacao(body) ?? 'Ocorreu um erro ao processar a solicitação.';
    this.erroPublicacaoModal = {
      titulo,
      statusCode: String(err?.status ?? ''),
      mensagem: mensagemTratada
    };
    this.modalErroPublicacaoVisivel = true;
  }
  extrairMensagemErroPublicacao(body) {
    const errors = Array.isArray(body?.errors) ? body.errors : [];
    const mensagens = errors.filter(msg => !!msg && msg.trim().length > 0).map(msg => String(msg).trim());
    let mensagem = mensagens.length > 0 ? mensagens[mensagens.length - 1] : body?.userMessage ?? body?.detail ?? body?.title ?? null;
    if (!mensagem) {
      return null;
    }
    mensagem = String(mensagem).trim();
    mensagem = mensagem.replace(/gov\.goias\.smart\.application\.[^:]+:\s*/gi, '');
    mensagem = mensagem.replace(/^(Falha na tentativa de publicação do rascunho\.\s*Detalhes:\s*)+/gi, '');
    mensagem = mensagem.replace(/^(Falha na tentativa de salvamento do rascunho\.\s*Detalhes:\s*)+/gi, '');
    mensagem = mensagem.replace(/\(a\)/gi, '');
    mensagem = mensagem.replace(/\s+/g, ' ').trim();
    return mensagem || null;
  }
  validarTiposArquivoAceitos() {
    const dados = this.formInserir?.formValue ?? {};
    const campos = dados.camposSolicitacaoAcesso ?? [];
    const camposSemTipo = campos.filter(c => c.tipoCampo === 'UPLOAD_ARQUIVO' && !(c.tiposArquivoAceitos ?? []).length);
    if (camposSemTipo.length === 0) {
      return null;
    }
    const nomes = camposSemTipo.map(c => `"${c.nomeCampo ?? c.nome ?? 'Campo'}"`).join(', ');
    return `Os campos de upload ${nomes} precisam ter ao menos um tipo de arquivo selecionado antes de publicar.`;
  }
  buildPayload(status) {
    const dados = this.formInserir?.formValue ?? {};
    return {
      id: this.rascunhoId ?? undefined,
      titulo: dados.titulo ?? '',
      idOrgaoCustodiante: dados.orgao ?? null,
      idOrgaoUsuario: this.infoRight?.isAdministrador && this._orgaoIdPainelSelecionado != null ? String(this._orgaoIdPainelSelecionado) : this._idOrgaoUsuarioCarregado != null ? String(this._idOrgaoUsuarioCarregado) : null,
      nomeOrgao: this._nomeOrgaoUsuario,
      gerarProcessoSei: dados.processoSei ?? false,
      codigoUnidadeSei: dados.codigoUnidadeSei ?? '',
      descCompletaConjunto: dados.descricao ?? '',
      condicoesUso: dados.condicoes || null,
      tipoAcesso: this.mapTipoAcesso(dados.tipoAcesso),
      status,
      idProduto: this.infoRight?.produtoSelecionado ?? null,
      idAreaTematica: this.infoRight?.areaSelecionada ?? null,
      tags: this.infoRight?.tags ?? [],
      dadosRecursos: this.buildDadosRecursos(dados.items),
      camposFormulario: this.buildCamposFormulario(dados.camposSolicitacaoAcesso),
      idOrgaoMantenedor: this._orgaoIdPainelSelecionado ?? null,
      usuarioMantenedorId: dados.gestorResponsavel ?? this._idUsuarioAtual ?? null,
      caminhoImagemCapa: this.infoRight?.imagemCapaUrl ?? null,
      idMidia: this.infoRight?.idMidia ?? null
    };
  }
  buildPayloadPublicar(status) {
    const dados = this.formInserir?.formValue ?? {};
    const tipoAcesso = this.mapTipoAcesso(dados.tipoAcesso);
    return {
      id: this.rascunhoId ?? null,
      titulo: dados.titulo ?? '',
      descCompletaConjunto: dados.descricao ?? '',
      condicoesUso: dados.condicoes || null,
      codigoUnidadeSei: dados.codigoUnidadeSei ?? '',
      gerarProcessamentoSei: dados.processoSei ?? false,
      idUsuarioMantenedor: dados.gestorResponsavel ?? this._idUsuarioAtual ?? null,
      idOrgaoUsuario: this.infoRight?.isAdministrador && this._orgaoIdPainelSelecionado != null ? this._orgaoIdPainelSelecionado : this._idOrgaoUsuarioCarregado ?? null,
      nomeOrgao: this._nomeOrgaoUsuario,
      status,
      idProduto: this.infoRight?.produtoSelecionado ?? null,
      idAreaTematica: this.infoRight?.areaSelecionada ?? null,
      tags: this.infoRight?.tags ?? [],
      tipoAcesso,
      tipoAcessoEnum: tipoAcesso,
      dadosRecursos: this.buildDadosRecursosParaPublicar(dados.items),
      camposFormulario: this.buildCamposFormularioParaPublicar(dados.camposSolicitacaoAcesso),
      caminhoImagemCapa: this.infoRight?.imagemCapaUrl ?? null,
      idMidia: this.infoRight?.idMidia ?? null
    };
  }
  buildDadosRecursosParaPublicar(items) {
    if (!items?.length) {
      return [];
    }
    return items.map(item => ({
      nome: item.name ?? '',
      isDadoPrincipal: item.isMain ?? false,
      descricao: item.description ?? '',
      isBICorporativo: item.isCorporateBI ?? false,
      idUsuarioServico: item.serviceUser ?? null,
      idTipoDadoRecurso: item.resourceType ?? null,
      idFormato: item.dataFormat ?? null,
      workspaceId: item.workspaceId ?? null,
      reportId: item.reportId ?? null,
      idExterno: item.externalCode ?? null,
      urlDocumento: (item.url ?? '').trim() || null
    }));
  }
  buildCamposFormularioParaPublicar(campos) {
    if (!campos?.length) {
      return [];
    }
    return campos.map(c => {
      const nomeCampo = (c.nomeCampo ?? c.nome ?? '').toString().trim();
      const descricao = (c.descCampo ?? c.descricao ?? c.nomeCampo ?? c.nome ?? '').toString().trim() || nomeCampo;
      const tipoArquivoAceito = c.tipoCampo === 'UPLOAD_ARQUIVO' ? (c.tiposArquivoAceitos ?? []).map(ext => ext.replace(/^\./, '').toUpperCase()) : [];
      return {
        nome: nomeCampo,
        descricao,
        urlDocumento: c.arquivoTemplate instanceof File ? null : c.urlDocumento || null,
        numrMaximoCaractere: c.numrMaximoCaractere ?? c.maxCaracteres ?? null,
        descTextoExplicativo: c.descTextoExplicativo ?? c.textoExplicativo ?? '',
        tipoCampo: c.tipoCampo ?? null,
        tipoArquivoAceito,
        indiCampoObrigatorio: c.obrigatorio ? 'SIM' : 'NAO'
      };
    });
  }
  buildPayloadEdicaoPublicado() {
    const dados = this.formInserir?.formValue ?? {};
    const descricao = dados.descricao ?? '';
    const titulo = dados.titulo ?? '';
    const camposFormulario = this.buildCamposFormularioPublicado(dados.camposSolicitacaoAcesso);
    const payload = {
      titulo,
      infoNome: titulo,
      descCompletaConjunto: descricao,
      tipoAcesso: (0,src_app_shared_utils_tipo_acesso_util__WEBPACK_IMPORTED_MODULE_3__.toTipoAcessoEnum)(dados.tipoAcesso),
      idOrgaoCustodiante: dados.orgao ?? null,
      condicoesUso: dados.condicoes || null,
      status: this.statusAtual === 'privado' ? 'PRIVADO' : 'PUBLICADO',
      infoPrivado: this.statusAtual === 'privado' ? 'S' : 'N',
      idAreaTematica: this.infoRight?.areaSelecionada ?? null,
      idProduto: this.infoRight?.produtoSelecionado ?? null,
      gerarProcessoSei: dados.processoSei ?? false,
      codigoUnidadeSei: dados.codigoUnidadeSei || null,
      tags: this.infoRight?.tags ?? [],
      caminhoImagemCapa: this.infoRight?.imagemCapaUrl ?? null,
      idOrgaoMantenedor: this._orgaoIdPainelSelecionado ?? null,
      idOrgaoUsuario: this.infoRight?.isAdministrador && this._orgaoIdPainelSelecionado != null ? this._orgaoIdPainelSelecionado : this._idOrgaoUsuarioCarregado ?? null,
      usuarioMantenedorId: this.infoRight?.isAdministrador ? dados.gestorResponsavel ?? null : null,
      idMidia: this.infoRight?.idMidia ?? null,
      dadosRecursos: this.buildDadosRecursosPublicado(dados.items)
    };
    if (camposFormulario.length > 0) {
      payload.camposFormulario = camposFormulario;
    }
    return payload;
  }
  buildCamposFormulario(campos) {
    if (!campos?.length) {
      return [];
    }
    return campos.map(c => {
      const isUploadArquivo = c.tipoCampo === 'UPLOAD_ARQUIVO';
      const tiposArquivoAceito = isUploadArquivo ? (c.tiposArquivoAceitos ?? []).map(ext => ext.replace(/^\./, '').toUpperCase()) : [];
      const nomeCampo = (c.nomeCampo ?? c.nome ?? '').toString().trim();
      const descricaoCampo = (c.descCampo ?? c.descricao ?? c.textoExplicativo ?? c.nomeCampo ?? c.nome ?? '').toString().trim() || nomeCampo;
      return {
        nome: nomeCampo,
        nomeCampo,
        tipoCampo: c.tipoCampo ?? null,
        descricao: descricaoCampo,
        descCampo: descricaoCampo,
        indiCampoObrigatorio: c.obrigatorio ? 'SIM' : 'NAO',
        ...(isUploadArquivo ? {
          tipoArquivoAceito: tiposArquivoAceito,
          file: c.arquivoTemplate instanceof File ? c.arquivoTemplate : null,
          // URL completa preservada no FormGroup; reenviada quando
          // não há novo arquivo sendo feito upload.
          urlDocumento: c.arquivoTemplate instanceof File ? null : c.urlDocumento || null
        } : {}),
        textoExplicativo: c.descTextoExplicativo ?? c.textoExplicativo ?? '',
        maxCaracteres: c.numrMaximoCaractere ?? c.maxCaracteres ?? null
      };
    });
  }
  buildCamposFormularioPublicado(campos) {
    if (!campos?.length) {
      return [];
    }
    return campos.map(c => {
      const tipoCampo = c.tipoCampo ?? null;
      const isUploadArquivo = tipoCampo === 'UPLOAD_ARQUIVO';
      const nomeCampo = (c.nomeCampo ?? c.nome ?? '').toString().trim();
      const descricaoCampo = (c.descCampo ?? c.descricao ?? c.textoExplicativo ?? c.nomeCampo ?? c.nome ?? '').toString().trim() || nomeCampo;
      const tipoArquivoAceito = isUploadArquivo ? this.normalizarExtensoesArquivo(c.tiposArquivoAceitos ?? c.tipoArquivoAceito ?? c.tipoArquivoAceitoOriginal ?? []) : undefined;
      return {
        id: c.id ?? null,
        idCampoFormulario: c.idCampoFormulario ?? c.id ?? c.codigo ?? c.idCampo ?? null,
        codigo: c.codigo ?? null,
        idCampo: c.idCampo ?? null,
        nome: nomeCampo,
        nomeCampo,
        tipoCampo,
        descricao: descricaoCampo,
        descCampo: descricaoCampo,
        indiCampoObrigatorio: c.obrigatorio ? 'SIM' : 'NAO',
        tipoArquivoAceito,
        // Se há novo arquivo sendo feito upload, o backend gera uma nova URL
        // e ignora urlDocumento. Caso contrário, reenvia a URL completa do
        // S3 que foi preservada no FormGroup (campo urlDocumento).
        urlDocumento: c.arquivoTemplate instanceof File ? null : c.urlDocumento || null,
        file: isUploadArquivo && c.arquivoTemplate instanceof File ? c.arquivoTemplate : null,
        textoExplicativo: c.descTextoExplicativo ?? c.textoExplicativo ?? '',
        maxCaracteres: c.numrMaximoCaractere ?? c.maxCaracteres ?? null
      };
    });
  }
  normalizarExtensoesArquivo(valor) {
    if (!valor) {
      return [];
    }
    const lista = Array.isArray(valor) ? valor : String(valor).split(',').map(item => item.trim());
    return lista.map(ext => String(ext).replace(/^\./, '').trim().toUpperCase()).filter(Boolean);
  }
  buildDadosRecursos(items) {
    if (!items || items.length === 0) {
      return [];
    }
    return items.map(item => {
      const temUrl = !!(item.url ?? '').trim();
      const fileExt = item.file instanceof File ? item.file.name.split('.').pop() || null : null;
      const recurso = {
        nome: item.name ?? '',
        isDadoPrincipal: item.isMain ?? false,
        descricao: item.description ?? '',
        isBICorporativo: item.isCorporateBI ?? false,
        idUsuarioServico: item.serviceUser ?? null,
        idTipoTecnologia: item.resourceType ?? null,
        idFormatoTecnologia: item.dataFormat ?? null,
        idEspacoTrabalho: item.workspaceId ?? null,
        codigoRelatorio: item.reportId ?? null,
        codigoExterno: item.externalCode ?? null,
        urlDocumento: temUrl ? item.url : null,
        tipoUrl: temUrl ? 'EXTERNO' : fileExt,
        file: item.file instanceof File ? item.file : null
      };
      Object.keys(recurso).forEach(key => {
        const val = recurso[key];
        if (val === null || val === '') {
          delete recurso[key];
        }
      });
      return recurso;
    });
  }
  mapTipoAcesso(valor) {
    const validos = ['AMPLO', 'INSTITUCIONAL', 'INSTITUCIONAL_DADOS_PESSOAS', 'ESPECIFICO'];
    const normalizado = (valor ?? '').trim().toUpperCase();
    return validos.includes(normalizado) ? normalizado : 'AMPLO';
  }
  mapTipoAcessoNumerico(valor) {
    const mapa = {
      AMPLO: 1,
      INSTITUCIONAL: 2,
      INSTITUCIONAL_DADOS_PESSOAS: 3,
      ESPECIFICO: 4
    };
    return mapa[(valor ?? '').trim().toUpperCase()] ?? 1;
  }
  buildDadosRecursosPublicado(items) {
    if (!items || items.length === 0) {
      return [];
    }
    return items.map(item => {
      const recurso = {
        id: item.id ?? null,
        nome: item.name ?? '',
        descricao: item.description ?? null,
        isDadoPrincipal: item.isMain ?? false,
        idTipoTecnologia: item.resourceType ?? null,
        idFormatoTecnologia: item.dataFormat ?? null,
        isBICorporativo: item.isCorporateBI ?? false,
        idEspacoTrabalho: item.workspaceId ?? null,
        codigoRelatorio: item.reportId ?? null,
        codigoExterno: item.externalCode ?? null,
        urlDocumento: (item.url ?? '').trim() || null,
        idUsuarioServico: item.serviceUser ?? null,
        tipoUrl: item.tipoUrl ?? null,
        file: item.file instanceof File ? item.file : null
      };
      Object.keys(recurso).forEach(key => {
        const valor = recurso[key];
        if (valor === null || valor === undefined || valor === '') {
          delete recurso[key];
        }
      });
      return recurso;
    });
  }
  static {
    this.ɵfac = function InserirConjDadosComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || InserirConjDadosComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_5__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_5__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](primeng_api__WEBPACK_IMPORTED_MODULE_7__.MessageService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](src_app_modules_core_services_conjunto_dados_conjunto_dados_rascunho_service__WEBPACK_IMPORTED_MODULE_8__.ConjuntoDadoRascunhoService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](src_app_modules_core_services_conjunto_dados_conjunto_dados_publicacao_service__WEBPACK_IMPORTED_MODULE_9__.ConjuntoDadoPublicacaoService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_10__.UsuarioService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_4__.ChangeDetectorRef));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
      type: InserirConjDadosComponent,
      selectors: [["app-inserir-conj-dados"]],
      viewQuery: function InserirConjDadosComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵviewQuery"](_c0, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵviewQuery"](_c1, 5);
        }
        if (rf & 2) {
          let _t;
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵloadQuery"]()) && (ctx.formInserir = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵloadQuery"]()) && (ctx.infoRight = _t.first);
        }
      },
      standalone: false,
      decls: 48,
      vars: 37,
      consts: [["formInserir", ""], ["infoRight", ""], ["position", "top-right", "styleClass", "custom-toast"], [3, "fechado", "editando", 4, "ngIf"], [3, "statusPublicado", "fechado", "dispensado", 4, "ngIf"], [1, "content"], [1, "header"], [1, "header-content"], ["aria-label", "Breadcrumb", 1, "breadcrumb"], ["routerLink", "/portal/home", "aria-label", "Ir para p\u00E1gina inicial", 1, "breadcrumb-home"], ["aria-hidden", "true", 1, "pi", "pi-home", "breadcrumb-home-icon"], [1, "breadcrumb-separator"], ["routerLink", "/conjuntodedados", 1, "breadcrumb-link"], [4, "ngIf"], [1, "title"], [1, "inserir-layout"], [1, "inserir-layout__main"], [3, "dadosRascunhoCarregado", "gestorOrgaoIdChange", "rascunhoId", "publicacaoId", "statusAtual"], [1, "inserir-layout__aside"], [3, "statusChange", "salvarRascunhoEvent", "orgaoIdChange", "carregandoDados"], [1, "footer-acoes"], ["class", "modal-overlay", 3, "click", 4, "ngIf"], ["styleClass", "custom-delete-dialog custom-error-dialog", 3, "visibleChange", "visible", "modal", "closable", "draggable", "resizable", "baseZIndex"], ["pTemplate", "header"], [1, "delete-dialog-content", "error-dialog-content"], [1, "delete-message"], ["class", "error-status", 4, "ngIf"], [1, "delete-actions"], ["label", "Entendi", "styleClass", "btn-confirmar-verde", 3, "onClick"], ["styleClass", "custom-delete-dialog", 3, "visibleChange", "visible", "modal", "closable", "draggable", "resizable", "baseZIndex"], [1, "delete-dialog-content"], ["label", "OK", "styleClass", "btn-confirmar-verde", 3, "onClick"], [3, "fechado", "editando"], [3, "fechado", "dispensado", "statusPublicado"], [1, "breadcrumb-current"], ["type", "button", 1, "btn-publicar", 3, "click", "disabled"], ["class", "pi pi-spin pi-spinner", "style", "margin-right: 6px", 4, "ngIf"], [1, "pi", "pi-spin", "pi-spinner", 2, "margin-right", "6px"], ["type", "button", 1, "btn-rascunho", 3, "click", "disabled"], [1, "modal-overlay", 3, "click"], [1, "modal-publicacao", 3, "click"], [1, "modal-publicacao__header"], [1, "modal-publicacao__titulo"], ["type", "button", "aria-label", "Fechar", 1, "modal-publicacao__fechar", 3, "click"], [1, "pi", "pi-times"], [1, "modal-publicacao__subtitulo"], [1, "modal-publicacao__opcoes", 2, "justify-content", "flex-end", "margin-bottom", "0"], ["type", "button", 1, "modal-publicacao__btn-confirmar", 2, "width", "auto", "padding", "1.2rem 2.4rem", "background", "#fff", "color", "#374151", "border", "1px solid #d1d5db", 3, "click"], ["type", "button", 1, "modal-publicacao__btn-confirmar", 2, "width", "auto", "padding", "1.2rem 2.4rem", 3, "click"], [1, "modal-publicacao__opcoes"], [1, "modal-publicacao__opcao"], ["type", "radio", "name", "statusPublicacao", "value", "privado", 3, "ngModelChange", "ngModel"], [1, "modal-publicacao__opcao-info"], [1, "modal-publicacao__opcao-label"], [1, "modal-publicacao__opcao-desc"], ["type", "radio", "name", "statusPublicacao", "value", "publicado", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "modal-publicacao__btn-confirmar", 3, "click", "disabled"], [1, "custom-header"], [1, "delete-title"], ["type", "button", 1, "custom-close-btn", 3, "click"], ["src", "assets/images/close.svg", "alt", "Fechar"], [1, "error-status"], ["type", "button", "aria-label", "Fechar", 1, "custom-close-btn", 3, "click"]],
      template: function InserirConjDadosComponent_Template(rf, ctx) {
        if (rf & 1) {
          const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "p-toast", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](1, InserirConjDadosComponent_app_sucesso_rascunho_1_Template, 1, 0, "app-sucesso-rascunho", 3)(2, InserirConjDadosComponent_app_sucesso_publicado_2_Template, 1, 1, "app-sucesso-publicado", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](3, "div", 5)(4, "div", 6)(5, "div", 7)(6, "nav", 8)(7, "a", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](8, "i", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](9, "span", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](10, ">");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](11, "a", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](12, " Conjunto de Dados ");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](13, InserirConjDadosComponent_ng_container_13_Template, 5, 1, "ng-container", 13)(14, InserirConjDadosComponent_ng_container_14_Template, 5, 0, "ng-container", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](15, "h1", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](16, InserirConjDadosComponent_ng_container_16_Template, 2, 0, "ng-container", 13)(17, InserirConjDadosComponent_ng_container_17_Template, 4, 5, "ng-container", 13)(18, InserirConjDadosComponent_ng_container_18_Template, 4, 5, "ng-container", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](19, "div", 15)(20, "div", 16)(21, "app-form-inserir", 17, 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("dadosRascunhoCarregado", function InserirConjDadosComponent_Template_app_form_inserir_dadosRascunhoCarregado_21_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx.onRascunhoCarregado($event));
          })("gestorOrgaoIdChange", function InserirConjDadosComponent_Template_app_form_inserir_gestorOrgaoIdChange_21_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx.onOrgaoIdChange($event));
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](23, "div", 18)(24, "app-info-right", 19, 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("statusChange", function InserirConjDadosComponent_Template_app_info_right_statusChange_24_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx.onStatusChange($event));
          })("salvarRascunhoEvent", function InserirConjDadosComponent_Template_app_info_right_salvarRascunhoEvent_24_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx.salvarRascunho());
          })("orgaoIdChange", function InserirConjDadosComponent_Template_app_info_right_orgaoIdChange_24_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx.onOrgaoIdChange($event));
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](26, "div", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](27, InserirConjDadosComponent_ng_container_27_Template, 4, 3, "ng-container", 13)(28, InserirConjDadosComponent_ng_container_28_Template, 7, 6, "ng-container", 13)(29, InserirConjDadosComponent_ng_container_29_Template, 4, 3, "ng-container", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](30, InserirConjDadosComponent_div_30_Template, 14, 1, "div", 21)(31, InserirConjDadosComponent_div_31_Template, 14, 0, "div", 21)(32, InserirConjDadosComponent_div_32_Template, 27, 5, "div", 21);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](33, "p-dialog", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayListener"]("visibleChange", function InserirConjDadosComponent_Template_p_dialog_visibleChange_33_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r1);
            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayBindingSet"](ctx.modalErroPublicacaoVisivel, $event) || (ctx.modalErroPublicacaoVisivel = $event);
            return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"]($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](34, InserirConjDadosComponent_ng_template_34_Template, 5, 1, "ng-template", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](35, "div", 24)(36, "p", 25);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](37);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](38, InserirConjDadosComponent_div_38_Template, 2, 1, "div", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](39, "div", 27)(40, "p-button", 28);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("onClick", function InserirConjDadosComponent_Template_p_button_onClick_40_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx.fecharModalErroPublicacao());
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](41, "p-dialog", 29);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayListener"]("visibleChange", function InserirConjDadosComponent_Template_p_dialog_visibleChange_41_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r1);
            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayBindingSet"](ctx.modalSucessoAlteracaoVisivel, $event) || (ctx.modalSucessoAlteracaoVisivel = $event);
            return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"]($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](42, InserirConjDadosComponent_ng_template_42_Template, 5, 0, "ng-template", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](43, "div", 30)(44, "p", 25);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](45, " O conjunto de dados foi alterado com sucesso. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](46, "div", 27)(47, "p-button", 31);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("onClick", function InserirConjDadosComponent_Template_p_button_onClick_47_listener() {
            _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r1);
            return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx.fecharModalSucessoAlteracao());
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()()();
        }
        if (rf & 2) {
          let tmp_12_0;
          const formInserir_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵreference"](22);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.mostrarToastRascunho);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.mostrarToastPublicado);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](11);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", (ctx.rascunhoId || ctx.publicacaoId) && ctx.tituloDado);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", !ctx.rascunhoId && !ctx.publicacaoId);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", !ctx.rascunhoId && !ctx.publicacaoId);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.rascunhoId);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.publicacaoId);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("rascunhoId", ctx.rascunhoId)("publicacaoId", ctx.publicacaoId)("statusAtual", ctx.statusAtual);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("carregandoDados", (tmp_12_0 = formInserir_r13 == null ? null : formInserir_r13.isLoading) !== null && tmp_12_0 !== undefined ? tmp_12_0 : false);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.isEdicaoPublicado);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", !ctx.isEdicaoPublicado && ctx.isStatusRascunho);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", !ctx.isEdicaoPublicado && !ctx.isStatusRascunho);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.modalConfirmaGestorVisivel);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.modalConfirmaPowerBiVisivel);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.modalPublicacaoVisivel);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵstyleMap"](_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpureFunction0"](35, _c2));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayProperty"]("visible", ctx.modalErroPublicacaoVisivel);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("modal", true)("closable", false)("draggable", false)("resizable", false)("baseZIndex", 11000);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", ctx.erroPublicacaoModal.mensagem, " ");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.erroPublicacaoModal.statusCode);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵstyleMap"](_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpureFunction0"](36, _c3));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtwoWayProperty"]("visible", ctx.modalSucessoAlteracaoVisivel);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("modal", true)("closable", false)("draggable", false)("resizable", false)("baseZIndex", 11000);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_11__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_12__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_12__.RadioControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_12__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_12__.NgModel, _angular_router__WEBPACK_IMPORTED_MODULE_6__.RouterLink, _shared_components_alert_sucesso_sucesso_rascunho_sucesso_rascunho_component__WEBPACK_IMPORTED_MODULE_13__.SucessoRascunhoComponent, _shared_components_alert_sucesso_sucesso_publicado_sucesso_publicado_component__WEBPACK_IMPORTED_MODULE_14__.SucessoPublicadoComponent, primeng_api__WEBPACK_IMPORTED_MODULE_7__.PrimeTemplate, primeng_toast__WEBPACK_IMPORTED_MODULE_15__.Toast, primeng_dialog__WEBPACK_IMPORTED_MODULE_16__.Dialog, primeng_button__WEBPACK_IMPORTED_MODULE_17__.Button, _form_inserir_form_inserir_component__WEBPACK_IMPORTED_MODULE_18__.FormInserirComponent, _info_right_info_right_component__WEBPACK_IMPORTED_MODULE_19__.InfoRightComponent, _angular_common__WEBPACK_IMPORTED_MODULE_11__.LowerCasePipe, _angular_common__WEBPACK_IMPORTED_MODULE_11__.TitleCasePipe],
      styles: [".content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  width: 100%;\n  color: #36434d;\n}\n\n.header[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  align-items: flex-end;\n  width: 100%;\n  height: 100%;\n  background: #038e57;\n  padding-bottom: 2rem;\n}\n\n.header-content[_ngcontent-%COMP%] {\n  margin: 50px 7rem;\n  width: 100%;\n}\n\n.header[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  color: #fff;\n  font-size: 6.4rem;\n  font-weight: 700;\n  margin: 1rem 0 0 0;\n}\n\n.breadcrumb[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.8rem;\n  font-size: 1.6rem;\n  margin-bottom: 0.5rem;\n}\n\n.breadcrumb-home[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  color: #ffffff;\n  text-decoration: none;\n  transition: all 0.2s ease;\n}\n.breadcrumb-home[_ngcontent-%COMP%]:hover, .breadcrumb-home[_ngcontent-%COMP%]:focus {\n  text-decoration: underline;\n}\n.breadcrumb-home[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n}\n\n.breadcrumb-link[_ngcontent-%COMP%] {\n  color: #ffffff;\n  font-weight: 400;\n  text-decoration: none;\n  transition: all 0.2s ease;\n}\n.breadcrumb-link[_ngcontent-%COMP%]:hover, .breadcrumb-link[_ngcontent-%COMP%]:focus {\n  text-decoration: underline;\n}\n\n.breadcrumb-separator[_ngcontent-%COMP%], \n.breadcrumb-current[_ngcontent-%COMP%] {\n  color: #ffffff;\n  font-weight: 400;\n}\n\n.breadcrumb-home-icon[_ngcontent-%COMP%] {\n  width: 1.8rem;\n  height: 1.8rem;\n  display: inline-block;\n  object-fit: contain;\n}\n\n.inserir-layout[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 2.4rem;\n  width: 100%;\n  padding: 0 7rem;\n  box-sizing: border-box;\n}\n.inserir-layout__main[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n}\n.inserir-layout__aside[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  padding-top: 3rem;\n}\n\napp-form-inserir[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 3rem 0 0;\n  box-sizing: border-box;\n}\n\n.footer-acoes[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  gap: 1.2rem;\n  padding: 2.4rem 7rem;\n  width: 100%;\n  box-sizing: border-box;\n}\n\n.btn-rascunho[_ngcontent-%COMP%] {\n  height: 4rem;\n  padding: 0 2rem;\n  background: transparent;\n  border: 0.1rem solid #28c76f;\n  border-radius: 0.6rem;\n  font-family: \"Public Sans\", sans-serif;\n  font-size: 1.7rem;\n  font-weight: 500;\n  line-height: 2.2rem;\n  letter-spacing: 0.043rem;\n  vertical-align: middle;\n  color: #28c76f;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 0.2s, color 0.2s;\n}\n.btn-rascunho[_ngcontent-%COMP%]:hover {\n  background-color: rgba(40, 199, 111, 0.06);\n}\n.btn-rascunho[_ngcontent-%COMP%]:active {\n  background-color: rgba(40, 199, 111, 0.14);\n}\n.btn-rascunho[_ngcontent-%COMP%]:disabled {\n  opacity: 0;\n  pointer-events: none;\n}\n\n.btn-publicar[_ngcontent-%COMP%] {\n  height: 4rem;\n  padding: 0 2rem;\n  background-color: #038e57;\n  border: none;\n  border-radius: 0.6rem;\n  font-family: \"Public Sans\", sans-serif;\n  font-size: 1.7rem;\n  font-weight: 500;\n  line-height: 2.2rem;\n  letter-spacing: 0.043rem;\n  vertical-align: middle;\n  color: #fff;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 0.2s;\n}\n.btn-publicar[_ngcontent-%COMP%]:hover {\n  background-color: rgb(2.155862069, 102.044137931, 62.52);\n}\n.btn-publicar[_ngcontent-%COMP%]:active {\n  background-color: rgb(1.5227586207, 72.0772413793, 44.16);\n}\n\n.btn-salvar-alteracoes[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  background-color: #027548;\n  color: #ffffff;\n  border: none;\n  border-radius: 4px;\n  padding: 0 16px;\n  height: 40px;\n  font-weight: 600;\n  font-size: 14px;\n  cursor: pointer;\n}\n\n.btn-salvar-alteracoes[_ngcontent-%COMP%]:hover {\n  background-color: #027548;\n}\n\n.btn-salvar-alteracoes[_ngcontent-%COMP%]:disabled {\n  background-color: #9bbfbb;\n  cursor: not-allowed;\n}\n\n@media (max-width: 600px) {\n  .footer-acoes[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n    padding: 2.4rem 2rem;\n  }\n  .btn-rascunho[_ngcontent-%COMP%], \n   .btn-publicar[_ngcontent-%COMP%] {\n    width: 100%;\n    text-align: center;\n  }\n}\n@media (max-width: 768px) {\n  .header-content[_ngcontent-%COMP%] {\n    margin: 0 2rem;\n  }\n  .header[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n    font-size: 4.8rem;\n  }\n  .breadcrumb[_ngcontent-%COMP%] {\n    font-size: 1.4rem;\n  }\n  .inserir-layout[_ngcontent-%COMP%] {\n    padding: 0 2rem;\n  }\n}\n@media (max-width: 1024px) {\n  .header[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n    font-size: 5.4rem;\n  }\n  .header-content[_ngcontent-%COMP%] {\n    margin: 0 4rem;\n  }\n  .inserir-layout[_ngcontent-%COMP%] {\n    flex-direction: column;\n    padding: 0 4rem;\n  }\n  .inserir-layout__aside[_ngcontent-%COMP%] {\n    width: 100%;\n    padding-top: 0;\n  }\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.45);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n}\n\n.modal-publicacao[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 1.2rem;\n  padding: 3.2rem 3.2rem 2.8rem;\n  width: 46rem;\n  max-width: calc(100vw - 4rem);\n  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);\n  position: relative;\n}\n.modal-publicacao__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 1.6rem;\n  margin-bottom: 1.2rem;\n}\n.modal-publicacao__titulo[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  font-weight: 700;\n  color: #1a2935;\n  margin: 0;\n  line-height: 1.3;\n}\n.modal-publicacao__fechar[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  cursor: pointer;\n  color: #666;\n  padding: 0.4rem;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  transition: color 0.2s;\n}\n.modal-publicacao__fechar[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n}\n.modal-publicacao__fechar[_ngcontent-%COMP%]:hover {\n  color: #1a2935;\n}\n.modal-publicacao__subtitulo[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  color: #4a5568;\n  margin: 0 0 2.4rem;\n}\n.modal-publicacao__opcoes[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  gap: 1.6rem;\n  margin-bottom: 2.8rem;\n}\n.modal-publicacao__opcao[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n  cursor: pointer;\n}\n.modal-publicacao__opcao[_ngcontent-%COMP%]   input[type=radio][_ngcontent-%COMP%] {\n  margin-top: 0.3rem;\n  width: 1.8rem;\n  height: 1.8rem;\n  flex-shrink: 0;\n  accent-color: #038e57;\n  cursor: pointer;\n}\n.modal-publicacao__opcao-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.2rem;\n}\n.modal-publicacao__opcao-label[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n  font-weight: 600;\n  color: #1a2935;\n}\n.modal-publicacao__opcao-desc[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n  color: #718096;\n}\n.modal-publicacao__btn-confirmar[_ngcontent-%COMP%] {\n  width: 100%;\n  background: #038e57;\n  color: #fff;\n  border: none;\n  border-radius: 0.8rem;\n  padding: 1.4rem 2rem;\n  font-size: 1.5rem;\n  font-weight: 600;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: background 0.2s, opacity 0.2s;\n}\n.modal-publicacao__btn-confirmar[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #026e44;\n}\n.modal-publicacao__btn-confirmar[_ngcontent-%COMP%]:disabled {\n  opacity: 0.65;\n  cursor: not-allowed;\n}\n\n[_nghost-%COMP%]     .custom-delete-dialog .p-dialog {\n  border-radius: 16px !important;\n  overflow: hidden !important;\n  box-shadow: 0 18px 45px rgba(0, 0, 0, 0.18) !important;\n}\n\n[_nghost-%COMP%]     .custom-delete-dialog .p-dialog-header {\n  padding: 0 !important;\n  border-bottom: 1px solid #d9e2ec !important;\n  background: #fff !important;\n}\n\n[_nghost-%COMP%]     .custom-delete-dialog .p-dialog-content {\n  padding: 0 !important;\n  background: #fff !important;\n}\n\n.custom-header[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 100px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0 3.2rem;\n  box-sizing: border-box;\n}\n\n.delete-title[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 700;\n  color: #23272f;\n  line-height: 1.2;\n}\n\n.custom-close-btn[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  padding: 0;\n  width: 2.4rem !important;\n  height: 2.4rem !important;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n}\n.custom-close-btn[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 2.4rem;\n  height: 2.4rem;\n  display: block;\n}\n.custom-close-btn[_ngcontent-%COMP%]:hover {\n  opacity: 0.7;\n}\n\n.delete-dialog-content[_ngcontent-%COMP%] {\n  padding: 4rem 3.2rem 3.2rem;\n  min-height: 170px;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  box-sizing: border-box;\n}\n\n.delete-message[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.8rem;\n  line-height: 1.5;\n  color: #3a4756;\n  max-width: 100%;\n}\n\n.delete-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 1.4rem;\n  margin-top: 4rem;\n}\n\n[_nghost-%COMP%]     .btn-cancelar .p-button {\n  background: #fff !important;\n  border: 1px solid #038e57 !important;\n  color: #038e57 !important;\n  height: 4.8rem !important;\n  padding: 0 2.8rem !important;\n  border-radius: 0.8rem !important;\n  font-size: 1.6rem !important;\n  font-weight: 600 !important;\n}\n\n[_nghost-%COMP%]     .btn-confirmar-verde .p-button {\n  background: #038e57 !important;\n  border: 1px solid #038e57 !important;\n  color: #fff !important;\n  height: 4.8rem !important;\n  min-width: 18rem !important;\n  padding: 0 2.8rem !important;\n  border-radius: 0.8rem !important;\n  font-size: 1.6rem !important;\n  font-weight: 600 !important;\n}\n\n[_nghost-%COMP%]     .btn-confirmar-verde .p-button:hover {\n  background: #027a4b !important;\n  border-color: #027a4b !important;\n}\n\n.error-status[_ngcontent-%COMP%] {\n  margin-top: 8px;\n}"]
    });
  }
}

/***/ },

/***/ 96304
/*!*************************************************************************************************************************!*\
  !*** ./src/app/pages/conjunto-de-dados/components/listar-conj-dados/confirmar-exclusao/confirmar-exclusao.component.ts ***!
  \*************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ConfirmarExclusaoComponent: () => (/* binding */ ConfirmarExclusaoComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ 16213);



function ConfirmarExclusaoComponent_strong_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "strong", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"]("\"", ctx_r0.tituloConjunto, "\"");
  }
}
function ConfirmarExclusaoComponent_i_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "i", 14);
  }
}
class ConfirmarExclusaoComponent {
  constructor() {
    this.tipoConjunto = 'publicado';
    this.tituloConjunto = '';
    this.isExcluindo = false;
    this.confirmado = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
    this.cancelado = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
  }
  get mensagemPrefixo() {
    return this.tipoConjunto === 'rascunho' ? 'Tem certeza que deseja excluir o rascunho' : 'Tem certeza que deseja excluir o conjunto de dados';
  }
  get titulo() {
    return this.tipoConjunto === 'rascunho' ? 'Excluir Rascunho' : 'Deseja Excluir Conjunto?';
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
    this.ɵfac = function ConfirmarExclusaoComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ConfirmarExclusaoComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: ConfirmarExclusaoComponent,
      selectors: [["app-confirmar-exclusao"]],
      inputs: {
        tipoConjunto: "tipoConjunto",
        tituloConjunto: "tituloConjunto",
        isExcluindo: "isExcluindo"
      },
      outputs: {
        confirmado: "confirmado",
        cancelado: "cancelado"
      },
      standalone: false,
      decls: 18,
      vars: 8,
      consts: [[1, "overlay", 3, "click"], ["role", "dialog", "aria-modal", "true", "aria-labelledby", "dialog-titulo", 1, "dialog", 3, "click"], [1, "dialog-header"], ["id", "dialog-titulo", 1, "dialog-titulo"], ["type", "button", "aria-label", "Fechar", 1, "dialog-fechar", 3, "click", "disabled"], ["aria-hidden", "true", 1, "pi", "pi-times-circle"], [1, "dialog-divisor"], [1, "dialog-mensagem"], ["class", "dialog-nome-conjunto", 4, "ngIf"], [1, "dialog-footer"], ["type", "button", 1, "btn-cancelar", 3, "click", "disabled"], ["type", "button", 1, "btn-confirmar", 3, "click", "disabled"], ["class", "pi pi-spin pi-spinner", "style", "margin-right: 0.6rem;", 4, "ngIf"], [1, "dialog-nome-conjunto"], [1, "pi", "pi-spin", "pi-spinner", 2, "margin-right", "0.6rem"]],
      template: function ConfirmarExclusaoComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ConfirmarExclusaoComponent_Template_div_click_0_listener() {
            return ctx.onCancelar();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "div", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ConfirmarExclusaoComponent_Template_div_click_1_listener($event) {
            return $event.stopPropagation();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "div", 2)(3, "h2", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "button", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ConfirmarExclusaoComponent_Template_button_click_5_listener() {
            return ctx.onCancelar();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](6, "i", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](7, "hr", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](8, "p", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](9);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](10, ConfirmarExclusaoComponent_strong_10_Template, 2, 1, "strong", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](11, "? ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](12, "div", 9)(13, "button", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ConfirmarExclusaoComponent_Template_button_click_13_listener() {
            return ctx.onCancelar();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](14, " Cancelar ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](15, "button", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ConfirmarExclusaoComponent_Template_button_click_15_listener() {
            return ctx.onConfirmar();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](16, ConfirmarExclusaoComponent_i_16_Template, 1, 0, "i", 12);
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
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.tituloConjunto);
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
      styles: [".overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.45);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n}\n\n.dialog[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 12px;\n  padding: 28px 32px;\n  width: 100%;\n  max-width: 440px;\n  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);\n  position: relative;\n}\n.dialog-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 16px;\n}\n.dialog-titulo[_ngcontent-%COMP%] {\n  font-size: 2.2rem;\n  font-weight: 700;\n  color: #1a1a1a;\n  margin: 0;\n}\n.dialog-fechar[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  cursor: pointer;\n  padding: 0;\n  color: #555;\n  line-height: 1;\n}\n.dialog-fechar[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n}\n.dialog-fechar[_ngcontent-%COMP%]:hover {\n  color: #1a1a1a;\n}\n.dialog-divisor[_ngcontent-%COMP%] {\n  border: none;\n  border-top: 1px solid #e5e7eb;\n  margin: 0 0 24px;\n}\n.dialog-mensagem[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n  color: #374151;\n  margin: 0 0 32px;\n  line-height: 1.6;\n}\n.dialog-nome-conjunto[_ngcontent-%COMP%] {\n  color: #18181b;\n  font-weight: 700;\n}\n.dialog-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n}\n\n.btn-cancelar[_ngcontent-%COMP%] {\n  padding: 10px 24px;\n  border: 1px solid #038E57;\n  border-radius: 4px;\n  background: #fff;\n  color: #038E57;\n  font-family: Inter;\n  font-size: 1.6rem;\n  font-weight: 500;\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.btn-cancelar[_ngcontent-%COMP%]:hover {\n  background: #f3f4f6;\n}\n\n.btn-confirmar[_ngcontent-%COMP%] {\n  padding: 10px 24px;\n  border: 1px;\n  border-radius: 4px;\n  background: #038E57;\n  color: #fff;\n  font-family: Inter;\n  font-size: 1.6rem;\n  font-weight: 500;\n  cursor: pointer;\n  transition: background 0.15s;\n}\n.btn-confirmar[_ngcontent-%COMP%]:hover {\n  background: #15803d;\n}"]
    });
  }
}

/***/ },

/***/ 64791
/*!*****************************************************************************************************!*\
  !*** ./src/app/pages/conjunto-de-dados/components/listar-conj-dados/listar-conj-dados.component.ts ***!
  \*****************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ListarConjDadosComponent: () => (/* binding */ ListarConjDadosComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 18530);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 27468);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 7673);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs/operators */ 99437);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs/operators */ 70980);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs/operators */ 96354);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs/operators */ 25558);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! rxjs/operators */ 96697);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! rxjs/operators */ 56977);
/* harmony import */ var src_app_shared_utils_tipo_acesso_util__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! src/app/shared/utils/tipo-acesso.util */ 10373);
/* harmony import */ var src_app_modules_core_services_conjunto_dados_conjunto_dados_rascunho_service__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! src/app/modules/core/services/conjunto-dados/conjunto-dados-rascunho.service */ 24303);
/* harmony import */ var src_app_modules_core_services_conjunto_dados_conjunto_dados_publicacao_service__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! src/app/modules/core/services/conjunto-dados/conjunto-dados-publicacao.service */ 48351);
/* harmony import */ var src_app_modules_core_services_conjunto_dados_conjunto_dados_service__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! src/app/modules/core/services/conjunto-dados/conjunto-dados.service */ 34083);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/router */ 83087);
/* harmony import */ var primeng_api__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! primeng/api */ 5779);
/* harmony import */ var src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! src/app/modules/core/services/usuario/usuario.service */ 885);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var primeng_toast__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! primeng/toast */ 69998);
/* harmony import */ var primeng_dialog__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! primeng/dialog */ 86781);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! primeng/button */ 81141);
/* harmony import */ var _confirmar_exclusao_confirmar_exclusao_component__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ./confirmar-exclusao/confirmar-exclusao.component */ 96304);
















const _c0 = () => ({
  width: "42rem"
});
const _c1 = () => [];
function ListarConjDadosComponent_section_2_div_8_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ListarConjDadosComponent_section_2_div_8_div_3_Template_div_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"]($event.stopPropagation());
    })("mousedown", function ListarConjDadosComponent_section_2_div_8_div_3_Template_div_mousedown_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"]($event.stopPropagation());
    })("mouseup", function ListarConjDadosComponent_section_2_div_8_div_3_Template_div_mouseup_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"]($event.stopPropagation());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "button", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ListarConjDadosComponent_section_2_div_8_div_3_Template_button_click_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r4);
      const conjunto_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]().$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.onClickAcaoOverlayRascunho($event, "edit", conjunto_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "span", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](3, "i", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "span", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5, "Editar");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "button", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ListarConjDadosComponent_section_2_div_8_div_3_Template_button_click_6_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r4);
      const conjunto_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]().$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.onClickAcaoOverlayRascunho($event, "delete", conjunto_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "span", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](8, "i", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "span", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](10, "Excluir");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
  }
}
function ListarConjDadosComponent_section_2_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("mouseenter", function ListarConjDadosComponent_section_2_div_8_Template_div_mouseenter_0_listener() {
      const conjunto_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.onHoverCardRascunho(conjunto_r2));
    })("mouseleave", function ListarConjDadosComponent_section_2_div_8_Template_div_mouseleave_0_listener() {
      const conjunto_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.onLeaveCardRascunho(conjunto_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "div", 28)(2, "img", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("error", function ListarConjDadosComponent_section_2_div_8_Template_img_error_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.onImagemError($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](3, ListarConjDadosComponent_section_2_div_8_div_3_Template, 11, 0, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "div", 31)(5, "span", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, "Rascunho");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "h3", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8, " Rascunho: ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "span", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "p", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](13, "p", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](15, "span", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipe"](17, "titlecase");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const conjunto_r2 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("src", ctx_r2.getImagemUrl(conjunto_r2), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsanitizeUrl"])("alt", conjunto_r2.titulo);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx_r2.isHoveringRascunho(conjunto_r2));
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](conjunto_r2.titulo);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](conjunto_r2.organizacao);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" Criado em ", conjunto_r2.atualizadoEm, " - por ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipeBind1"](17, 7, conjunto_r2.autor));
  }
}
function ListarConjDadosComponent_section_2_nav_9_ng_container_4_span_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "span", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1, " \u2026 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
}
function ListarConjDadosComponent_section_2_nav_9_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](1, ListarConjDadosComponent_section_2_nav_9_ng_container_4_span_1_Template, 2, 0, "span", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "button", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ListarConjDadosComponent_section_2_nav_9_ng_container_4_Template_button_click_2_listener() {
      const p_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r6).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.irParaPaginaRascunhos(p_r7));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const p_r7 = ctx.$implicit;
    const i_r8 = ctx.index;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", i_r8 > 0 && p_r7 - ctx_r2.paginasVisiveisRascunhos[i_r8 - 1] > 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassProp"]("is-active", p_r7 === ctx_r2.currentPageRascunhos);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵattribute"]("aria-current", p_r7 === ctx_r2.currentPageRascunhos ? "page" : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", p_r7, " ");
  }
}
function ListarConjDadosComponent_section_2_nav_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "nav", 45)(1, "div", 46)(2, "button", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ListarConjDadosComponent_section_2_nav_9_Template_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r5);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.anteriorRascunhos());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, " \u2039 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](4, ListarConjDadosComponent_section_2_nav_9_ng_container_4_Template, 4, 5, "ng-container", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "button", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ListarConjDadosComponent_section_2_nav_9_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r5);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.proximaRascunhos());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, " \u203A ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("disabled", ctx_r2.currentPageRascunhos === 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngForOf", ctx_r2.paginasVisiveisRascunhos);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("disabled", ctx_r2.currentPageRascunhos === ctx_r2.totalPagesRascunhos);
  }
}
function ListarConjDadosComponent_section_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "section", 19)(1, "div", 20)(2, "h2", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, " Rascunhos ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "span", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](6, "hr", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](8, ListarConjDadosComponent_section_2_div_8_Template, 18, 9, "div", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](9, ListarConjDadosComponent_section_2_nav_9_Template, 7, 3, "nav", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"]("(", ctx_r2.naoPublicados.length, ")");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassProp"]("conjuntos-grid--lista", ctx_r2.viewMode === "list");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngForOf", ctx_r2.naoPublicadosPaginados);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx_r2.naoPublicados.length > ctx_r2.pageSize);
  }
}
function ListarConjDadosComponent_section_3_div_8_div_3_button_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "button", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ListarConjDadosComponent_section_3_div_8_div_3_button_21_Template_button_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r12);
      const conjunto_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.onClickAcaoOverlay($event, "clone", conjunto_r10));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "span", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](2, "i", 74);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "span", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](4, "Clonar");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
  }
}
function ListarConjDadosComponent_section_3_div_8_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ListarConjDadosComponent_section_3_div_8_div_3_Template_div_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r11);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"]($event.stopPropagation());
    })("mousedown", function ListarConjDadosComponent_section_3_div_8_div_3_Template_div_mousedown_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r11);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"]($event.stopPropagation());
    })("mouseup", function ListarConjDadosComponent_section_3_div_8_div_3_Template_div_mouseup_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r11);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"]($event.stopPropagation());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "button", 67);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ListarConjDadosComponent_section_3_div_8_div_3_Template_button_click_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r11);
      const conjunto_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]().$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.onClickAcaoOverlay($event, "edit", conjunto_r10));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "span", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](3, "i", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "span", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5, "Editar");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "button", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ListarConjDadosComponent_section_3_div_8_div_3_Template_button_click_6_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r11);
      const conjunto_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]().$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.onClickAcaoOverlay($event, "view", conjunto_r10));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "span", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](8, "i", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](9, "span", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](10, "Visualizar");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "button", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ListarConjDadosComponent_section_3_div_8_div_3_Template_button_click_11_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r11);
      const conjunto_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]().$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.onClickAcaoOverlay($event, "delete", conjunto_r10));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](12, "span", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](13, "i", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](14, "span", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](15, "Excluir");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](16, "button", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ListarConjDadosComponent_section_3_div_8_div_3_Template_button_click_16_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r11);
      const conjunto_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]().$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.copiarLinkConjunto($event, conjunto_r10));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](17, "span", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](18, "i", 71);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](19, "span", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](20, "Link");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](21, ListarConjDadosComponent_section_3_div_8_div_3_button_21_Template, 5, 0, "button", 72);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const conjunto_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](21);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", conjunto_r10.origemConjunto !== "CKAN");
  }
}
function ListarConjDadosComponent_section_3_div_8_span_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "span", 75);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipe"](2, "lowercase");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipe"](3, "titlecase");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const tag_r13 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipeBind1"](3, 3, _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipeBind1"](2, 1, tag_r13)), " ");
  }
}
function ListarConjDadosComponent_section_3_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("mouseenter", function ListarConjDadosComponent_section_3_div_8_Template_div_mouseenter_0_listener() {
      const conjunto_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r9).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.onHoverCardPublicado(conjunto_r10));
    })("mouseleave", function ListarConjDadosComponent_section_3_div_8_Template_div_mouseleave_0_listener() {
      const conjunto_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r9).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.onLeaveCardPublicado(conjunto_r10));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "div", 28)(2, "img", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("error", function ListarConjDadosComponent_section_3_div_8_Template_img_error_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r9);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.onImagemError($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](3, ListarConjDadosComponent_section_3_div_8_div_3_Template, 22, 1, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "div", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](5, ListarConjDadosComponent_section_3_div_8_span_5_Template, 4, 5, "span", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "div", 56)(7, "div", 57)(8, "span", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](9, "i");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipe"](11, "titlecase");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](12, "div", 59)(13, "span", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](14, "i", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](16, "span", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](17, "i", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](19, "h3", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](20);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](21, "p", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](22);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](23, "p", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](24);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](25, "strong", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](26);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipe"](27, "titlecase");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](28, "div", 65)(29, "div", 66)(30, "span", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](31, "i", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](32);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](33, "span", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](34, "i", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](35);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const conjunto_r10 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("src", ctx_r2.getImagemUrl(conjunto_r10), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsanitizeUrl"])("alt", conjunto_r10.titulo);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx_r2.isHoveringPublicado(conjunto_r10));
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngForOf", conjunto_r10.tags || _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](23, _c1));
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵstyleProp"]("color", ctx_r2.getClassificacaoCor(conjunto_r10));
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassMap"]("visibilidade-icon " + ctx_r2.getClassificacaoIcone(conjunto_r10));
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵstyleProp"]("color", ctx_r2.getClassificacaoCor(conjunto_r10));
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipeBind1"](11, 19, ctx_r2.getClassificacaoLabel(conjunto_r10)), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", conjunto_r10.likes, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", ctx_r2.formatarVisualizacoes(conjunto_r10.visualizacoes), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", conjunto_r10.titulo || "Sem t\u00EDtulo", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](conjunto_r10.organizacao);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" Criado em ", conjunto_r10.atualizadoEm, " - por ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipeBind1"](27, 21, conjunto_r10.autor));
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", conjunto_r10.likes, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", ctx_r2.formatarVisualizacoes(conjunto_r10.visualizacoes), " ");
  }
}
function ListarConjDadosComponent_section_3_nav_9_ng_container_4_span_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "span", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1, " \u2026 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
}
function ListarConjDadosComponent_section_3_nav_9_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](1, ListarConjDadosComponent_section_3_nav_9_ng_container_4_span_1_Template, 2, 0, "span", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "button", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ListarConjDadosComponent_section_3_nav_9_ng_container_4_Template_button_click_2_listener() {
      const p_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r15).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.irParaPaginaPublicados(p_r16));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const p_r16 = ctx.$implicit;
    const i_r17 = ctx.index;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", i_r17 > 0 && p_r16 - ctx_r2.paginasVisiveisPublicados[i_r17 - 1] > 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassProp"]("is-active", p_r16 === ctx_r2.currentPagePublicados);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵattribute"]("aria-current", p_r16 === ctx_r2.currentPagePublicados ? "page" : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", p_r16, " ");
  }
}
function ListarConjDadosComponent_section_3_nav_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "nav", 76)(1, "div", 46)(2, "button", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ListarConjDadosComponent_section_3_nav_9_Template_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r14);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.anteriorPublicados());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, " \u2039 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](4, ListarConjDadosComponent_section_3_nav_9_ng_container_4_Template, 4, 5, "ng-container", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "button", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ListarConjDadosComponent_section_3_nav_9_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r14);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.proximaPublicados());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, " \u203A ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("disabled", ctx_r2.currentPagePublicados === 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngForOf", ctx_r2.paginasVisiveisPublicados);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("disabled", ctx_r2.currentPagePublicados === ctx_r2.totalPagesPublicados);
  }
}
function ListarConjDadosComponent_section_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "section", 19)(1, "div", 20)(2, "h2", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, " Publicados ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "span", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](6, "hr", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](8, ListarConjDadosComponent_section_3_div_8_Template, 36, 24, "div", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](9, ListarConjDadosComponent_section_3_nav_9_Template, 7, 3, "nav", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"]("(", ctx_r2.publicados.length, ")");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassProp"]("conjuntos-grid--lista", ctx_r2.viewMode === "list");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngForOf", ctx_r2.publicadosPaginados);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx_r2.publicados.length > ctx_r2.pageSize);
  }
}
function ListarConjDadosComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 77)(1, "p", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](2, " Voc\u00EA n\u00E3o possui nenhum catalogo de dados cadastrado. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](3, "img", 79);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
}
function ListarConjDadosComponent_app_confirmar_exclusao_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "app-confirmar-exclusao", 80);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("confirmado", function ListarConjDadosComponent_app_confirmar_exclusao_5_Template_app_confirmar_exclusao_confirmado_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r18);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.onConfirmarExclusao());
    })("cancelado", function ListarConjDadosComponent_app_confirmar_exclusao_5_Template_app_confirmar_exclusao_cancelado_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r18);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.onCancelarExclusao());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("tipoConjunto", ctx_r2.tipoExclusaoPendente)("tituloConjunto", (ctx_r2.conjuntoPendenteExclusao == null ? null : ctx_r2.conjuntoPendenteExclusao.titulo) || "")("isExcluindo", ctx_r2.isExcluindo);
  }
}
function ListarConjDadosComponent_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 81);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](1, "i", 82);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "span", 83);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "Link copiado com sucesso!");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
  }
}
function ListarConjDadosComponent_ng_template_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "p-button", 84);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ListarConjDadosComponent_ng_template_15_Template_p_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r19);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.linkCopiado = false);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
}
function ListarConjDadosComponent_ng_template_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 85)(1, "span", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "button", 87);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ListarConjDadosComponent_ng_template_17_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r20);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.fecharModalClone());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](4, "img", 88);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx_r2.modalClone.titulo);
  }
}
function ListarConjDadosComponent_div_21_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 89);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" Status ", ctx_r2.modalClone.statusCode, " ");
  }
}
const DEFAULT_IMAGE = 'assets/images/ferramentas/imagem-padrao.png';
const FALLBACK_SVG = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 180">', '<rect width="300" height="180" fill="#E8EDF1"/>', '<path d="M110 115 L150 70 L190 115 Z" fill="#C0CBD4"/>', '<circle cx="120" cy="85" r="10" fill="#C0CBD4"/>', '<rect x="85" y="120" width="130" height="2" rx="1" fill="#C0CBD4"/>', '</svg>'].join(''));
class ListarConjDadosComponent {
  get publicados() {
    return this.conjuntos.filter(c => c.publicado);
  }
  get naoPublicados() {
    return this.conjuntos.filter(c => !c.publicado);
  }
  get totalPagesRascunhos() {
    return Math.max(1, Math.ceil(this.naoPublicados.length / this.pageSize));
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
  get naoPublicadosPaginados() {
    const start = (this.currentPageRascunhos - 1) * this.pageSize;
    return this.naoPublicados.slice(start, start + this.pageSize);
  }
  get publicadosPaginados() {
    const start = (this.currentPagePublicados - 1) * this.pageSize;
    return this.publicados.slice(start, start + this.pageSize);
  }
  constructor(rascunhoService, publicacaoService, conjuntoDadosService, router, messageService, usuarioService, cdr) {
    this.rascunhoService = rascunhoService;
    this.publicacaoService = publicacaoService;
    this.conjuntoDadosService = conjuntoDadosService;
    this.router = router;
    this.messageService = messageService;
    this.usuarioService = usuarioService;
    this.cdr = cdr;
    this.conjuntos = [];
    this.viewMode = 'grid';
    this.temDados = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
    this.carregando = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
    this.filtroTipoAcesso = '';
    this.filtroPesquisa = '';
    this.filtroOrgaoNome = '';
    this.filtroGestorId = null;
    this.filtroGestorNome = null;
    this.isLoading = false;
    this._usuarioLogadoObj = null;
    this._rawConjuntos = [];
    this._cancelarListagem$ = new rxjs__WEBPACK_IMPORTED_MODULE_1__.Subject();
    this.pageSize = 6;
    this.currentPageRascunhos = 1;
    this.currentPagePublicados = 1;
    this.pendingFavorito = new Set();
    this.pendingViews = new Set();
    this.viewedOnce = new Set();
    this.hoverPublicadoId = null;
    this.hoverRascunhoId = null;
    this.modalExclusaoVisivel = false;
    this.isExcluindo = false;
    this.conjuntoPendenteExclusao = null;
    this.tipoExclusaoPendente = 'publicado';
    this.clonandoIds = new Set();
    this.abrindoRascunhoClonadoIds = new Set();
    this.modalCloneVisivel = false;
    this.modalCloneNovoId = null;
    this.modalCloneConjuntoOrigemId = null;
    this.modalClone = {
      titulo: '',
      mensagem: '',
      statusCode: '',
      sucesso: true
    };
    this.linkCopiado = false;
    this.linkCopiadoUrl = '';
  }
  ngOnInit() {
    this.carregando.emit(true);
    this.carregarUsuarioEListagens();
  }
  ngOnDestroy() {
    this._cancelarListagem$.next();
    this._cancelarListagem$.complete();
  }
  ngOnChanges(changes) {
    if (changes.filtroTipoAcesso || changes.filtroPesquisa) {
      if (this._usuarioLogadoObj !== null) {
        this.carregarListagens();
      }
    } else if (changes.filtroOrgaoNome || changes.filtroGestorId) {
      this.conjuntos = this.aplicarFiltrosAdmin(this._rawConjuntos);
      this.currentPageRascunhos = 1;
      this.currentPagePublicados = 1;
      this.ajustarPaginasSeNecessario();
      this.emitirTemDados();
    } else if (changes.conjuntos) {
      this.hidratarViewsPersistidas();
      this.ajustarPaginasSeNecessario();
      this.emitirTemDados();
    }
  }
  carregarUsuarioEListagens() {
    this.usuarioService.getUsuario().pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_8__.take)(1), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.of)(null))).subscribe(usuario => {
      this._usuarioLogadoObj = usuario;
      this.carregarListagens();
    });
  }
  carregarListagens() {
    this._cancelarListagem$.next();
    const pesquisa = this.filtroPesquisa?.trim() || null;
    const tipoFiltro = this.filtroTipoAcesso?.trim() || null;
    this.isLoading = true;
    this.carregando.emit(true);
    this.buscarPorTipo(tipoFiltro, pesquisa).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_9__.takeUntil)(this._cancelarListagem$), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.map)(itens => {
      const porChave = new Map();
      itens.forEach(c => {
        const chave = `${c.id}_${c.publicado ? '1' : '0'}`;
        porChave.set(chave, c);
      });
      return Array.from(porChave.values());
    }), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.finalize)(() => {
      this.isLoading = false;
      this.carregando.emit(false);
    })).subscribe(itens => {
      this._rawConjuntos = itens;
      this.conjuntos = this.aplicarFiltrosAdmin(itens);
      this.currentPageRascunhos = 1;
      this.currentPagePublicados = 1;
      this.hidratarViewsPersistidas();
      this.ajustarPaginasSeNecessario();
      this.emitirTemDados();
    });
  }
  buscarPorTipo(tipoCatalogo, pesquisa) {
    // size=200 cobre a grande maioria dos cenários práticos por tipo.
    // Com 457 itens totais distribuídos em 4 tipos (~114/tipo em média),
    // size=50 silenciosamente omitia até 64 itens por tipo.
    const API_SIZE = 200;
    const paramsRascunhos = {
      page: 0,
      size: API_SIZE
    };
    const paramsPublicados = {
      page: 0,
      size: API_SIZE
    };
    // Só filtra por tipo quando há valor — sem filtro retorna tudo.
    if (tipoCatalogo) {
      paramsRascunhos.tipoCatalogo = tipoCatalogo;
      paramsPublicados.tipoCatalogo = tipoCatalogo;
    }
    if (pesquisa) {
      paramsRascunhos.nome = pesquisa;
      paramsPublicados.nome = pesquisa;
    }
    const emptyRascunho = {
      content: [],
      page: 0,
      size: API_SIZE,
      totalElements: 0,
      totalPages: 0
    };
    // Publicados têm totalPages: 3 com size=200 (457 itens).
    // Busca página 0, lê totalPages, depois busca as demais em paralelo.
    const todosPublicados$ = this.publicacaoService.listar({
      ...paramsPublicados,
      page: 0
    }).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.switchMap)(firstPage => {
      const primeiraLista = firstPage?.content ?? [];
      const totalPages = firstPage?.totalPages ?? 1;
      if (totalPages <= 1) {
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.of)(primeiraLista);
      }
      const restantes$ = Array.from({
        length: totalPages - 1
      }, (_, i) => this.publicacaoService.listar({
        ...paramsPublicados,
        page: i + 1
      }).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.map)(r => r?.content ?? []), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.of)([]))));
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.forkJoin)(restantes$).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.map)(paginas => [].concat(primeiraLista, ...paginas)));
    }), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.of)([])));
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.forkJoin)({
      // Rascunhos: conjunto-dado-rascunho (148 itens, totalPages: 1)
      rascunhos: this.rascunhoService.listarTodos(paramsRascunhos).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.of)(emptyRascunho))),
      // Publicados: conjunto-dado-publicacao (457 itens, totalPages: 3)
      publicados: todosPublicados$
    }).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.map)(({
      rascunhos,
      publicados
    }) => {
      const vmRascunhos = (rascunhos?.content ?? []).map(i => this.mapRascunhoToVM(i, tipoCatalogo ?? undefined));
      const vmPublicados = (publicados ?? []).map(i => this.mapPublicacaoToVM(i, tipoCatalogo ?? undefined));
      return [...vmRascunhos, ...vmPublicados];
    }));
  }
  emitirTemDados() {
    const temDadosNaLista = this.conjuntos.length > 0;
    const temFiltroAtivo = this.filtroTipoAcesso?.trim() !== '' || this.filtroPesquisa?.trim() !== '' || this.filtroOrgaoNome?.trim() !== '' || this.filtroGestorId != null;
    this.temDados.emit(temDadosNaLista || temFiltroAtivo);
    this.cdr.detectChanges();
  }
  aplicarFiltrosAdmin(itens) {
    let result = itens;
    if (this.filtroOrgaoNome?.trim()) {
      const q = this.filtroOrgaoNome.trim().toLowerCase();
      result = result.filter(c => (c.organizacao ?? '').toLowerCase().includes(q));
    }
    if (this.filtroGestorId != null) {
      const id = this.filtroGestorId;
      const nome = (this.filtroGestorNome ?? '').trim().toLowerCase();
      result = result.filter(c => {
        if (c.idUsuarioCriacao === id) {
          return true;
        }
        if (nome) {
          if ((c.nomeUsuarioAtualizacao ?? '').trim().toLowerCase() === nome) {
            return true;
          }
          if ((c.nomeGestorDado ?? '').trim().toLowerCase() === nome) {
            return true;
          }
        }
        return false;
      });
    }
    return result;
  }
  copiarLinkConjunto(evento, conjunto) {
    evento.stopPropagation();
    const base = window.location.origin;
    const url = `${base}/#/portal/dado/${conjunto.id}`;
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
  onHoverCardPublicado(conjunto) {
    if (!conjunto?.publicado) {
      return;
    }
    this.hoverPublicadoId = conjunto.id;
  }
  onLeaveCardPublicado(conjunto) {
    if (!conjunto?.publicado) {
      return;
    }
    if (this.hoverPublicadoId === conjunto.id) {
      this.hoverPublicadoId = null;
    }
  }
  isHoveringPublicado(conjunto) {
    return !!conjunto?.publicado && this.hoverPublicadoId === conjunto.id;
  }
  onHoverCardRascunho(conjunto) {
    if (conjunto?.publicado) {
      return;
    }
    this.hoverRascunhoId = conjunto.id;
  }
  onLeaveCardRascunho(conjunto) {
    if (conjunto?.publicado) {
      return;
    }
    if (this.hoverRascunhoId === conjunto.id) {
      this.hoverRascunhoId = null;
    }
  }
  isHoveringRascunho(conjunto) {
    return !conjunto?.publicado && this.hoverRascunhoId === conjunto.id;
  }
  onClickAcaoOverlayRascunho(ev, acao, conjunto) {
    ev.preventDefault();
    ev.stopPropagation();
    if (conjunto?.publicado) {
      return;
    }
    if (acao === 'edit') {
      this.editarRascunho(conjunto);
      return;
    }
    if (acao === 'delete') {
      this.excluirRascunho(conjunto);
    }
  }
  onClickAcaoOverlay(ev, acao, conjunto) {
    ev.preventDefault();
    ev.stopPropagation();
    if (!conjunto?.publicado) {
      return;
    }
    if (acao === 'edit') {
      this.editarPublicado(conjunto);
      return;
    }
    if (acao === 'view') {
      this.visualizarPublicado(conjunto);
      return;
    }
    if (acao === 'clone') {
      if (this.isCloneEmAndamento(conjunto.id)) {
        return;
      }
      this.clonarPublicado(conjunto);
      return;
    }
    if (acao === 'delete') {
      this.excluirPublicado(conjunto);
      return;
    }
    if (acao === 'link') {
      this.copiarLinkPublicado(conjunto);
    }
  }
  isClonando(id) {
    return this.clonandoIds.has(id);
  }
  isAbrindoClone(id) {
    return this.abrindoRascunhoClonadoIds.has(id);
  }
  isCloneEmAndamento(id) {
    return this.isClonando(id) || this.isAbrindoClone(id);
  }
  editarRascunho(conjunto) {
    const id = conjunto?.id;
    if (!id) {
      return;
    }
    this.router.navigate(['conjuntodedados', 'inserir'], {
      queryParams: {
        id
      }
    });
  }
  excluirRascunho(conjunto) {
    this.conjuntoPendenteExclusao = conjunto;
    this.tipoExclusaoPendente = 'rascunho';
    this.modalExclusaoVisivel = true;
  }
  clonarPublicado(conjunto) {
    if (this.isCloneEmAndamento(conjunto.id)) {
      return;
    }
    this.clonandoIds.add(conjunto.id);
    this.publicacaoService.clonar(conjunto.id).subscribe({
      next: novoId => {
        this.clonandoIds.delete(conjunto.id);
        this.modalCloneNovoId = novoId;
        this.modalCloneConjuntoOrigemId = conjunto.id;
        this.carregarListagens();
        this.abrirModalCloneSucesso();
      },
      error: err => {
        this.clonandoIds.delete(conjunto.id);
        this.abrindoRascunhoClonadoIds.delete(conjunto.id);
        this.abrirModalCloneErro(err);
      }
    });
  }
  fecharModalClone() {
    this.modalCloneVisivel = false;
    this.modalCloneNovoId = null;
    this.modalCloneConjuntoOrigemId = null;
  }
  onConfirmarModalClone() {
    if (!this.modalClone.sucesso) {
      this.fecharModalClone();
      return;
    }
    if (!this.modalCloneNovoId || !this.modalCloneConjuntoOrigemId) {
      this.fecharModalClone();
      return;
    }
    const conjuntoOrigemId = this.modalCloneConjuntoOrigemId;
    const novoId = this.modalCloneNovoId;
    this.modalCloneVisivel = false;
    this.abrindoRascunhoClonadoIds.add(conjuntoOrigemId);
    this.router.navigate(['/conjuntodedados/inserir'], {
      queryParams: {
        id: novoId
      }
    }).finally(() => {
      this.abrindoRascunhoClonadoIds.delete(conjuntoOrigemId);
      this.modalCloneNovoId = null;
      this.modalCloneConjuntoOrigemId = null;
    });
  }
  abrirModalCloneSucesso() {
    this.modalClone = {
      titulo: 'Sucesso',
      mensagem: 'Conjunto clonado com sucesso.',
      statusCode: '',
      sucesso: true
    };
    this.modalCloneVisivel = true;
  }
  abrirModalCloneErro(err) {
    const body = err?.error;
    const mensagem = body?.userMessage ?? body?.detail ?? body?.title ?? 'Falha ao carregar dados clonados.';
    this.modalClone = {
      titulo: 'Erro ao clonar conjunto',
      mensagem,
      statusCode: String(err?.status ?? ''),
      sucesso: false
    };
    this.modalCloneVisivel = true;
  }
  editarPublicado(conjunto) {
    const id = conjunto?.id;
    if (!id) {
      return;
    }
    this.router.navigate(['conjuntodedados', 'inserir'], {
      queryParams: {
        publicacaoId: id
      }
    });
  }
  visualizarPublicado(conjunto) {
    const id = conjunto.id;
    if (this.viewedOnce.has(id) || this.pendingViews.has(id)) {
      this.router.navigate(['portal/dado', id], {
        queryParams: {
          from: 'gestor'
        }
      });
      return;
    }
    this.pendingViews.add(id);
    this.conjuntoDadosService.registrarVisualizacao(id).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.finalize)(() => this.pendingViews.delete(id))).subscribe({
      next: res => {
        const total = res?.quantidadeVisualizacoes ?? res?.visualizacoes ?? res?.views ?? res?.total ?? null;
        if (typeof total === 'number') {
          conjunto.visualizacoes = total;
        } else {
          conjunto.visualizacoes = (conjunto.visualizacoes ?? 0) + 1;
        }
        this.viewedOnce.add(id);
        this.router.navigate(['portal/dado', id], {
          queryParams: {
            from: 'gestor'
          }
        });
      },
      error: () => {
        this.router.navigate(['portal/dado', id], {
          queryParams: {
            from: 'gestor'
          }
        });
      }
    });
  }
  excluirPublicado(conjunto) {
    this.conjuntoPendenteExclusao = conjunto;
    this.tipoExclusaoPendente = 'publicado';
    this.modalExclusaoVisivel = true;
  }
  onConfirmarExclusao() {
    const conjunto = this.conjuntoPendenteExclusao;
    const tipo = this.tipoExclusaoPendente;
    if (!conjunto) {
      return;
    }
    this.isExcluindo = true;
    const id = conjunto.id;
    const request$ = tipo === 'rascunho' ? this.rascunhoService.excluir(id) : this.publicacaoService.excluir(id);
    request$.subscribe({
      next: () => {
        this.isExcluindo = false;
        this.modalExclusaoVisivel = false;
        this.conjuntoPendenteExclusao = null;
        this.messageService.add({
          severity: 'success',
          summary: 'Sucesso',
          detail: 'Excluído com sucesso.'
        });
        this.carregarListagens();
      },
      error: () => {
        this.isExcluindo = false;
        this.modalExclusaoVisivel = false;
        this.conjuntoPendenteExclusao = null;
        this.messageService.add({
          severity: 'error',
          summary: 'Erro',
          detail: 'Não foi possível excluir. Tente novamente.'
        });
      }
    });
  }
  onCancelarExclusao() {
    this.modalExclusaoVisivel = false;
    this.conjuntoPendenteExclusao = null;
  }
  copiarLinkPublicado(conjunto) {
    const url = `${window.location.origin}/conjunto-de-dados/${conjunto.id}`;
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
      return;
    }
    const ta = document.createElement('textarea');
    ta.value = url;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      document.execCommand('copy');
    } catch {}
    document.body.removeChild(ta);
  }
  onHostClick(ev) {
    const target = ev.target;
    if (!target) {
      return;
    }
    const likeEl = target.closest('.stat-like');
    if (likeEl) {
      const cardCurtidoEl = likeEl.closest('.conjunto-card');
      if (!cardCurtidoEl) {
        return;
      }
      const conjuntoCurtido = this.resolveConjuntoFromCardElement(cardCurtidoEl);
      if (!conjuntoCurtido || !conjuntoCurtido.publicado) {
        return;
      }
      this.toggleFavorito(conjuntoCurtido);
      return;
    }
    const cardEl = target.closest('.conjunto-card');
    if (!cardEl) {
      return;
    }
    const conjunto = this.resolveConjuntoFromCardElement(cardEl);
    if (!conjunto || !conjunto.publicado) {
      return;
    }
    this.registrarView(conjunto);
  }
  resolveConjuntoFromCardElement(cardEl) {
    const sectionEl = cardEl.closest('.secao-conjuntos');
    if (!sectionEl) {
      return null;
    }
    const titulo = (sectionEl.querySelector('.secao-titulo')?.textContent ?? '').toLowerCase();
    const cards = Array.from(sectionEl.querySelectorAll('.conjunto-card'));
    const idx = cards.indexOf(cardEl);
    if (idx < 0) {
      return null;
    }
    if (titulo.includes('publicados')) {
      return this.publicadosPaginados[idx] ?? null;
    }
    return this.naoPublicadosPaginados[idx] ?? null;
  }
  registrarView(conjunto) {
    if (this.viewedOnce.has(conjunto.id)) {
      return;
    }
    if (this.pendingViews.has(conjunto.id)) {
      return;
    }
    this.pendingViews.add(conjunto.id);
    const viewsAntes = conjunto.visualizacoes ?? 0;
    conjunto.visualizacoes = viewsAntes + 1;
    this.conjuntoDadosService.registrarVisualizacao(conjunto.id).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.finalize)(() => this.pendingViews.delete(conjunto.id))).subscribe({
      next: res => {
        const total = res?.quantidadeVisualizacoes ?? res?.visualizacoes ?? res?.views ?? res?.total ?? null;
        if (typeof total === 'number') {
          conjunto.visualizacoes = total;
        }
        this.viewedOnce.add(conjunto.id);
      },
      error: () => {
        conjunto.visualizacoes = viewsAntes;
      }
    });
  }
  toggleFavorito(conjunto) {
    if (this.pendingFavorito.has(conjunto.id)) {
      return;
    }
    if (conjunto.favoritado) {
      this.desfavoritar(conjunto);
    } else {
      this.favoritar(conjunto);
    }
  }
  favoritar(conjunto) {
    if (this.pendingFavorito.has(conjunto.id)) {
      return;
    }
    this.pendingFavorito.add(conjunto.id);
    const likesAntes = conjunto.likes ?? 0;
    conjunto.favoritado = true;
    conjunto.likes = likesAntes + 1;
    this.conjuntoDadosService.like(conjunto.id).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.finalize)(() => this.pendingFavorito.delete(conjunto.id))).subscribe({
      next: () => {},
      error: () => {
        conjunto.favoritado = false;
        conjunto.likes = likesAntes;
      }
    });
  }
  desfavoritar(conjunto) {
    if (this.pendingFavorito.has(conjunto.id)) {
      return;
    }
    this.pendingFavorito.add(conjunto.id);
    const likesAntes = conjunto.likes ?? 0;
    conjunto.favoritado = false;
    conjunto.likes = Math.max(0, likesAntes - 1);
    this.conjuntoDadosService.unlike(conjunto.id).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.finalize)(() => this.pendingFavorito.delete(conjunto.id))).subscribe({
      next: () => {},
      error: () => {
        conjunto.favoritado = true;
        conjunto.likes = likesAntes;
      }
    });
  }
  irParaPaginaRascunhos(p) {
    const pagina = Math.min(this.totalPagesRascunhos, Math.max(1, p));
    this.currentPageRascunhos = pagina;
  }
  anteriorRascunhos() {
    this.irParaPaginaRascunhos(this.currentPageRascunhos - 1);
  }
  proximaRascunhos() {
    this.irParaPaginaRascunhos(this.currentPageRascunhos + 1);
  }
  irParaPaginaPublicados(p) {
    const pagina = Math.min(this.totalPagesPublicados, Math.max(1, p));
    this.currentPagePublicados = pagina;
  }
  anteriorPublicados() {
    this.irParaPaginaPublicados(this.currentPagePublicados - 1);
  }
  proximaPublicados() {
    this.irParaPaginaPublicados(this.currentPagePublicados + 1);
  }
  buildPaginasVisiveis(total, current) {
    if (total <= 5) {
      return Array.from({
        length: total
      }, (_, i) => i + 1);
    }
    const set = new Set([1, total, current - 1, current, current + 1]);
    return Array.from(set).filter(p => p >= 1 && p <= total).sort((a, b) => a - b);
  }
  ajustarPaginasSeNecessario() {
    this.currentPageRascunhos = Math.min(this.currentPageRascunhos, this.totalPagesRascunhos);
    this.currentPagePublicados = Math.min(this.currentPagePublicados, this.totalPagesPublicados);
    if (this.currentPageRascunhos < 1) {
      this.currentPageRascunhos = 1;
    }
    if (this.currentPagePublicados < 1) {
      this.currentPagePublicados = 1;
    }
  }
  hidratarViewsPersistidas() {
    if (!this.conjuntos.length) {
      return;
    }
    // Backend fixa size=12 independente do valor enviado.
    // Buscamos a página 0 para obter totalPages, depois buscamos
    // as demais páginas em paralelo para montar o mapa completo de IDs.
    const PAGE_SIZE = 12;
    this.conjuntoDadosService.buscarVisualizadosPaginado(0, PAGE_SIZE).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_9__.takeUntil)(this._cancelarListagem$), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.switchMap)(firstPage => {
      const primeiraLista = firstPage?.content ?? [];
      const totalPages = firstPage?.totalPages ?? 1;
      if (totalPages <= 1) {
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.of)(primeiraLista);
      }
      const restantes$ = Array.from({
        length: totalPages - 1
      }, (_, i) => this.conjuntoDadosService.buscarVisualizadosPaginado(i + 1, PAGE_SIZE).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.map)(r => r?.content ?? []), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.of)([]))));
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.forkJoin)(restantes$).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.map)(paginas => [].concat(primeiraLista, ...paginas)));
    }), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.of)([]))).subscribe({
      next: data => {
        const byId = new Map();
        (data ?? []).forEach(item => {
          const id = Number(item?.id);
          if (!Number.isFinite(id)) {
            return;
          }
          byId.set(id, item);
        });
        for (const c of this.conjuntos) {
          const src = byId.get(c.id);
          if (!src) {
            continue;
          }
          // Suporta tanto o formato novo (visualizacoes, curtidas, favoritadoPor)
          // quanto o legado (views, quantidadeFavoritos, favoritadoPorUsuario)
          const views = src.visualizacoes ?? src.views ?? src.quantidadeVisualizacoes ?? c.visualizacoes ?? 0;
          const likes = src.curtidas ?? src.likes ?? src.quantidadeFavoritos ?? c.likes ?? 0;
          const fav = src.favoritadoPor ?? src.favoritadoPorUsuario ?? src.favoritado ?? c.favoritado ?? false;
          c.visualizacoes = typeof views === 'number' ? views : c.visualizacoes ?? 0;
          c.likes = typeof likes === 'number' ? likes : c.likes ?? 0;
          c.favoritado = !!fav;
        }
      },
      error: () => {}
    });
  }
  mapRascunhoToVM(i, tipoCatalogo) {
    const tipoAcesso = (0,src_app_shared_utils_tipo_acesso_util__WEBPACK_IMPORTED_MODULE_10__.toTipoAcessoEnum)(i.tipoAcesso ?? i.tipoCatalogo ?? i.statClassificacao ?? tipoCatalogo);
    // Se o backend retornar um item PRIVADO ou PUBLICADO na lista de rascunhos,
    // tratá-lo como publicado para que a navegação use ?publicacaoId= em vez de ?id=,
    // evitando que executarPublicacao corrumpa o status do dataset para ERRO.
    const statusItem = (i.status ?? '').toUpperCase();
    const isJaPublicado = statusItem === 'PRIVADO' || statusItem === 'PUBLICADO';
    return {
      id: i.id,
      titulo: i.titulo || 'Sem título',
      autor: i.nomeCriador || i.usuarioCriacaoNome || '-',
      idUsuarioCriacao: i.idUsuarioCriacao || i.idCriador || i.usuarioCriacaoId || i.idUsuario || null,
      publicado: isJaPublicado,
      visibilidade: tipoAcesso.toLowerCase(),
      statClassificacao: tipoAcesso,
      atualizadoEm: this.formatarData(i.dataAtualizacao ?? i.dataCriacao),
      organizacao: i.nomeOrgaoMantenedor ?? i.nomeOrgaoUsuario ?? i.nomeOrgao ?? '-',
      likes: 0,
      visualizacoes: i.visualizacoes ?? 0,
      imagemUrl: i.caminhoImagemCapa ?? i.urlImagem ?? undefined
    };
  }
  mapPublicacaoToVM(i, tipoCatalogo) {
    const recursos = i.dadosRecursos ?? [];
    const dadosRecursos = recursos.map(r => ({
      formato: r.formato ?? null,
      tipoDadoRecurso: r.tipoDadoRecurso ?? null
    }));
    const tags = this.buildTagsFromRecursos(recursos);
    // Ordem de prioridade de fonte para o tipo de acesso:
    //  1. statClassificacaoEnum — campo enum limpo do endpoint de listagem ("ESPECIFICO")
    //  2. statClassificacao     — pode ser objeto {id, descricao} (buscar-detalhes)
    //                            ou string com label ("Específico") (listagem)
    //  3. tipoAcesso            — fallback do próprio item
    //  4. tipoCatalogo          — parâmetro da query (último recurso)
    const visibilidadeStr = (0,src_app_shared_utils_tipo_acesso_util__WEBPACK_IMPORTED_MODULE_10__.toTipoAcessoEnum)(i.statClassificacaoEnum ?? i.statClassificacao ?? i.tipoAcesso ?? tipoCatalogo);
    return {
      id: i.id,
      visibilidade: visibilidadeStr.toLowerCase(),
      likes: i.quantidadeCurtidas ?? i.curtidas ?? 0,
      visualizacoes: i.visualizacoes ?? i.views ?? i.quantidadeVisualizacoes ?? 0,
      titulo: i.titulo ?? 'Sem título',
      organizacao: i.nomeOrgao ?? '-',
      atualizadoEm: this.formatarData(i.dataAtualizacao ?? i.dataCriacao),
      autor: i.nomeUsuarioAtualizacao ?? i.nomeCriador ?? i.nomeGestorDado ?? '-',
      idUsuarioCriacao: i.idUsuarioCriacao ?? i.idCriador ?? i.usuarioCriacaoId ?? null,
      nomeGestorDado: i.nomeGestorDado ?? null,
      nomeUsuarioAtualizacao: i.nomeUsuarioAtualizacao ?? null,
      publicado: true,
      imagemUrl: i.urlImagem ?? undefined,
      hasApi: this.temApi(recursos),
      hasCsv: this.temCsv(recursos),
      dadosRecursos,
      tags,
      favoritado: i.favoritadoPorUsuario ?? i.favoritado ?? false,
      statClassificacao: visibilidadeStr,
      origemConjunto: i.origemConjunto ?? null
    };
  }
  converterStatusParaExibicao(status) {
    const s = String(status ?? '').toUpperCase();
    if (s === 'PRIVADO') {
      return 'Privado';
    }
    if (s === 'PUBLICADO') {
      return 'Público';
    }
    return 'Institucional';
  }
  buildTagsFromRecursos(recursos) {
    const tags = new Set();
    const principais = recursos.filter(r => r.isDadoPrincipal === true);
    const fonte = principais.length > 0 ? principais : recursos;
    for (const r of fonte) {
      const tipo = (r.tipoDadoRecurso ?? '').trim();
      if (tipo) {
        tags.add(this.toTitleCase(tipo));
      }
    }
    return Array.from(tags);
  }
  temApi(recursos) {
    return recursos.some(r => (r.tipoDadoRecurso ?? '').toUpperCase().includes('API'));
  }
  temCsv(recursos) {
    return recursos.some(r => {
      const formato = (r.formato ?? '').toUpperCase();
      const tipo = (r.tipoDadoRecurso ?? '').toUpperCase();
      return formato === 'CSV' || tipo.includes('CSV');
    });
  }
  resolverOrganizacaoCard(item) {
    if (item.idOrgaoUsuario != null && item.nomeOrgaoUsuario) {
      return item.nomeOrgaoUsuario;
    }
    return item.nomeOrgaoMantenedor ?? item.nomeOrgao ?? '-';
  }
  formatarData(isoOrString) {
    if (!isoOrString) {
      return '-';
    }
    if (isoOrString.includes('/')) {
      return isoOrString.split(' ')[0];
    }
    const d = new Date(isoOrString);
    if (isNaN(d.getTime())) {
      return isoOrString;
    }
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yyyy = d.getFullYear();
    return `${dd}/${mm}/${yyyy}`;
  }
  normalizarClassificacaoStr(val) {
    if (!val) {
      return '';
    }
    // Usa utilitário centralizado: converte qualquer forma para label legível
    return (0,src_app_shared_utils_tipo_acesso_util__WEBPACK_IMPORTED_MODULE_10__.toTipoAcessoLabel)(val);
  }
  getClassificacaoIcone(conjunto) {
    const val = this.normalizarClassificacaoStr(conjunto.statClassificacao ?? conjunto.visibilidade).trim().toUpperCase();
    return val === 'AMPLO' ? 'pi pi-lock-open' : 'pi pi-lock';
  }
  getClassificacaoCor(conjunto) {
    const val = this.normalizarClassificacaoStr(conjunto.statClassificacao ?? conjunto.visibilidade).trim().toUpperCase();
    return val === 'AMPLO' ? '#038e57' : '#dd4540';
  }
  getClassificacaoLabel(conjunto) {
    return this.normalizarClassificacaoStr(conjunto.statClassificacao ?? conjunto.visibilidade).trim() || '-';
  }
  getImagemUrl(conjunto) {
    return conjunto.imagemUrl?.trim() ? conjunto.imagemUrl : DEFAULT_IMAGE;
  }
  onImagemError(event) {
    const img = event.target;
    if (!img.src.includes('imagem-padrao.png')) {
      img.src = DEFAULT_IMAGE;
    } else {
      img.src = FALLBACK_SVG;
      img.onerror = null;
    }
  }
  formatarVisualizacoes(valor) {
    const v = Number(valor ?? 0);
    if (v >= 1000) {
      return (v / 1000).toFixed(1) + 'k';
    }
    return String(v);
  }
  toTitleCase(tag) {
    if (!tag) {
      return '';
    }
    return tag.toLowerCase().replace(/(?:^|\s)\S/g, c => c.toUpperCase());
  }
  static {
    this.ɵfac = function ListarConjDadosComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ListarConjDadosComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_modules_core_services_conjunto_dados_conjunto_dados_rascunho_service__WEBPACK_IMPORTED_MODULE_11__.ConjuntoDadoRascunhoService), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_modules_core_services_conjunto_dados_conjunto_dados_publicacao_service__WEBPACK_IMPORTED_MODULE_12__.ConjuntoDadoPublicacaoService), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_modules_core_services_conjunto_dados_conjunto_dados_service__WEBPACK_IMPORTED_MODULE_13__.ConjuntoDadosService), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_14__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](primeng_api__WEBPACK_IMPORTED_MODULE_15__.MessageService), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_16__.UsuarioService), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_0__.ChangeDetectorRef));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: ListarConjDadosComponent,
      selectors: [["app-listar-conj-dados"]],
      hostBindings: function ListarConjDadosComponent_HostBindings(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ListarConjDadosComponent_click_HostBindingHandler($event) {
            return ctx.onHostClick($event);
          });
        }
      },
      inputs: {
        conjuntos: "conjuntos",
        viewMode: "viewMode",
        filtroTipoAcesso: "filtroTipoAcesso",
        filtroPesquisa: "filtroPesquisa",
        filtroOrgaoNome: "filtroOrgaoNome",
        filtroGestorId: "filtroGestorId",
        filtroGestorNome: "filtroGestorNome"
      },
      outputs: {
        temDados: "temDados",
        carregando: "carregando"
      },
      standalone: false,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵNgOnChangesFeature"]],
      decls: 25,
      vars: 24,
      consts: [["position", "top-right", "styleClass", "custom-toast"], [1, "listar-conj-dados"], ["class", "secao-conjuntos", 4, "ngIf"], ["class", "estado-vazio", "style", "\n            display: flex;\n            flex-direction: column;\n            align-items: center;\n            justify-content: center;\n            gap: 3.5rem;\n        ", 4, "ngIf"], [3, "tipoConjunto", "tituloConjunto", "isExcluindo", "confirmado", "cancelado", 4, "ngIf"], ["styleClass", "dialog-link-copiado", 3, "visibleChange", "visible", "modal", "closable", "draggable", "resizable"], ["pTemplate", "header"], [1, "dialog-link-body"], [1, "dialog-link-descricao"], [1, "dialog-link-url-box"], [1, "pi", "pi-link", "dialog-link-url-icon"], [1, "dialog-link-url-texto"], ["pTemplate", "footer"], ["styleClass", "custom-error-dialog custom-clone-dialog", 3, "visibleChange", "visible", "modal", "closable", "draggable", "resizable", "baseZIndex"], [1, "error-dialog-content"], [1, "error-message"], ["class", "error-status", 4, "ngIf"], [1, "error-actions"], ["type", "button", 1, "btn-entendi", 3, "click"], [1, "secao-conjuntos"], [1, "secao-header"], [1, "secao-titulo"], [1, "secao-contador"], [1, "secao-divisor"], [1, "conjuntos-grid"], ["class", "conjunto-card", 3, "mouseenter", "mouseleave", 4, "ngFor", "ngForOf"], ["class", "pagination-wrapper", "aria-label", "Pagina\u00E7\u00E3o Rascunhos", 4, "ngIf"], [1, "conjunto-card", 3, "mouseenter", "mouseleave"], [1, "card-thumbnail", 2, "position", "relative"], ["aria-label", "imagem", 3, "error", "src", "alt"], ["class", "card-overlay", 3, "click", "mousedown", "mouseup", 4, "ngIf"], [1, "card-info"], [1, "card-tag-rascunho"], [1, "card-titulo--rascunho"], [1, "conjunto-titulo-rascunho"], [1, "card-organizacao"], [1, "card-atualizacao"], [1, "card-autor"], [1, "card-overlay", 3, "click", "mousedown", "mouseup"], ["type", "button", "title", "Editar", "aria-label", "Editar", 1, "overlay-btn", 3, "click"], [1, "overlay-btn__icon-wrap"], ["aria-hidden", "true", 1, "pi", "pi-pencil"], [1, "overlay-btn__label"], ["type", "button", "title", "Excluir", "aria-label", "Excluir", 1, "overlay-btn", "overlay-btn--danger", 3, "click"], ["aria-hidden", "true", 1, "pi", "pi-trash"], ["aria-label", "Pagina\u00E7\u00E3o Rascunhos", 1, "pagination-wrapper"], [1, "pagination"], ["aria-label", "P\u00E1gina anterior", "type", "button", 1, "pg-btn", 3, "click", "disabled"], [4, "ngFor", "ngForOf"], ["aria-label", "Pr\u00F3xima p\u00E1gina", "type", "button", 1, "pg-btn", 3, "click", "disabled"], ["class", "pg-ellipsis", 4, "ngIf"], ["type", "button", 1, "pg-page", 3, "click"], [1, "pg-ellipsis"], ["class", "pagination-wrapper", "aria-label", "Pagina\u00E7\u00E3o Publicados", 4, "ngIf"], [1, "card-badges"], ["class", "badge", 4, "ngFor", "ngForOf"], [1, "card-info", "card-info--rascunho"], [1, "card-topbar"], [1, "visibilidade"], [1, "card-stats", "card-stats-grid"], [1, "stat", "stat-like"], ["aria-hidden", "true", 1, "stat-icon", "pi", "pi-heart", 2, "font-size", "1.4rem", "line-height", "1", "display", "inline-block"], [1, "stat"], ["aria-hidden", "true", 1, "stat-icon", "stat-icon--view", "pi", "pi-eye", 2, "font-size", "1.4rem", "line-height", "1", "display", "inline-block"], [1, "card-titulo"], [1, "card-meta"], [1, "card-stats"], ["type", "button", "title", "Editar conjunto de dados", "aria-label", "Editar conjunto de dados", 1, "overlay-btn", 3, "click"], ["type", "button", "title", "Visualizar conjunto de dados", "aria-label", "Visualizar conjunto de dados", 1, "overlay-btn", 3, "click"], ["aria-hidden", "true", 1, "pi", "pi-eye"], ["type", "button", "title", "Copiar link do conjunto", "aria-label", "Copiar link do conjunto", 1, "overlay-btn", 3, "click"], ["aria-hidden", "true", 1, "pi", "pi-link"], ["type", "button", "class", "overlay-btn", "title", "Clonar conjunto de dados", "aria-label", "Clonar conjunto de dados", 3, "click", 4, "ngIf"], ["type", "button", "title", "Clonar conjunto de dados", "aria-label", "Clonar conjunto de dados", 1, "overlay-btn", 3, "click"], ["aria-hidden", "true", 1, "pi", "pi-copy"], [1, "badge"], ["aria-label", "Pagina\u00E7\u00E3o Publicados", 1, "pagination-wrapper"], [1, "estado-vazio", 2, "display", "flex", "flex-direction", "column", "align-items", "center", "justify-content", "center", "gap", "3.5rem"], [2, "font-size", "2.125rem", "color", "#666", "font-weight", "100", "margin", "0"], ["src", "assets/images/imagem-vetor-9.png", "alt", "Nenhum cat\u00E1logo cadastrado", 2, "width", "17rem", "max-width", "100%", "height", "auto", "display", "block"], [3, "confirmado", "cancelado", "tipoConjunto", "tituloConjunto", "isExcluindo"], [1, "dialog-link-header"], [1, "pi", "pi-check-circle", "dialog-link-icon"], [1, "dialog-link-titulo"], ["label", "Fechar", "styleClass", "p-button-success", 3, "click"], [1, "custom-header"], [1, "error-title"], ["type", "button", "aria-label", "Fechar", 1, "custom-close-btn", 3, "click"], ["src", "assets/images/close.svg", "alt", "Fechar"], [1, "error-status"]],
      template: function ListarConjDadosComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "p-toast", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "div", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](2, ListarConjDadosComponent_section_2_Template, 10, 5, "section", 2)(3, ListarConjDadosComponent_section_3_Template, 10, 5, "section", 2)(4, ListarConjDadosComponent_div_4_Template, 4, 0, "div", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](5, ListarConjDadosComponent_app_confirmar_exclusao_5_Template, 1, 3, "app-confirmar-exclusao", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "p-dialog", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayListener"]("visibleChange", function ListarConjDadosComponent_Template_p_dialog_visibleChange_6_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayBindingSet"](ctx.linkCopiado, $event) || (ctx.linkCopiado = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](7, ListarConjDadosComponent_ng_template_7_Template, 4, 0, "ng-template", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](8, "div", 7)(9, "p", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](10, " O link do conjunto de dados foi copiado para a \u00E1rea de transfer\u00EAncia. ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](11, "div", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](12, "i", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](13, "span", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](14);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](15, ListarConjDadosComponent_ng_template_15_Template, 1, 0, "ng-template", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](16, "p-dialog", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayListener"]("visibleChange", function ListarConjDadosComponent_Template_p_dialog_visibleChange_16_listener($event) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayBindingSet"](ctx.modalCloneVisivel, $event) || (ctx.modalCloneVisivel = $event);
            return $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](17, ListarConjDadosComponent_ng_template_17_Template, 5, 1, "ng-template", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](18, "div", 14)(19, "p", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](20);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](21, ListarConjDadosComponent_div_21_Template, 2, 1, "div", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](22, "div", 17)(23, "button", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ListarConjDadosComponent_Template_button_click_23_listener() {
            return ctx.fecharModalClone();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](24, " Entendi ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.naoPublicados.length > 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.publicados.length > 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.conjuntos.length === 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.modalExclusaoVisivel);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵstyleMap"](_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](22, _c0));
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayProperty"]("visible", ctx.linkCopiado);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("modal", true)("closable", true)("draggable", false)("resizable", false);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.linkCopiadoUrl);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵstyleMap"](_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](23, _c0));
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtwoWayProperty"]("visible", ctx.modalCloneVisivel);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("modal", true)("closable", false)("draggable", false)("resizable", false)("baseZIndex", 11000);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", ctx.modalClone.mensagem, " ");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.modalClone.statusCode);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_17__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_17__.NgIf, primeng_api__WEBPACK_IMPORTED_MODULE_15__.PrimeTemplate, primeng_toast__WEBPACK_IMPORTED_MODULE_18__.Toast, primeng_dialog__WEBPACK_IMPORTED_MODULE_19__.Dialog, primeng_button__WEBPACK_IMPORTED_MODULE_20__.Button, _confirmar_exclusao_confirmar_exclusao_component__WEBPACK_IMPORTED_MODULE_21__.ConfirmarExclusaoComponent, _angular_common__WEBPACK_IMPORTED_MODULE_17__.LowerCasePipe, _angular_common__WEBPACK_IMPORTED_MODULE_17__.TitleCasePipe],
      styles: [".listar-conj-dados[_ngcontent-%COMP%] {\n  width: 100%;\n}\n\n.secao-conjuntos[_ngcontent-%COMP%] {\n  margin-bottom: 4rem;\n}\n\n.secao-header[_ngcontent-%COMP%] {\n  margin-bottom: 2rem;\n}\n\n.secao-titulo[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 700;\n  color: #038e57;\n  margin: 0 0 0.8rem 0;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n}\n\n.secao-contador[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #038e57;\n}\n\n.secao-divisor[_ngcontent-%COMP%] {\n  border: none;\n  border-top: 0.1rem solid #d8e1e9;\n  margin: 0;\n}\n\n.conjuntos-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 2rem;\n}\n@media (max-width: 1024px) {\n  .conjuntos-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 600px) {\n  .conjuntos-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n\n.conjunto-card[_ngcontent-%COMP%] {\n  border: 0.1rem solid #d8e1e9;\n  border-radius: 0.7rem;\n  overflow: hidden;\n  background: #fff;\n  display: flex;\n  flex-direction: column;\n  cursor: pointer;\n  transition: box-shadow 0.2s ease;\n}\n.conjunto-card[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 0.4rem 1.2rem rgba(0, 0, 0, 0.1);\n}\n\n.card-thumbnail[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  height: 20rem;\n  background-color: #e8edf1;\n  overflow: hidden;\n}\n.card-thumbnail[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n\n.card-badges[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0.8rem;\n  right: 0.8rem;\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n  gap: 0.4rem;\n  max-width: calc(100% - 1.6rem);\n  z-index: 1;\n}\n\n.badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.8rem;\n  height: 2.2rem;\n  padding: 0.4rem 0.8rem;\n  border-radius: 10rem;\n  background-color: #e6f4ee;\n  font-family: Inter, sans-serif;\n  font-size: 1.2rem;\n  font-weight: 700;\n  font-style: normal;\n  line-height: 1.4rem;\n  letter-spacing: 0;\n  color: #37474f;\n  white-space: nowrap;\n  box-sizing: border-box;\n}\n.badge[_ngcontent-%COMP%]   .badge-icon[_ngcontent-%COMP%] {\n  width: 1.2rem;\n  height: 1.2rem;\n  flex-shrink: 0;\n}\n.badge.badge-api[_ngcontent-%COMP%] {\n  background-color: #e6f4ee;\n  color: #37474f;\n}\n.badge.badge-csv[_ngcontent-%COMP%] {\n  background-color: #e6f4ee;\n  color: #37474f;\n  cursor: pointer;\n}\n.badge.badge-csv[_ngcontent-%COMP%]:hover {\n  background-color: rgb(208.75, 234.65, 223.55);\n}\n\n.pagination-wrapper[_ngcontent-%COMP%] {\n  width: 100%;\n  margin: 3rem 0 2rem 0;\n}\n\n.pagination[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 0.8rem;\n}\n\n.pg-btn[_ngcontent-%COMP%] {\n  width: 4rem;\n  height: 4rem;\n  border: 1px solid #d1d5db;\n  background: #ffffff;\n  border-radius: 0.6rem;\n  cursor: pointer;\n  font-size: 1.6rem;\n  color: #374151;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: all 0.2s ease;\n}\n.pg-btn[_ngcontent-%COMP%]:hover:not([disabled]) {\n  background: #f9fafb;\n  border-color: #9ca3af;\n}\n.pg-btn[disabled][_ngcontent-%COMP%] {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n\n.pg-page[_ngcontent-%COMP%] {\n  width: 4rem;\n  height: 4rem;\n  border: 1px solid #d1d5db;\n  background: #ffffff;\n  border-radius: 0.6rem;\n  font-size: 1.6rem;\n  font-weight: 600;\n  cursor: pointer;\n  color: #374151;\n  transition: all 0.2s ease;\n}\n.pg-page[_ngcontent-%COMP%]:hover {\n  background: #f9fafb;\n  border-color: #9ca3af;\n}\n.pg-page.is-active[_ngcontent-%COMP%] {\n  background: #038e57;\n  border-color: #038e57;\n  color: #ffffff;\n}\n\n.pg-ellipsis[_ngcontent-%COMP%] {\n  color: #9ca3af;\n  font-size: 1.6rem;\n  padding: 0 0.4rem;\n}\n\n.stat-icon--clickable[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n\n.stat-icon--disabled[_ngcontent-%COMP%] {\n  pointer-events: none;\n  opacity: 0.55;\n}\n\n.stat-icon--active[_ngcontent-%COMP%] {\n  transform: scale(1.02);\n}\n\n.card-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n  min-width: 0;\n}\n\n.card-meta[_ngcontent-%COMP%] {\n  display: none;\n}\n\n.visibilidade[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  font-size: 1.2rem;\n}\n.visibilidade[_ngcontent-%COMP%]   .visibilidade-icon[_ngcontent-%COMP%] {\n  width: 1.4rem;\n  height: 1.4rem;\n}\n\n.card-stats[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1.2rem;\n}\n\n.stat[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.3rem;\n  font-size: 1.2rem;\n  color: #757575;\n}\n.stat[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  width: 1.4rem;\n  height: 1.4rem;\n  color: #838383;\n}\n.stat[_ngcontent-%COMP%]   .stat-icon--view[_ngcontent-%COMP%] {\n  color: #838383;\n}\n\n.card-info[_ngcontent-%COMP%] {\n  padding: 0.8rem 1.2rem 1.6rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.4rem;\n  flex: 1;\n}\n\n.card-titulo[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 700;\n  color: #36434d;\n  margin: 0;\n  line-height: 1.3;\n}\n\n.card-organizacao[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 600;\n  color: #36434d;\n  margin: 0;\n  text-transform: uppercase;\n}\n\n.card-atualizacao[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  color: #757575;\n  margin: 0;\n}\n\n.card-autor[_ngcontent-%COMP%] {\n  color: #36434d;\n  font-weight: 500;\n}\n\n.card-info--rascunho[_ngcontent-%COMP%] {\n  gap: 0.2rem;\n}\n\n.card-label-rascunho[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  font-weight: 600;\n  color: #038e57;\n  text-transform: capitalize;\n  margin-bottom: 0.2rem;\n  display: block;\n}\n\n.card-titulo--rascunho[_ngcontent-%COMP%] {\n  color: #038e57;\n  font-size: 1.4rem;\n  font-weight: 700;\n}\n\n.card-tag-rascunho[_ngcontent-%COMP%] {\n  display: inline-block;\n  font-size: 1.1rem;\n  font-weight: 600;\n  color: #038e57;\n}\n\n.conjunto-titulo-rascunho[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 700;\n  color: #36434d;\n}\n\n.card-titulo--rascunho[_ngcontent-%COMP%] {\n  color: #038e57;\n  margin: 0;\n}\n\n.card-label-rascunho[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  font-weight: 600;\n  color: #038e57;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  margin-bottom: 0.2rem;\n  display: block;\n}\n\n.card-titulo__prefixo[_ngcontent-%COMP%] {\n  color: #038e57;\n  font-weight: 700;\n}\n\n.conjuntos-grid--lista[_ngcontent-%COMP%] {\n  grid-template-columns: 1fr !important;\n}\n.conjuntos-grid--lista[_ngcontent-%COMP%]   .conjunto-card[_ngcontent-%COMP%] {\n  flex-direction: row;\n  align-items: stretch;\n  height: auto;\n  min-height: 10rem;\n}\n.conjuntos-grid--lista[_ngcontent-%COMP%]   .card-thumbnail[_ngcontent-%COMP%] {\n  width: 18rem;\n  min-width: 18rem;\n  height: 16rem;\n  flex-shrink: 0;\n  border-radius: 0;\n  border-top-left-radius: 0.7rem;\n  border-bottom-left-radius: 0.7rem;\n}\n.conjuntos-grid--lista[_ngcontent-%COMP%]   .card-badges[_ngcontent-%COMP%] {\n  top: 0.6rem;\n  right: 0.6rem;\n}\n.conjuntos-grid--lista[_ngcontent-%COMP%]   .card-content[_ngcontent-%COMP%] {\n  flex-direction: row;\n  align-items: center;\n  padding: 0;\n  gap: 0;\n}\n.conjuntos-grid--lista[_ngcontent-%COMP%]   .card-meta[_ngcontent-%COMP%] {\n  background: red-green;\n  margin-left: auto;\n  width: 12rem;\n  min-width: 12rem;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 1.2rem 2rem;\n  flex-shrink: 0;\n}\n.conjuntos-grid--lista[_ngcontent-%COMP%]   .card-stats[_ngcontent-%COMP%] {\n  flex-direction: row;\n  gap: 1.2rem;\n}\n.conjuntos-grid--lista[_ngcontent-%COMP%]   .card-stats-grid[_ngcontent-%COMP%] {\n  display: none;\n}\n.conjuntos-grid--lista[_ngcontent-%COMP%]   .card-stats-list[_ngcontent-%COMP%] {\n  background: blue;\n  display: flex;\n}\n.conjuntos-grid--lista[_ngcontent-%COMP%]   .card-info[_ngcontent-%COMP%] {\n  padding: 1.2rem 1.4rem;\n  flex: 1;\n  justify-content: center;\n  gap: 0.3rem;\n}\n.conjuntos-grid--lista[_ngcontent-%COMP%]   .card-overlay[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  grid-template-rows: repeat(3, auto);\n  grid-auto-flow: column;\n  align-content: center;\n  justify-content: center;\n  align-items: center;\n  gap: 0.4rem 1.6rem;\n  padding: 1rem 1.4rem;\n}\n.conjuntos-grid--lista[_ngcontent-%COMP%]   .overlay-btn[_ngcontent-%COMP%] {\n  flex-direction: row;\n  align-items: center;\n  justify-content: flex-start;\n  gap: 0.6rem;\n  width: 100%;\n  zoom: 1.1;\n}\n.conjuntos-grid--lista[_ngcontent-%COMP%]   .overlay-btn__icon-wrap[_ngcontent-%COMP%] {\n  padding: 0.4rem;\n  flex-shrink: 0;\n}\n.conjuntos-grid--lista[_ngcontent-%COMP%]   .overlay-btn__icon-wrap[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n}\n.conjuntos-grid--lista[_ngcontent-%COMP%]   .overlay-btn__label[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  font-weight: 600;\n  white-space: nowrap;\n}\n.conjuntos-grid--lista[_ngcontent-%COMP%]   .overlay-btn[_ngcontent-%COMP%]:hover   .overlay-btn__icon-wrap[_ngcontent-%COMP%] {\n  padding: 0.4rem;\n}\n\n.estado-vazio[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 4.8rem 1.6rem;\n  color: #757575;\n}\n.estado-vazio[_ngcontent-%COMP%]   .estado-vazio-icon[_ngcontent-%COMP%] {\n  width: 4.8rem;\n  height: 4.8rem;\n  margin-bottom: 1.2rem;\n  opacity: 0.4;\n}\n.estado-vazio[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  margin: 0;\n}\n\n[_nghost-%COMP%]     .dialog-link-copiado .p-dialog-header {\n  padding: 2rem 2rem 1rem;\n  border-bottom: 1px solid #e5e7eb;\n}\n[_nghost-%COMP%]     .dialog-link-copiado .p-dialog-content {\n  padding: 2rem;\n}\n[_nghost-%COMP%]     .dialog-link-copiado .p-dialog-footer {\n  padding: 1rem 2rem 2rem;\n  display: flex;\n  justify-content: flex-end;\n}\n\n.dialog-link-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n}\n\n.dialog-link-icon[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  color: #038e57;\n}\n\n.dialog-link-titulo[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 700;\n  color: #18181b;\n}\n\n.dialog-link-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.6rem;\n}\n\n.dialog-link-descricao[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  color: #6b7280;\n  margin: 0;\n}\n\n.dialog-link-url-box[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  background: #f4f4f5;\n  border: 1px solid #e4e4e7;\n  border-radius: 0.6rem;\n  padding: 1rem 1.4rem;\n  overflow: hidden;\n}\n\n.dialog-link-url-icon[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n  color: #038e57;\n  flex-shrink: 0;\n}\n\n.dialog-link-url-texto[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  color: #3f3f46;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.card-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 2rem;\n  background: rgba(0, 0, 0, 0.6);\n  border-radius: inherit;\n  z-index: 2;\n}\n\n.overlay-btn[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.8rem;\n  background: transparent;\n  border: none;\n  cursor: pointer;\n  padding: 0;\n}\n.overlay-btn__icon-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0.8rem 1.2rem;\n  border-radius: 0.8rem;\n  transition: background 0.2s;\n}\n.overlay-btn__icon-wrap[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  color: #ffffff;\n  transition: color 0.2s;\n}\n.overlay-btn__label[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 500;\n  color: #ffffff;\n}\n.overlay-btn[_ngcontent-%COMP%]:hover   .overlay-btn__icon-wrap[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-radius: 0.8rem;\n  padding: 0.8rem 1.2rem;\n}\n.overlay-btn[_ngcontent-%COMP%]:hover   .overlay-btn__icon-wrap[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #038e57;\n}\n.overlay-btn--danger[_ngcontent-%COMP%]:hover   .overlay-btn__icon-wrap[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border-radius: 0.8rem;\n  padding: 0.8rem 1.2rem;\n}\n.overlay-btn--danger[_ngcontent-%COMP%]:hover   .overlay-btn__icon-wrap[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #dc2626;\n}\n\n[_nghost-%COMP%]     .custom-clone-dialog .p-dialog {\n  border-radius: 1.6rem !important;\n  overflow: hidden !important;\n  box-shadow: 0 1.8rem 4.5rem rgba(0, 0, 0, 0.18) !important;\n  background: #fff !important;\n}\n\n[_nghost-%COMP%]     .custom-clone-dialog .p-dialog-header {\n  padding: 0 !important;\n  border-bottom: 0.1rem solid #d9e2ec !important;\n  background: #fff !important;\n}\n\n[_nghost-%COMP%]     .custom-clone-dialog .p-dialog-content {\n  padding: 0 !important;\n  background: #fff !important;\n}\n\n.custom-header[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 2.4rem 2.4rem 1.6rem 2.4rem;\n  background: #fff;\n}\n\n.error-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 2.2rem;\n  font-weight: 600;\n  line-height: 3rem;\n  color: #1f2430;\n}\n\n.custom-close-btn[_ngcontent-%COMP%] {\n  border: none;\n  background: transparent;\n  padding: 0;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.custom-close-btn[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 3.8rem;\n  height: 3.8rem;\n  display: block;\n}\n\n.error-dialog-content[_ngcontent-%COMP%] {\n  padding: 2.4rem;\n  background: #fff;\n}\n\n.error-message[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 2.2rem;\n  font-weight: 500;\n  line-height: 3rem;\n  color: #3c4b5d;\n  max-width: 46.4rem;\n  word-break: break-word;\n}\n\n.error-status[_ngcontent-%COMP%] {\n  margin-top: 1rem;\n  font-size: 1.4rem;\n  color: #6b7280;\n}\n\n.error-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  margin-top: 2.4rem;\n}\n\n.btn-entendi[_ngcontent-%COMP%] {\n  min-width: 14rem;\n  height: 4.8rem;\n  border: none;\n  border-radius: 0.8rem;\n  background: #079455;\n  color: #fff;\n  font-size: 1.6rem;\n  font-weight: 700;\n  line-height: 1;\n  cursor: pointer;\n  padding: 0 2.4rem;\n  transition: background 0.2s ease;\n}\n\n.btn-entendi[_ngcontent-%COMP%]:hover {\n  background: #067647;\n}\n\n.clone-loading-content[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.8rem;\n}\n\n.dropdown-item.disabled[_ngcontent-%COMP%] {\n  pointer-events: none;\n  opacity: 0.6;\n}\n\n.card-topbar[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 1rem;\n}\n\n.card-stats-grid[_ngcontent-%COMP%] {\n  display: flex;\n}\n\n.card-stats-list[_ngcontent-%COMP%] {\n  background: blue;\n  display: none;\n}"]
    });
  }
}

/***/ },

/***/ 72575
/*!************************************************************************!*\
  !*** ./src/app/pages/conjunto-de-dados/conjunto-de-dados.component.ts ***!
  \************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ConjuntoDeDadosComponent: () => (/* binding */ ConjuntoDeDadosComponent),
/* harmony export */   TIPO_ACESSO_OPTIONS: () => (/* binding */ TIPO_ACESSO_OPTIONS)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 18530);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 70152);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 23294);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 96697);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs */ 56977);
/* harmony import */ var src_app_modules_core_constants_perfis_acesso__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/modules/core/constants/perfis-acesso */ 79944);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/router */ 83087);
/* harmony import */ var src_app_modules_core_services_conjunto_dados_conjunto_dados_regras_service__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! src/app/modules/core/services/conjunto-dados/conjunto-dados-regras-service */ 40253);
/* harmony import */ var src_app_modules_core_services_departamento_departamento_service__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! src/app/modules/core/services/departamento/departamento.service */ 9079);
/* harmony import */ var src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! src/app/modules/core/services/usuario/usuario.service */ 885);








const _c0 = () => [1, 2, 3, 4, 5, 6];
function ConjuntoDeDadosComponent_button_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "button", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function ConjuntoDeDadosComponent_button_8_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r1.abrirAlterarPerfil());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1, " ALTERA\u00C7\u00C3O DE PERFIL ");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵclassProp"]("tab--active", ctx_r1.abaAtiva === "alterarPerfil");
  }
}
function ConjuntoDeDadosComponent_button_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "button", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function ConjuntoDeDadosComponent_button_9_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r1.abrirProdutos());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1, " PRODUTOS ");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
}
function ConjuntoDeDadosComponent_ng_container_11_div_2_button_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "button", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function ConjuntoDeDadosComponent_ng_container_11_div_2_button_6_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r6);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r1.limparPesquisa());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](1, "svg", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](2, "line", 31)(3, "line", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
  }
}
function ConjuntoDeDadosComponent_ng_container_11_div_2_div_7_option_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "option", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const opt_r7 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("value", opt_r7.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate1"](" ", opt_r7.label, " ");
  }
}
function ConjuntoDeDadosComponent_ng_container_11_div_2_div_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 33)(1, "select", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](2, ConjuntoDeDadosComponent_ng_container_11_div_2_div_7_option_2_Template, 2, 2, "option", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](3, "svg", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](4, "path", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngForOf", ctx_r1.tipoAcessoOptions);
  }
}
function ConjuntoDeDadosComponent_ng_container_11_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 13)(1, "div", 14)(2, "div", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](3, "svg", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](4, "path", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](5, "input", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("keydown.enter", function ConjuntoDeDadosComponent_ng_container_11_div_2_Template_input_keydown_enter_5_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r5);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
      $event.preventDefault();
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r1.onEnterPesquisa());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](6, ConjuntoDeDadosComponent_ng_container_11_div_2_button_6_Template, 4, 0, "button", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](7, ConjuntoDeDadosComponent_ng_container_11_div_2_div_7_Template, 5, 1, "div", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](8, "div", 21)(9, "button", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function ConjuntoDeDadosComponent_ng_container_11_div_2_Template_button_click_9_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r5);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r1.inserirConjunto());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](10, " Inserir um Conjunto de Dados ");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](11, "div", 23)(12, "button", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function ConjuntoDeDadosComponent_ng_container_11_div_2_Template_button_click_12_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r5);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r1.setViewMode("grid"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](13, "svg", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](14, "path", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](15, "button", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function ConjuntoDeDadosComponent_ng_container_11_div_2_Template_button_click_15_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r5);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r1.setViewMode("list"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](16, "svg", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](17, "path", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()()()()();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", (tmp_2_0 = ctx_r1.form.get("pesquisa")) == null ? null : tmp_2_0.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", !ctx_r1.isAdmin);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵclassProp"]("view-toggle__btn--active", ctx_r1.viewMode === "grid");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵclassProp"]("view-toggle__btn--active", ctx_r1.viewMode === "list");
  }
}
function ConjuntoDeDadosComponent_ng_container_11_div_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 39)(1, "span", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](2, "Filtros de pesquisa");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](3, "div", 41)(4, "div", 42)(5, "label", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](6, "\u00D3rg\u00E3o");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](7, "p-dropdown", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](8, "div", 42)(9, "label", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](10, "Gestor de Dados");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](11, "p-dropdown", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](12, "div", 42)(13, "label", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](14, "Tipo de Acesso");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](15, "p-dropdown", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("options", ctx_r1.orgaos)("filter", true)("showClear", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("options", ctx_r1.gestores)("filter", true)("showClear", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("options", ctx_r1.tipoAcessoOptions.slice(1))("showClear", true);
  }
}
function ConjuntoDeDadosComponent_ng_container_11_ng_container_4_div_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 53)(1, "div", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](2, "div", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](3, "div", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](4, "div", 57)(5, "div", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](6, "div", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](7, "div", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](8, "div", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](9, "div", 62)(10, "div", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](11, "div", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](12, "div", 65)(13, "div", 66)(14, "div", 67);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
  }
}
function ConjuntoDeDadosComponent_ng_container_11_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](1, "div", 47)(2, "div", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](3, "div", 49)(4, "div", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](5, "div", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](6, ConjuntoDeDadosComponent_ng_container_11_ng_container_4_div_6_Template, 15, 0, "div", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngForOf", _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpureFunction0"](1, _c0));
  }
}
function ConjuntoDeDadosComponent_ng_container_11_div_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 68)(1, "button", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function ConjuntoDeDadosComponent_ng_container_11_div_6_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r8);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r1.inserirConjunto());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](2, " Inserir um Conjunto de Dados ");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
  }
}
function ConjuntoDeDadosComponent_ng_container_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](1, "form", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](2, ConjuntoDeDadosComponent_ng_container_11_div_2_Template, 18, 6, "div", 9)(3, ConjuntoDeDadosComponent_ng_container_11_div_3_Template, 16, 8, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](4, ConjuntoDeDadosComponent_ng_container_11_ng_container_4_Template, 7, 2, "ng-container", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](5, "app-listar-conj-dados", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("temDados", function ConjuntoDeDadosComponent_ng_container_11_Template_app_listar_conj_dados_temDados_5_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r4);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r1.onTemDados($event));
    })("carregando", function ConjuntoDeDadosComponent_ng_container_11_Template_app_listar_conj_dados_carregando_5_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r4);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r1.onCarregando($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](6, ConjuntoDeDadosComponent_ng_container_11_div_6_Template, 3, 0, "div", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("formGroup", ctx_r1.form);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r1.possuiDados);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r1.isAdmin && ctx_r1.possuiDados);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r1.isCarregando);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("hidden", ctx_r1.isCarregando)("conjuntos", ctx_r1.conjuntos)("viewMode", ctx_r1.viewMode)("filtroTipoAcesso", ctx_r1.filtroTipoAcesso)("filtroPesquisa", ctx_r1.filtroPesquisa)("filtroOrgaoNome", ctx_r1.filtroOrgaoNome)("filtroGestorId", ctx_r1.filtroGestorId)("filtroGestorNome", ctx_r1.filtroGestorNome);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", !ctx_r1.possuiDados && !ctx_r1.isCarregando);
  }
}
function ConjuntoDeDadosComponent_ng_container_12_form_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "form", 8)(1, "div", 39)(2, "span", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](3, "Filtros de pesquisa");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](4, "div", 41)(5, "div", 42)(6, "label", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](7, "\u00D3rg\u00E3o");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](8, "p-dropdown", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](9, "div", 42)(10, "label", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](11, "Gestor de Dados");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](12, "p-dropdown", 71);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("formGroup", ctx_r1.formSolicitacoes);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("options", ctx_r1.orgaos)("filter", true)("showClear", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("options", ctx_r1.gestores)("filter", true)("showClear", true);
  }
}
function ConjuntoDeDadosComponent_ng_container_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](1, ConjuntoDeDadosComponent_ng_container_12_form_1_Template, 13, 7, "form", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](2, "app-solicitacoes", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r1.isAdmin);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("filtroOrgaoId", ctx_r1.filtroOrgaoIdSolicitacoes)("filtroGestorId", ctx_r1.filtroGestorIdSolicitacoes);
  }
}
function ConjuntoDeDadosComponent_ng_container_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](1, "app-alterar-perfil");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerEnd"]();
  }
}
const TIPO_ACESSO_OPTIONS = [{
  label: 'Tipo de Acesso',
  value: ''
}, {
  label: 'Amplo',
  value: 'AMPLO'
}, {
  label: 'Institucional',
  value: 'INSTITUCIONAL'
}, {
  label: 'Institucional/Dados Pessoais',
  value: 'INSTITUCIONAL_DADOS_PESSOAS'
}, {
  label: 'Específico',
  value: 'ESPECIFICO'
}];
class ConjuntoDeDadosComponent {
  constructor(fb, router, route, regrasService, departamentoService, usuarioService) {
    this.fb = fb;
    this.router = router;
    this.route = route;
    this.regrasService = regrasService;
    this.departamentoService = departamentoService;
    this.usuarioService = usuarioService;
    this.conjuntos = [];
    this.abaAtiva = 'catalogo';
    this.viewMode = 'grid';
    this.tipoAcessoOptions = TIPO_ACESSO_OPTIONS;
    this.possuiDados = true;
    /** true enquanto o listar-conj-dados está buscando os dados do servidor */
    this.isCarregando = true;
    this.destroy$ = new rxjs__WEBPACK_IMPORTED_MODULE_0__.Subject();
    this.filtroTipoAcesso = '';
    this.filtroPesquisa = '';
    this.isAdmin = false;
    this.podeAcessarProdutos = false;
    this.orgaos = [];
    this.gestores = [];
    this.filtroOrgaoNome = '';
    this.filtroOrgaoId = null;
    this.filtroGestorId = null;
    this.filtroGestorNome = null;
    this.filtroOrgaoIdSolicitacoes = null;
    this.filtroGestorIdSolicitacoes = null;
  }
  ngOnInit() {
    this.route.queryParamMap.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.takeUntil)(this.destroy$)).subscribe(params => {
      const aba = params.get('aba');
      this.abaAtiva = aba === 'solicitacoes' || aba === 'alterarPerfil' ? aba : 'catalogo';
      if (aba !== 'catalogo' && aba !== 'solicitacoes' && aba !== 'alterarPerfil') {
        this.router.navigate([], {
          relativeTo: this.route,
          queryParams: {
            aba: this.abaAtiva
          },
          queryParamsHandling: 'merge',
          replaceUrl: true
        });
      }
    });
    this.form = this.fb.group({
      pesquisa: [''],
      tipoAcesso: [''],
      orgaoFiltro: [null],
      gestorFiltro: [null]
    });
    this.form.valueChanges.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_1__.debounceTime)(300), (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.distinctUntilChanged)(), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.takeUntil)(this.destroy$)).subscribe(valores => {
      this.filtroTipoAcesso = valores.tipoAcesso ?? '';
    });
    this.form.get('orgaoFiltro')?.valueChanges.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.takeUntil)(this.destroy$)).subscribe(orgaoId => {
      const id = orgaoId != null ? Number(orgaoId) : null;
      this.filtroOrgaoId = id;
      const org = id != null ? this.orgaos.find(o => o.id === id) : undefined;
      this.filtroOrgaoNome = org?.nome ?? '';
    });
    this.form.get('gestorFiltro')?.valueChanges.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.takeUntil)(this.destroy$)).subscribe(gestorId => {
      const id = gestorId != null ? Number(gestorId) : null;
      this.filtroGestorId = id;
      const g = id != null ? this.gestores.find(gestor => gestor.id === id) : undefined;
      this.filtroGestorNome = g?.nome ?? null;
    });
    this.formSolicitacoes = this.fb.group({
      orgaoFiltro: [null],
      gestorFiltro: [null]
    });
    this.formSolicitacoes.get('orgaoFiltro')?.valueChanges.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.takeUntil)(this.destroy$)).subscribe(orgaoId => {
      this.filtroOrgaoIdSolicitacoes = orgaoId != null ? Number(orgaoId) : null;
    });
    this.formSolicitacoes.get('gestorFiltro')?.valueChanges.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.takeUntil)(this.destroy$)).subscribe(gestorId => {
      this.filtroGestorIdSolicitacoes = gestorId != null ? Number(gestorId) : null;
    });
    this.regrasService.isAdministrador().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_3__.take)(1)).subscribe(admin => {
      this.isAdmin = admin;
      if (admin) {
        this.carregarFiltrosAdmin();
      }
    });
    this.regrasService.possuiPerfil(src_app_modules_core_constants_perfis_acesso__WEBPACK_IMPORTED_MODULE_5__.PERFIS_PRODUTOS).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_3__.take)(1)).subscribe(permitido => {
      this.podeAcessarProdutos = permitido;
    });
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  toTitleCase(str) {
    if (!str) {
      return '';
    }
    const preposicoes = new Set(['de', 'da', 'do', 'das', 'dos', 'e', 'em', 'a', 'o', 'as', 'os', 'por', 'para', 'com', 'sem', 'sob']);
    return str.toLowerCase().split(' ').map((word, idx) => word.length === 0 ? word : idx === 0 || !preposicoes.has(word) ? word[0].toUpperCase() + word.slice(1) : word).join(' ');
  }
  carregarFiltrosAdmin() {
    this.departamentoService.listarDepartamento().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_3__.take)(1)).subscribe({
      next: lista => {
        this.orgaos = (lista ?? []).map(d => ({
          id: d.id,
          nome: this.toTitleCase(d.nome ?? d.nomeOrgao ?? d.nomeUnidadeAdm ?? '')
        }));
      },
      error: () => {
        this.orgaos = [];
      }
    });
    this.usuarioService.listarGestoresDados().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_3__.take)(1)).subscribe({
      next: lista => {
        this.gestores = (lista ?? []).map(g => ({
          id: g.id ?? g.idUsuario ?? g.idUsuarioComplemento,
          nome: this.toTitleCase(g.nome ?? g.nomeUsuario ?? g.nomeUsuarioComplemento ?? '')
        })).filter(g => g.id != null && g.nome).sort((a, b) => a.nome.localeCompare(b.nome));
      },
      error: () => {
        this.gestores = [];
      }
    });
  }
  setViewMode(mode) {
    this.viewMode = mode;
  }
  inserirConjunto() {
    this.router.navigate(['conjuntodedados', 'inserir']);
  }
  onCarregando(carregando) {
    this.isCarregando = carregando;
  }
  onTemDados(tem) {
    const temFiltroAtivo = this.filtroTipoAcesso?.trim() !== '' || this.filtroPesquisa?.trim() !== '' || this.filtroOrgaoNome?.trim() !== '' || this.filtroGestorId != null;
    this.possuiDados = tem || temFiltroAtivo;
  }
  abrirCatalogo() {
    this.navegarParaAba('catalogo');
  }
  abrirSolicitacoes() {
    this.navegarParaAba('solicitacoes');
  }
  abrirAlterarPerfil() {
    this.navegarParaAba('alterarPerfil');
  }
  abrirProdutos() {
    this.router.navigate(['/produtos']);
  }
  navegarParaAba(aba) {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        aba
      },
      queryParamsHandling: 'merge'
    });
  }
  onEnterPesquisa() {
    this.filtroPesquisa = this.form.get('pesquisa')?.value || '';
  }
  limparPesquisa() {
    this.form.get('pesquisa')?.setValue('');
    this.onEnterPesquisa();
  }
  limparFiltroAdmin(controlName, valorVazio = null) {
    this.form.get(controlName)?.setValue(valorVazio);
  }
  static {
    this.ɵfac = function ConjuntoDeDadosComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ConjuntoDeDadosComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_7__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_8__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_8__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](src_app_modules_core_services_conjunto_dados_conjunto_dados_regras_service__WEBPACK_IMPORTED_MODULE_9__.ConjuntoDadosRegrasService), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](src_app_modules_core_services_departamento_departamento_service__WEBPACK_IMPORTED_MODULE_10__.DepartamentoService), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](src_app_modules_core_services_usuario_usuario_service__WEBPACK_IMPORTED_MODULE_11__.UsuarioService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineComponent"]({
      type: ConjuntoDeDadosComponent,
      selectors: [["app-conjunto-de-dados"]],
      standalone: false,
      decls: 14,
      vars: 9,
      consts: [[1, "container"], [1, "container-orgaos"], [1, "tabs"], ["type", "button", 1, "tab", 3, "click"], ["class", "tab", "type", "button", 3, "tab--active", "click", 4, "ngIf"], ["class", "tab", "type", "button", 3, "click", 4, "ngIf"], [1, "tabs__line"], [4, "ngIf"], [3, "formGroup"], ["class", "filtros", 4, "ngIf"], ["class", "filtros-admin", 4, "ngIf"], [3, "temDados", "carregando", "hidden", "conjuntos", "viewMode", "filtroTipoAcesso", "filtroPesquisa", "filtroOrgaoNome", "filtroGestorId", "filtroGestorNome"], ["class", "inserir-wrapper", 4, "ngIf"], [1, "filtros"], [1, "filtros__esquerda"], [1, "filtro-pesquisa"], ["xmlns", "http://www.w3.org/2000/svg", "viewBox", "0 0 24 24", "fill", "currentColor", 1, "filtro-pesquisa__icon"], ["d", "M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"], ["type", "text", "placeholder", "Pesquisar", "formControlName", "pesquisa", "maxlength", "150", 1, "filtro-pesquisa__input", 3, "keydown.enter"], ["type", "button", "title", "Limpar pesquisa", "style", "\n                                    background: transparent;\n                                    border: none;\n                                    cursor: pointer;\n                                    padding: 4px;\n                                    display: flex;\n                                    align-items: center;\n                                    color: #666;\n                                ", 3, "click", 4, "ngIf"], ["class", "filtro-select", 4, "ngIf"], [1, "filtros__direita"], ["type", "button", 1, "btn-inserir", 3, "click"], [1, "view-toggle"], ["type", "button", "title", "Visualiza\u00E7\u00E3o em cards", 1, "view-toggle__btn", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "viewBox", "0 0 24 24", "fill", "currentColor"], ["d", "M3 3h8v8H3V3zm0 10h8v8H3v-8zm10-10h8v8h-8V3zm0 10h8v8h-8v-8z"], ["type", "button", "title", "Visualiza\u00E7\u00E3o em lista", 1, "view-toggle__btn", 3, "click"], ["d", "M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"], ["type", "button", "title", "Limpar pesquisa", 2, "background", "transparent", "border", "none", "cursor", "pointer", "padding", "4px", "display", "flex", "align-items", "center", "color", "#666", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "width", "18", "height", "18", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["x1", "18", "y1", "6", "x2", "6", "y2", "18"], ["x1", "6", "y1", "6", "x2", "18", "y2", "18"], [1, "filtro-select"], ["formControlName", "tipoAcesso", 1, "filtro-select__control"], [3, "value", 4, "ngFor", "ngForOf"], ["xmlns", "http://www.w3.org/2000/svg", "viewBox", "0 0 24 24", "fill", "currentColor", 1, "filtro-select__arrow"], ["d", "M7 10l5 5 5-5z"], [3, "value"], [1, "filtros-admin"], [1, "filtros-admin__titulo"], [1, "filtros-admin__campos"], [1, "filtros-admin__campo"], [1, "filtros-admin__label"], ["formControlName", "orgaoFiltro", "optionLabel", "nome", "optionValue", "id", "placeholder", "Todos", "filterPlaceholder", "Pesquisar...", "appendTo", "body", "styleClass", "filtro-admin-dropdown", "panelStyleClass", "filtro-admin-panel", 3, "options", "filter", "showClear"], ["formControlName", "gestorFiltro", "optionLabel", "nome", "optionValue", "id", "placeholder", "Todos", "filterPlaceholder", "Pesquisar...", "appendTo", "body", "styleClass", "filtro-admin-dropdown", "panelStyleClass", "filtro-admin-panel", 3, "options", "filter", "showClear"], ["formControlName", "tipoAcesso", "optionLabel", "label", "optionValue", "value", "placeholder", "Todos", "appendTo", "body", "styleClass", "filtro-admin-dropdown", "panelStyleClass", "filtro-admin-panel", 3, "options", "showClear"], [1, "skeleton-secao"], [1, "skeleton-secao__header"], [1, "sk", "sk--title"], [1, "sk", "sk--divider"], [1, "skeleton-grid"], ["class", "skeleton-card", 4, "ngFor", "ngForOf"], [1, "skeleton-card"], [1, "skeleton-thumbnail"], [1, "sk", "sk--thumb"], [1, "skeleton-badges"], [1, "sk", "sk--badge"], [1, "sk", "sk--badge", "sk--badge-sm"], [1, "skeleton-meta"], [1, "sk", "sk--meta-left"], [1, "skeleton-stats"], [1, "sk", "sk--stat"], [1, "sk", "sk--circle"], [1, "skeleton-info"], [1, "sk", "sk--line", "sk--w75"], [1, "sk", "sk--line", "sk--w55"], [1, "sk", "sk--line-sm", "sk--w65"], [1, "inserir-wrapper"], [3, "formGroup", 4, "ngIf"], [3, "filtroOrgaoId", "filtroGestorId"], ["formControlName", "gestorFiltro", "optionLabel", "nome", "optionValue", "id", "placeholder", "Selecione", "filterPlaceholder", "Pesquisar...", "appendTo", "body", "styleClass", "filtro-admin-dropdown", "panelStyleClass", "filtro-admin-panel", 3, "options", "filter", "showClear"]],
      template: function ConjuntoDeDadosComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](0, "app-card-user");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](1, "div", 0)(2, "div", 1)(3, "div", 2)(4, "button", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function ConjuntoDeDadosComponent_Template_button_click_4_listener() {
            return ctx.abrirCatalogo();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](5, " CAT\u00C1LOGO DE DADOS ");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](6, "button", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function ConjuntoDeDadosComponent_Template_button_click_6_listener() {
            return ctx.abrirSolicitacoes();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](7, " SOLICITA\u00C7\u00D5ES ");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](8, ConjuntoDeDadosComponent_button_8_Template, 2, 2, "button", 4)(9, ConjuntoDeDadosComponent_button_9_Template, 2, 0, "button", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](10, "div", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](11, ConjuntoDeDadosComponent_ng_container_11_Template, 7, 13, "ng-container", 7)(12, ConjuntoDeDadosComponent_ng_container_12_Template, 3, 3, "ng-container", 7)(13, ConjuntoDeDadosComponent_ng_container_13_Template, 2, 0, "ng-container", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵclassProp"]("tab--active", ctx.abaAtiva === "catalogo");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵclassProp"]("tab--active", ctx.abaAtiva === "solicitacoes");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx.isAdmin);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx.podeAcessarProdutos);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx.abaAtiva === "catalogo");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx.abaAtiva === "solicitacoes");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx.abaAtiva === "alterarPerfil" && ctx.isAdmin);
        }
      },
      styles: [".container[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  gap: 1rem;\n  padding: 0 7rem;\n  box-sizing: border-box;\n}\n\n.container-orgaos[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 124.8rem;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n}\n.container-orgaos[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 124.8rem;\n  height: 4.9rem;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n}\n.container-orgaos[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  font-weight: 700;\n  color: #36434d;\n  line-height: 120%;\n}\n.container-orgaos[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .border-bottom[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 124.8rem;\n  height: 0.3rem;\n  position: relative;\n}\n.container-orgaos[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .border-bottom[_ngcontent-%COMP%]   .line[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  width: 100%;\n  height: 0.1rem;\n  background-color: #d8e1e9;\n}\n.container-orgaos[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .border-bottom[_ngcontent-%COMP%]   .subline[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  width: 4.4rem;\n  height: 0.3rem;\n  background-color: #038e57;\n}\n.container-orgaos[_ngcontent-%COMP%]   app-listar-conj-dados[_ngcontent-%COMP%] {\n  margin-top: 2rem;\n  margin-bottom: 3rem;\n}\n\n.filtros-admin[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.2rem;\n  padding: 1.6rem 2rem;\n  border-radius: 0.6rem;\n  background: #f5f7fa;\n  margin-bottom: 1.6rem;\n}\n.filtros-admin__titulo[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 700;\n  color: #36434d;\n}\n.filtros-admin__campos[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  gap: 1.6rem;\n}\n.filtros-admin__campo[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n  flex: 1 1 22rem;\n  min-width: 22rem;\n}\n.filtros-admin__label[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n  font-weight: 400;\n  color: #36434d;\n}\n.filtros-admin__aviso[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  color: #b45309;\n  margin-top: 0.4rem;\n  display: block;\n}\n@media (max-width: 768px) {\n  .filtros-admin[_ngcontent-%COMP%] {\n    padding: 1.4rem 1.6rem;\n  }\n  .filtros-admin__campos[_ngcontent-%COMP%] {\n    gap: 1.2rem;\n  }\n  .filtros-admin__campo[_ngcontent-%COMP%] {\n    flex: 1 1 100%;\n    min-width: 0;\n  }\n}\n@media (max-width: 480px) {\n  .filtros-admin[_ngcontent-%COMP%] {\n    padding: 1.2rem 1.4rem;\n  }\n}\n\n  .filtro-admin-dropdown {\n  width: 100%;\n}\n  .filtro-admin-dropdown.p-dropdown {\n  width: 100%;\n  height: 3.6rem;\n  border: 0.1rem solid #c5d3de;\n  border-radius: 0.4rem;\n  background: #fff !important;\n  box-shadow: none !important;\n}\n  .filtro-admin-dropdown.p-dropdown:not(.p-disabled):hover {\n  border-color: #c5d3de;\n  background: #fff !important;\n}\n  .filtro-admin-dropdown.p-dropdown.p-focus,   .filtro-admin-dropdown.p-dropdown.p-inputwrapper-focus,   .filtro-admin-dropdown.p-dropdown.p-select-open {\n  border-color: #c5d3de;\n  background: #fff !important;\n  box-shadow: none !important;\n}\n  .filtro-admin-dropdown .p-select-label {\n  font-size: 1.4rem;\n  color: #36434d;\n  padding: 0 0.8rem;\n  line-height: 3.4rem;\n}\n  .filtro-admin-dropdown .p-select-label.p-placeholder {\n  color: #8c9aab;\n}\n  .filtro-admin-dropdown .p-select-dropdown {\n  width: 3rem;\n  color: #8c9aab;\n}\n  .filtro-admin-dropdown .p-select-clear-icon {\n  color: #8c9aab;\n  font-size: 1.2rem;\n}\n  .filtro-admin-dropdown .p-select-clear-icon:hover {\n  color: #36434d;\n}\n\n.filtros[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1.6rem;\n  margin-bottom: 2.4rem;\n  flex-wrap: wrap;\n}\n\n.filtros__esquerda[_ngcontent-%COMP%], \n.filtros__direita[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1.2rem;\n}\n\n.filtro-pesquisa[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.8rem;\n  border: 0.1rem solid #c5d3de;\n  border-radius: 0.4rem;\n  padding: 0 1.2rem;\n  height: 3.6rem;\n  background: #fff;\n  min-width: 18rem;\n  transition: border-color 0.2s;\n}\n.filtro-pesquisa[_ngcontent-%COMP%]:focus-within {\n  border-color: #038e57;\n}\n.filtro-pesquisa__icon[_ngcontent-%COMP%] {\n  width: 1.6rem;\n  height: 1.6rem;\n  color: #8c9aab;\n  flex-shrink: 0;\n}\n.filtro-pesquisa__input[_ngcontent-%COMP%] {\n  border: none;\n  outline: none;\n  font-size: 1.4rem;\n  color: #36434d;\n  background: transparent;\n  width: 100%;\n}\n.filtro-pesquisa__input[_ngcontent-%COMP%]::placeholder {\n  color: #8c9aab;\n}\n\n.filtro-select[_ngcontent-%COMP%] {\n  position: relative;\n  height: 3.6rem;\n}\n.filtro-select__control[_ngcontent-%COMP%] {\n  appearance: none;\n  -webkit-appearance: none;\n  height: 100%;\n  padding: 0 3.6rem 0 1.2rem;\n  border: 0.1rem solid #c5d3de;\n  border-radius: 0.4rem;\n  font-size: 1.4rem;\n  color: #36434d;\n  background: #fff;\n  cursor: pointer;\n  outline: none;\n  min-width: 16rem;\n  transition: border-color 0.2s;\n}\n.filtro-select__control[_ngcontent-%COMP%]:focus {\n  border-color: #038e57;\n}\n.filtro-select__arrow[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 0.8rem;\n  top: 50%;\n  transform: translateY(-50%);\n  width: 2rem;\n  height: 2rem;\n  color: #8c9aab;\n  pointer-events: none;\n}\n.filtro-select__clear[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 0.6rem;\n  top: 50%;\n  transform: translateY(-50%);\n  width: 2rem;\n  height: 2rem;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: transparent;\n  border: none;\n  cursor: pointer;\n  color: #8c9aab;\n  padding: 0;\n}\n.filtro-select__clear[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 1.4rem;\n  height: 1.4rem;\n}\n.filtro-select__clear[_ngcontent-%COMP%]:hover {\n  color: #36434d;\n}\n\n.btn-inserir[_ngcontent-%COMP%] {\n  height: 3.6rem;\n  padding: 0 2rem;\n  background-color: #038e57;\n  color: #fff;\n  border: none;\n  border-radius: 0.4rem;\n  font-size: 1.4rem;\n  font-weight: 600;\n  font-family: Inter, sans-serif;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 0.2s;\n}\n.btn-inserir[_ngcontent-%COMP%]:hover {\n  background-color: rgb(2.155862069, 102.044137931, 62.52);\n}\n.btn-inserir[_ngcontent-%COMP%]:active {\n  background-color: rgb(1.5227586207, 72.0772413793, 44.16);\n}\n\n.view-toggle[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  border: 0.1rem solid #c5d3de;\n  border-radius: 0.4rem;\n  overflow: hidden;\n}\n.view-toggle__btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 3.6rem;\n  height: 3.6rem;\n  background: #fff;\n  border: none;\n  cursor: pointer;\n  color: #8c9aab;\n  transition: background-color 0.2s, color 0.2s;\n}\n.view-toggle__btn[_ngcontent-%COMP%]    + .view-toggle__btn[_ngcontent-%COMP%] {\n  border-left: 0.1rem solid #c5d3de;\n}\n.view-toggle__btn[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 1.8rem;\n  height: 1.8rem;\n}\n.view-toggle__btn[_ngcontent-%COMP%]:hover {\n  background-color: #f0f4f7;\n  color: #36434d;\n}\n.view-toggle__btn--active[_ngcontent-%COMP%] {\n  background-color: #038e57;\n  color: #fff;\n}\n.view-toggle__btn--active[_ngcontent-%COMP%]:hover {\n  background-color: rgb(2.155862069, 102.044137931, 62.52);\n}\n\n@media (max-width: 768px) {\n  .filtros[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .filtros__esquerda[_ngcontent-%COMP%], \n   .filtros__direita[_ngcontent-%COMP%] {\n    width: 100%;\n    flex-wrap: wrap;\n  }\n  .filtro-pesquisa[_ngcontent-%COMP%] {\n    flex: 1;\n    min-width: unset;\n  }\n  .filtro-select__control[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .btn-inserir[_ngcontent-%COMP%] {\n    width: 100%;\n    justify-content: center;\n  }\n}\n.tabs[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  flex-direction: row;\n  align-items: flex-end;\n  gap: 0;\n  margin-bottom: 2.4rem;\n}\n.tabs__line[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  width: 100%;\n  height: 0.1rem;\n  background-color: #d8e1e9;\n  z-index: 0;\n}\n\n.tab[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n  padding: 1rem 2rem;\n  background: transparent;\n  border: none;\n  border-bottom: 0.3rem solid transparent;\n  font-size: 1.4rem;\n  font-weight: 700;\n  font-family: inherit;\n  color: #8c9aab;\n  cursor: pointer;\n  transition: color 0.2s, border-color 0.2s;\n}\n.tab[_ngcontent-%COMP%]:hover {\n  color: #36434d;\n}\n.tab--active[_ngcontent-%COMP%] {\n  color: #038e57;\n  border-bottom-color: #038e57;\n}\n\n@media (max-width: 768px) {\n  .container[_ngcontent-%COMP%] {\n    padding: 1.6rem 1.2rem;\n  }\n  .container-orgaos[_ngcontent-%COMP%], \n   .container-orgaos[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%], \n   .container-orgaos[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .border-bottom[_ngcontent-%COMP%] {\n    width: 100%;\n    max-width: 100%;\n  }\n}\n@media (max-width: 480px) {\n  .container-orgaos[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]   .title[_ngcontent-%COMP%] {\n    font-size: 2rem;\n  }\n}\n.inserir-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  margin-top: -4.6rem;\n  margin-bottom: 4.8rem;\n}\n\n@keyframes _ngcontent-%COMP%_shimmer {\n  0% {\n    background-position: -80rem 0;\n  }\n  100% {\n    background-position: 80rem 0;\n  }\n}\n.sk[_ngcontent-%COMP%] {\n  background: linear-gradient(90deg, #e4e9ef 25%, #f0f4f7 50%, #e4e9ef 75%);\n  background-size: 160rem 100%;\n  animation: _ngcontent-%COMP%_shimmer 1.6s ease-in-out infinite;\n  border-radius: 0.4rem;\n}\n\n.sk--title[_ngcontent-%COMP%] {\n  width: 16rem;\n  height: 2rem;\n}\n\n.sk--divider[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 0.15rem;\n  border-radius: 0;\n}\n\n.sk--thumb[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 16rem;\n  border-radius: 0;\n  display: block;\n}\n\n.sk--badge[_ngcontent-%COMP%] {\n  width: 7rem;\n  height: 2rem;\n  border-radius: 10rem;\n}\n\n.sk--badge-sm[_ngcontent-%COMP%] {\n  width: 4.5rem;\n}\n\n.sk--meta-left[_ngcontent-%COMP%] {\n  width: 9rem;\n  height: 1.4rem;\n}\n\n.sk--stat[_ngcontent-%COMP%] {\n  width: 3rem;\n  height: 1.4rem;\n}\n\n.sk--circle[_ngcontent-%COMP%] {\n  width: 2.2rem;\n  height: 2.2rem;\n  border-radius: 50%;\n}\n\n.sk--line[_ngcontent-%COMP%] {\n  height: 1.6rem;\n}\n\n.sk--line-sm[_ngcontent-%COMP%] {\n  height: 1.1rem;\n}\n\n.sk--w75[_ngcontent-%COMP%] {\n  width: 75%;\n}\n\n.sk--w55[_ngcontent-%COMP%] {\n  width: 55%;\n}\n\n.sk--w65[_ngcontent-%COMP%] {\n  width: 65%;\n}\n\n.skeleton-secao[_ngcontent-%COMP%] {\n  margin-bottom: 4rem;\n  width: 100%;\n}\n\n.skeleton-secao__header[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.8rem;\n  margin-bottom: 2rem;\n}\n\n.skeleton-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 2rem;\n}\n@media (max-width: 1024px) {\n  .skeleton-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 600px) {\n  .skeleton-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n\n.skeleton-card[_ngcontent-%COMP%] {\n  border: 0.1rem solid #d8e1e9;\n  border-radius: 0.7rem;\n  overflow: hidden;\n  background: #fff;\n  display: flex;\n  flex-direction: column;\n}\n\n.skeleton-thumbnail[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  height: 16rem;\n  overflow: hidden;\n}\n\n.skeleton-badges[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0.8rem;\n  right: 0.8rem;\n  display: flex;\n  gap: 0.4rem;\n  align-items: center;\n}\n\n.skeleton-meta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0.8rem 1.4rem 0.4rem;\n}\n\n.skeleton-stats[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.8rem;\n}\n\n.skeleton-info[_ngcontent-%COMP%] {\n  padding: 0.6rem 1.4rem 1.4rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.8rem;\n  flex: 1;\n}"]
    });
  }
}

/***/ },

/***/ 70750
/*!*********************************************************************!*\
  !*** ./src/app/pages/conjunto-de-dados/conjunto-de-dados.module.ts ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ConjuntoDadosModule: () => (/* binding */ ConjuntoDadosModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 16213);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 49870);
/* harmony import */ var src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/shared/shared.module */ 93887);
/* harmony import */ var _solicitacoes_solicitacoes_shared_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../solicitacoes/solicitacoes-shared.module */ 55740);
/* harmony import */ var _alterar_perfil_alterar_perfil_shared_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../alterar-perfil/alterar-perfil-shared.module */ 56172);
/* harmony import */ var primeng_inputtext__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! primeng/inputtext */ 22242);
/* harmony import */ var primeng_dropdown__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! primeng/dropdown */ 88150);
/* harmony import */ var primeng_checkbox__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! primeng/checkbox */ 65430);
/* harmony import */ var primeng_radiobutton__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! primeng/radiobutton */ 494);
/* harmony import */ var primeng_editor__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! primeng/editor */ 21142);
/* harmony import */ var primeng_inputswitch__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! primeng/inputswitch */ 41631);
/* harmony import */ var primeng_chips__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! primeng/chips */ 29322);
/* harmony import */ var primeng_accordion__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! primeng/accordion */ 92637);
/* harmony import */ var primeng_textarea__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! primeng/textarea */ 70063);
/* harmony import */ var primeng_tooltip__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! primeng/tooltip */ 38542);
/* harmony import */ var primeng_dialog__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! primeng/dialog */ 86781);
/* harmony import */ var primeng_button__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! primeng/button */ 81141);
/* harmony import */ var primeng_toast__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! primeng/toast */ 69998);
/* harmony import */ var primeng_skeleton__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! primeng/skeleton */ 65716);
/* harmony import */ var primeng_tabview__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! primeng/tabview */ 74945);
/* harmony import */ var _conjunto_de_dados_component__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ./conjunto-de-dados.component */ 72575);
/* harmony import */ var _components_listar_conj_dados_listar_conj_dados_component__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ./components/listar-conj-dados/listar-conj-dados.component */ 64791);
/* harmony import */ var _components_card_user_card_user_component__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ./components/card-user/card-user.component */ 81823);
/* harmony import */ var _components_inserir_conj_dados_inserir_conj_dados_component__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ./components/inserir-conj-dados/inserir-conj-dados.component */ 80171);
/* harmony import */ var _components_inserir_conj_dados_form_inserir_form_inserir_component__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ./components/inserir-conj-dados/form-inserir/form-inserir.component */ 79952);
/* harmony import */ var _components_inserir_conj_dados_info_right_info_right_component__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ./components/inserir-conj-dados/info-right/info-right.component */ 44315);
/* harmony import */ var _components_listar_conj_dados_confirmar_exclusao_confirmar_exclusao_component__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ./components/listar-conj-dados/confirmar-exclusao/confirmar-exclusao.component */ 96304);
/* harmony import */ var _components_inserir_conj_dados_dados_recursos_dados_recursos_component__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ./components/inserir-conj-dados/dados-recursos/dados-recursos.component */ 84053);
/* harmony import */ var _components_configuracao_formulario_acesso_configuracao_formulario_acesso_component__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ./components/configuracao-formulario-acesso/configuracao-formulario-acesso.component */ 94091);
/* harmony import */ var _components_inserir_conj_dados_imagem_capa_imagem_capa_module__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ./components/inserir-conj-dados/imagem-capa/imagem-capa.module */ 79362);
/* harmony import */ var _local_ds_ds_componentes_component__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../../local/ds/ds-componentes.component */ 43250);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _solicitacoes_components_solicitacoes_solicitacoes_component__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ../solicitacoes/components/solicitacoes/solicitacoes.component */ 15519);
/* harmony import */ var _alterar_perfil_components_alterar_perfil_alterar_perfil_component__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ../alterar-perfil/components/alterar-perfil/alterar-perfil.component */ 5259);






// PrimeNG


































const routes = [{
  path: '',
  component: _conjunto_de_dados_component__WEBPACK_IMPORTED_MODULE_21__.ConjuntoDeDadosComponent
}, {
  path: 'inserir',
  component: _components_inserir_conj_dados_inserir_conj_dados_component__WEBPACK_IMPORTED_MODULE_24__.InserirConjDadosComponent
}, {
  path: 'ds',
  component: _local_ds_ds_componentes_component__WEBPACK_IMPORTED_MODULE_31__.DsComponentesComponent
},
// Versões para teste de usabilidade (A e B); "inserir" continua como é hoje.
{
  path: 'inserir/:versao',
  component: _components_inserir_conj_dados_inserir_conj_dados_component__WEBPACK_IMPORTED_MODULE_24__.InserirConjDadosComponent
}];
const COMPONENTS = [_conjunto_de_dados_component__WEBPACK_IMPORTED_MODULE_21__.ConjuntoDeDadosComponent, _components_listar_conj_dados_listar_conj_dados_component__WEBPACK_IMPORTED_MODULE_22__.ListarConjDadosComponent, _components_card_user_card_user_component__WEBPACK_IMPORTED_MODULE_23__.CardUserComponent, _components_inserir_conj_dados_inserir_conj_dados_component__WEBPACK_IMPORTED_MODULE_24__.InserirConjDadosComponent, _components_inserir_conj_dados_form_inserir_form_inserir_component__WEBPACK_IMPORTED_MODULE_25__.FormInserirComponent, _components_inserir_conj_dados_info_right_info_right_component__WEBPACK_IMPORTED_MODULE_26__.InfoRightComponent, _components_listar_conj_dados_confirmar_exclusao_confirmar_exclusao_component__WEBPACK_IMPORTED_MODULE_27__.ConfirmarExclusaoComponent, _components_inserir_conj_dados_dados_recursos_dados_recursos_component__WEBPACK_IMPORTED_MODULE_28__.DadosRecursosComponent, _components_configuracao_formulario_acesso_configuracao_formulario_acesso_component__WEBPACK_IMPORTED_MODULE_29__.ConfiguracaoFormularioAcessoComponent];
const PRIMENG_MODULES = [primeng_inputtext__WEBPACK_IMPORTED_MODULE_6__.InputTextModule, primeng_textarea__WEBPACK_IMPORTED_MODULE_14__.TextareaModule, primeng_dropdown__WEBPACK_IMPORTED_MODULE_7__.DropdownModule, primeng_checkbox__WEBPACK_IMPORTED_MODULE_8__.CheckboxModule, primeng_radiobutton__WEBPACK_IMPORTED_MODULE_9__.RadioButtonModule, primeng_editor__WEBPACK_IMPORTED_MODULE_10__.EditorModule, primeng_toast__WEBPACK_IMPORTED_MODULE_18__.ToastModule, primeng_skeleton__WEBPACK_IMPORTED_MODULE_19__.SkeletonModule, primeng_accordion__WEBPACK_IMPORTED_MODULE_13__.AccordionModule, primeng_inputswitch__WEBPACK_IMPORTED_MODULE_11__.InputSwitchModule, primeng_chips__WEBPACK_IMPORTED_MODULE_12__.ChipsModule, primeng_tooltip__WEBPACK_IMPORTED_MODULE_15__.TooltipModule, primeng_dialog__WEBPACK_IMPORTED_MODULE_16__.DialogModule, primeng_button__WEBPACK_IMPORTED_MODULE_17__.ButtonModule, primeng_tabview__WEBPACK_IMPORTED_MODULE_20__.TabViewModule];
class ConjuntoDadosModule {
  static {
    this.ɵfac = function ConjuntoDadosModule_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ConjuntoDadosModule)();
    };
  }
  static {
    this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵdefineNgModule"]({
      type: ConjuntoDadosModule
    });
  }
  static {
    this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵdefineInjector"]({
      imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.ReactiveFormsModule, _angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule.forChild(routes), src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_3__.SharedModule, _solicitacoes_solicitacoes_shared_module__WEBPACK_IMPORTED_MODULE_4__.SolicitacoesSharedModule, _alterar_perfil_alterar_perfil_shared_module__WEBPACK_IMPORTED_MODULE_5__.AlterarPerfilSharedModule, _components_inserir_conj_dados_imagem_capa_imagem_capa_module__WEBPACK_IMPORTED_MODULE_30__.ImagemCapaModule, PRIMENG_MODULES]
    });
  }
}
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵsetNgModuleScope"](ConjuntoDadosModule, {
    declarations: [_conjunto_de_dados_component__WEBPACK_IMPORTED_MODULE_21__.ConjuntoDeDadosComponent, _components_listar_conj_dados_listar_conj_dados_component__WEBPACK_IMPORTED_MODULE_22__.ListarConjDadosComponent, _components_card_user_card_user_component__WEBPACK_IMPORTED_MODULE_23__.CardUserComponent, _components_inserir_conj_dados_inserir_conj_dados_component__WEBPACK_IMPORTED_MODULE_24__.InserirConjDadosComponent, _components_inserir_conj_dados_form_inserir_form_inserir_component__WEBPACK_IMPORTED_MODULE_25__.FormInserirComponent, _components_inserir_conj_dados_info_right_info_right_component__WEBPACK_IMPORTED_MODULE_26__.InfoRightComponent, _components_listar_conj_dados_confirmar_exclusao_confirmar_exclusao_component__WEBPACK_IMPORTED_MODULE_27__.ConfirmarExclusaoComponent, _components_inserir_conj_dados_dados_recursos_dados_recursos_component__WEBPACK_IMPORTED_MODULE_28__.DadosRecursosComponent, _components_configuracao_formulario_acesso_configuracao_formulario_acesso_component__WEBPACK_IMPORTED_MODULE_29__.ConfiguracaoFormularioAcessoComponent],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.ReactiveFormsModule, _angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule, src_app_shared_shared_module__WEBPACK_IMPORTED_MODULE_3__.SharedModule, _solicitacoes_solicitacoes_shared_module__WEBPACK_IMPORTED_MODULE_4__.SolicitacoesSharedModule, _alterar_perfil_alterar_perfil_shared_module__WEBPACK_IMPORTED_MODULE_5__.AlterarPerfilSharedModule, _components_inserir_conj_dados_imagem_capa_imagem_capa_module__WEBPACK_IMPORTED_MODULE_30__.ImagemCapaModule, primeng_inputtext__WEBPACK_IMPORTED_MODULE_6__.InputTextModule, primeng_textarea__WEBPACK_IMPORTED_MODULE_14__.TextareaModule, primeng_dropdown__WEBPACK_IMPORTED_MODULE_7__.DropdownModule, primeng_checkbox__WEBPACK_IMPORTED_MODULE_8__.CheckboxModule, primeng_radiobutton__WEBPACK_IMPORTED_MODULE_9__.RadioButtonModule, primeng_editor__WEBPACK_IMPORTED_MODULE_10__.EditorModule, primeng_toast__WEBPACK_IMPORTED_MODULE_18__.ToastModule, primeng_skeleton__WEBPACK_IMPORTED_MODULE_19__.SkeletonModule, primeng_accordion__WEBPACK_IMPORTED_MODULE_13__.AccordionModule, primeng_inputswitch__WEBPACK_IMPORTED_MODULE_11__.InputSwitchModule, primeng_chips__WEBPACK_IMPORTED_MODULE_12__.ChipsModule, primeng_tooltip__WEBPACK_IMPORTED_MODULE_15__.TooltipModule, primeng_dialog__WEBPACK_IMPORTED_MODULE_16__.DialogModule, primeng_button__WEBPACK_IMPORTED_MODULE_17__.ButtonModule, primeng_tabview__WEBPACK_IMPORTED_MODULE_20__.TabViewModule]
  });
})();
_angular_core__WEBPACK_IMPORTED_MODULE_32__["ɵɵsetComponentScope"](_conjunto_de_dados_component__WEBPACK_IMPORTED_MODULE_21__.ConjuntoDeDadosComponent, function () {
  return [_angular_common__WEBPACK_IMPORTED_MODULE_0__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_1__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_1__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_1__["ɵNgSelectMultipleOption"], _angular_forms__WEBPACK_IMPORTED_MODULE_1__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.SelectControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.MaxLengthValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormControlName, _solicitacoes_components_solicitacoes_solicitacoes_component__WEBPACK_IMPORTED_MODULE_33__.SolicitacoesComponent, _alterar_perfil_components_alterar_perfil_alterar_perfil_component__WEBPACK_IMPORTED_MODULE_34__.AlterarPerfilComponent, primeng_dropdown__WEBPACK_IMPORTED_MODULE_7__.Dropdown, _components_listar_conj_dados_listar_conj_dados_component__WEBPACK_IMPORTED_MODULE_22__.ListarConjDadosComponent, _components_card_user_card_user_component__WEBPACK_IMPORTED_MODULE_23__.CardUserComponent];
}, []);

/***/ },

/***/ 87219
/*!************************************************!*\
  !*** ./src/app/shared/utilites/string.util.ts ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   contarCaracteresComEspeciais: () => (/* binding */ contarCaracteresComEspeciais),
/* harmony export */   limitarTextoComEspeciais: () => (/* binding */ limitarTextoComEspeciais),
/* harmony export */   maxCaracteresComEspeciaisValidator: () => (/* binding */ maxCaracteresComEspeciaisValidator),
/* harmony export */   normalize: () => (/* binding */ normalize),
/* harmony export */   zeroFill: () => (/* binding */ zeroFill)
/* harmony export */ });
function normalize(value) {
  if (typeof value === 'string') {
    return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
  return '';
}
function zeroFill(value, size = 11) {
  if (value) {
    const inputString = value.toString();
    if (inputString.length > size) {
      throw new Error(`O número informado é maior que ${size}.`);
    }
    const zerosNeeded = 11 - inputString.length;
    const zeroString = '0'.repeat(zerosNeeded);
    return zeroString + inputString;
  } else {
    return value;
  }
}
/**
 * Peso em bytes UTF-8 de um code point:
 *   - ASCII → 1
 *   - acentuados / cedilha (Latin-1 estendido, U+0080–U+07FF) → 2
 *   - travessão `—`, aspas tipográficas `“ ” ‘ ’`, `…`, símbolos, CJK → 3
 *   - emojis e demais planos suplementares → 4
 *
 * Como recebe code point (não code unit), pares surrogate já vêm resolvidos.
 */
function pesoUtf8(codePoint) {
  if (codePoint < 0x80) {
    return 1;
  }
  if (codePoint < 0x800) {
    return 2;
  }
  if (codePoint < 0x10000) {
    return 3;
  }
  return 4;
}
/** Peso UTF-8 de um caractere (elemento de `[...string]`, ou seja, 1 code point). */
const pesoChar = char => pesoUtf8(char.codePointAt(0) ?? 0);
/**
 * Conta o tamanho de um texto considerando o peso dos caracteres especiais.
 *
 * Cada caractere vale o número de bytes que ocupa em UTF-8 — que é como o banco
 * (colunas Oracle `VARCHAR2(n)` com semântica BYTE) mede o tamanho: ASCII
 * (`a-z`, `0-9`, `!@#$` …) → 1; acentuados (`á`, `ç`, `ã` …) → 2; travessão `—`,
 * aspas tipográficas `“ ” ‘ ’`, `…`, símbolos → 3; emojis → 4.
 *
 * Não é "quantos caracteres especiais tem" — é o comprimento total, só que os
 * especiais contam mais de 1. Cobre qualquer caractere especial sem lista fixa.
 */
function contarCaracteresComEspeciais(value) {
  if (typeof value !== 'string') {
    return 0;
  }
  return [...value].reduce((total, char) => total + pesoChar(char), 0);
}
/**
 * Corta `value` para caber em `maxCaracteres` unidades de
 * {@link contarCaracteresComEspeciais}, sem quebrar um caractere — nem um
 * emoji — no meio.
 */
function limitarTextoComEspeciais(value, maxCaracteres) {
  if (typeof value !== 'string') {
    return '';
  }
  let total = 0;
  let resultado = '';
  for (const char of value) {
    total += pesoChar(char);
    if (total > maxCaracteres) {
      break;
    }
    resultado += char;
  }
  return resultado;
}
/**
 * Validator de formulário equivalente a `Validators.maxLength`, mas usando
 * {@link contarCaracteresComEspeciais} — leva em conta o peso dos caracteres
 * especiais. Erro retornado: `{ maxCaracteresComEspeciais: { limite, atual } }`.
 */
function maxCaracteresComEspeciaisValidator(maxCaracteres) {
  return control => {
    const atual = contarCaracteresComEspeciais(control.value);
    return atual > maxCaracteres ? {
      maxCaracteresComEspeciais: {
        limite: maxCaracteres,
        atual
      }
    } : null;
  };
}

/***/ }

}]);