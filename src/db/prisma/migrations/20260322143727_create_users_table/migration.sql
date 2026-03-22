/*
  Warnings:

  - The primary key for the `users` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `dataAtualizacao` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `dataCriacao` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `idiomas` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `nome` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `permissao` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `resetarSenha` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `senha` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `sobrenome` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `telefone` on the `users` table. All the data in the column will be lost.
  - The `id` column on the `users` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to drop the `alunos` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `aulas` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `configuracoes` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `contratos` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `dias_aula` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `dias_funcionamento` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `disponibilidades_professor` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `lastName` to the `users` table without a default value. This is not possible if the table is not empty.
  - Added the required column `name` to the `users` table without a default value. This is not possible if the table is not empty.
  - Added the required column `password` to the `users` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `users` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."aulas" DROP CONSTRAINT "aulas_idAluno_fkey";

-- DropForeignKey
ALTER TABLE "public"."aulas" DROP CONSTRAINT "aulas_idContrato_fkey";

-- DropForeignKey
ALTER TABLE "public"."aulas" DROP CONSTRAINT "aulas_idProfessor_fkey";

-- DropForeignKey
ALTER TABLE "public"."contratos" DROP CONSTRAINT "contratos_idAluno_fkey";

-- DropForeignKey
ALTER TABLE "public"."dias_aula" DROP CONSTRAINT "dias_aula_idAluno_fkey";

-- DropForeignKey
ALTER TABLE "public"."dias_aula" DROP CONSTRAINT "dias_aula_idContrato_fkey";

-- DropForeignKey
ALTER TABLE "public"."dias_funcionamento" DROP CONSTRAINT "dias_funcionamento_configuracaoId_fkey";

-- DropForeignKey
ALTER TABLE "public"."disponibilidades_professor" DROP CONSTRAINT "disponibilidades_professor_userId_fkey";

-- AlterTable
ALTER TABLE "users" DROP CONSTRAINT "users_pkey",
DROP COLUMN "dataAtualizacao",
DROP COLUMN "dataCriacao",
DROP COLUMN "idiomas",
DROP COLUMN "nome",
DROP COLUMN "permissao",
DROP COLUMN "resetarSenha",
DROP COLUMN "senha",
DROP COLUMN "sobrenome",
DROP COLUMN "telefone",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "lastName" TEXT NOT NULL,
ADD COLUMN     "name" TEXT NOT NULL,
ADD COLUMN     "password" TEXT NOT NULL,
ADD COLUMN     "resetPassword" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "users_pkey" PRIMARY KEY ("id");

-- DropTable
DROP TABLE "public"."alunos";

-- DropTable
DROP TABLE "public"."aulas";

-- DropTable
DROP TABLE "public"."configuracoes";

-- DropTable
DROP TABLE "public"."contratos";

-- DropTable
DROP TABLE "public"."dias_aula";

-- DropTable
DROP TABLE "public"."dias_funcionamento";

-- DropTable
DROP TABLE "public"."disponibilidades_professor";

-- DropEnum
DROP TYPE "public"."DiaDaSemana";

-- DropEnum
DROP TYPE "public"."Idioma";

-- DropEnum
DROP TYPE "public"."Permissao";

-- DropEnum
DROP TYPE "public"."StatusAula";

-- DropEnum
DROP TYPE "public"."StatusContrato";

-- DropEnum
DROP TYPE "public"."TipoAula";
