import { PrismaClient } from '../generated/client/index.js';
import { ProfessoresSeed } from './models/professoresSeed.js';

export default class Seed {
  constructor(prisma) {
    this.prisma = prisma;
    this.seeds = ['professores'];
  }

  async execute() {
    console.log('🌱 Iniciando seed do banco de dados...');

    console.log('👥 Criando professores...');
    this.professores = await ProfessoresSeed.handle(this.params);
    this.updateParams();

    this.seeds.forEach(seed => {
      console.log(`✅ Criado ${this[seed].length} ${seed}`);
    });
  }

  updateParams() {
    this.params = {
      professores: this.professores
    };
  }

  static async handle() {
    const prisma = new PrismaClient();
    const seed = new Seed(prisma);

    seed
      .execute()
      .catch(e => {
        console.error('💥 Falha no seed:', e);
        process.exit(1);
      })
      .finally(async () => {
        await prisma.$disconnect();
      });
  }
}

Seed.handle();
