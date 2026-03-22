import UserRepository from '../repositories/userRepository.js';
import AbstractController from './abstractController.js';

export class UserController extends AbstractController {
  constructor(Repository) {
    super(Repository);
  }

  getRepository() {
    this.repository = new UserRepository();
  }

  getSelectFields() {
    this.selectFields = {
      id: true,
      name: true,
      lastName: true,
      email: true,
      password: true,
      resetPassword: true,
      weights: true,
      createdAt: true,
      updatedAt: true
    };
  }

  static init() {
    return new UserController(UserRepository);
  }

  static async getUserList(req, res) {
    try {
      const controller = UserController.init();
      const users = await controller.getUsers();

      if (!users || users.length === 0) {
        return res.status(204).json();
      }

      return res.status(200).json({
        count: users.length,
        data: users
      });
    } catch (error) {
      return res.status(500).json({
        message: 'Erro ao listar usuários',
        error: error.message
      });
      // return this.handleError(error, 'users.list.error');
    }
  }

  static async getUserById(req, res) {
    const controller = UserController.init();
    const id = controller.getId(req);
    const where = { id };
    const user = await controller.getUser({ where });

    if (!user) {
      return res.status(404).json({
        message: 'Usuário não encontrado'
      });
    }

    return res.status(200).json(user);
  }

  static async createUser(req, res) {
    try {
      const controller = UserController.init();
      const { email } = req.body;

      if (await controller.isUserEmailExistsService(email)) {
        return res.status(409).json({
          message: 'Email já existe'
        });
      }

      const userData = controller.prepareUser(req.body);

      const newUser = await controller.repository.create(userData, {
        select: controller.selectFields
      });

      return res.status(201).json(newUser);
    } catch (error) {
      return res.status(500).json({
        message: 'Erro ao criar usuário',
        error: error.message
      });
      // return this.handleError(error, 'users.create.error');
    }
  }

  static async updateUser(req, res) {
    try {
      const controller = UserController.init();
      const id = controller.getId(req);
      const where = { id };
      const { email } = req.body;
      const user = await controller.getUser({ where });

      if (!user) {
        return res.status(404).json({
          message: 'Usuário não encontrado'
        });
      }

      if (user.email !== email && (await controller.isUserEmailExistsService(email))) {
        return res.status(409).json({
          message: 'Email já existe'
        });
      }

      const userData = controller.prepareUser(req.body, user);

      const updatedUser = await controller.repository.update(where, userData, {
        select: controller.selectFields
      });

      return res.status(200).json(updatedUser);
    } catch (error) {
      return res.status(500).json({
        message: 'Erro ao atualzar usuário',
        error: error.message
      });
    }
  }

  static async deleteUser(req, res) {
    try {
      const controller = UserController.init();
      const id = controller.getId(req);
      const where = { id };
      const user = await controller.getUser({ where });

      if (!user) {
        return res.status(404).json({
          message: 'Usuário não encontrado'
        });
      }

      await controller.repository.delete({ id });

      return res.status(204).json();
    } catch (error) {
      return res.status(500).json({
        message: 'Erro ao deletar usuário',
        error: error.message
      });
    }
  }

  // Privates
  async getUsers(params = {}) {
    const newParams = {
      ...params,
      where: params?.where || {},
      select: params?.select || this.selectFields
    };

    return await this.repository.selectMany(newParams);
  }

  async getUser(params) {
    const newParams = {
      ...params,
      where: params?.where || {},
      select: params?.select || this.selectFields
    };

    console.log('GetUser params:', newParams);

    return await this.repository.selectOne(newParams);
  }

  async isUserEmailExistsService(email) {
    const user = await this.repository.selectOne({
      where: { email: email },
      select: { id: true }
    });

    return Boolean(user);
  }

  prepareUser(data, user = {}) {
    const newData = { ...user, ...data };
    return {
      name: newData.name,
      lastName: newData.lastName,
      email: newData.email,
      password: newData.password,
      resetPassword: newData.resetPassword || false
    };
  }
}
