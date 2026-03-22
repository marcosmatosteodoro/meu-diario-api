import WeightRepository from '../repositories/weightRepository.js';
import AbstractController from './abstractController.js';

export class WeightController extends AbstractController {
  constructor(Repository) {
    super(Repository);
  }

  getSelectFields() {
    this.selectFields = {
      id: true,
      value: true,
      user: false,
      userId: true,
      createdAt: true,
      updatedAt: true
    };
  }

  static init() {
    return new WeightController(WeightRepository);
  }

  static async getWeightList(req, res) {
    try {
      const controller = WeightController.init();
      const weights = await controller.getWeights();

      if (!weights || weights.length === 0) {
        return res.status(204).json();
      }

      return res.status(200).json({
        count: weights.length,
        data: weights
      });
    } catch (error) {
      return res.status(500).json({
        message: 'Erro ao listar pesos',
        error: error.message
      });
      // return this.handleError(error, 'weights.list.error');
    }
  }

  static async getWeightById(req, res) {
    const controller = WeightController.init();
    const id = controller.getId(req);
    const where = { id };
    const weight = await controller.getWeight({ where });

    if (!weight) {
      return res.status(404).json({
        message: 'Peso não encontrado'
      });
    }

    return res.status(200).json(weight);
  }

  static async createWeight(req, res) {
    try {
      const controller = WeightController.init();
      const weightData = controller.prepareWeight(req.body);

      const newWeight = await controller.repository.create(weightData, {
        select: controller.selectFields
      });

      return res.status(201).json(newWeight);
    } catch (error) {
      return res.status(500).json({
        message: 'Erro ao criar peso',
        error: error.message
      });
      // return this.handleError(error, 'weights.create.error');
    }
  }

  static async updateWeight(req, res) {
    try {
      const controller = WeightController.init();
      const id = controller.getId(req);
      const where = { id };
      const weight = await controller.getWeight({ where });

      if (!weight) {
        return res.status(404).json({
          message: 'Peso não encontrado'
        });
      }

      const weightData = controller.prepareWeight(req.body, weight);

      const updatedWeight = await controller.repository.update(where, weightData, {
        select: controller.selectFields
      });

      return res.status(200).json(updatedWeight);
    } catch (error) {
      return res.status(500).json({
        message: 'Erro ao atualzar peso',
        error: error.message
      });
    }
  }

  static async deleteWeight(req, res) {
    try {
      const controller = WeightController.init();
      const id = controller.getId(req);
      const where = { id };
      const weight = await controller.getWeight({ where });

      if (!weight) {
        return res.status(404).json({
          message: 'Peso não encontrado'
        });
      }

      await controller.repository.delete({ id });

      return res.status(204).json();
    } catch (error) {
      return res.status(500).json({
        message: 'Erro ao deletar peso    ',
        error: error.message
      });
    }
  }

  // Privates
  async getWeights(params = {}) {
    const newParams = {
      ...params,
      where: params?.where || {},
      select: params?.select || this.selectFields
    };

    return await this.repository.selectMany(newParams);
  }

  async getWeight(params) {
    const newParams = {
      ...params,
      where: params?.where || {},
      select: params?.select || this.selectFields
    };

    console.log('GetWeight params:', newParams);

    return await this.repository.selectOne(newParams);
  }

  async isWeightEmailExistsService(email) {
    const weight = await this.repository.selectOne({
      where: { email: email },
      select: { id: true }
    });

    return Boolean(weight);
  }

  prepareWeight(data, weight = {}) {
    const newData = { ...weight, ...data };
    return {
      value: parseFloat(newData.value),
      userId: parseInt(newData.userId)
    };
  }
}
