import prisma from '../db/prisma.js';
import AbstractRepository from './abstractRepository.js';

/**
 * Repository para operações com usuários
 * Centraliza todas as operações de banco de dados relacionadas aos usuários
 */
export default class WeightRepository extends AbstractRepository {
  getEntity() {
    return prisma.weight;
  }
}
