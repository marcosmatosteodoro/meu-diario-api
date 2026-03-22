import Constants from '../utilities/constants.js';

/**
 * Classe abstrata para controllers
 * Define a estrutura básica que todos os controllers devem seguir
 */
export default class AbstractController {
  constructor(Repository) {
    if (new.target === AbstractController) {
      throw new Error('AbstractController não pode ser instanciada diretamente');
    }

    this.repository = new Repository();
    this.getSelectFields();
    this.getSimpleWhere();
  }

  static init() {
    throw new Error('Método init() deve ser implementado na classe filha');
  }

  getSelectFields() {
    throw new Error('Método getSelectFields() deve ser implementado na classe filha');
  }

  getSimpleWhere() {
    this.where = {};
  }

  /**
   * Método padronizado para tratamento de erros
   * @param {Error} error - Erro a ser tratado
   * @param {string} messageKey - Chave de tradução da mensagem
   * @param {number} statusCode - Código de status HTTP (padrão: 500)
   * @returns {Response} Resposta HTTP com erro
   */
  handleError(error, messageKey = 'error.internal', statusCode = 500) {
    console.error(`[${this.constructor.name}] Erro:`, error);

    const errorResponse = {
      message: this.req.t ? this.req.t(messageKey) : 'Erro interno do servidor',
      error: error.message
    };

    // Em ambiente de desenvolvimento, inclui stack trace
    if (Constants.env === 'development') {
      errorResponse.stack = error.stack;
    }

    return this.res.status(statusCode).json(errorResponse);
  }

  getWhereClauseByQuerySearch({ query, fields }) {
    this.where.OR = fields.map(field => ({ [field]: { contains: query } }));
  }

  getId(req) {
    return parseInt(req.params.id);
  }
}
