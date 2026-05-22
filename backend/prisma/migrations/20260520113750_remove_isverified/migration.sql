/*
  Warnings:

  - You are about to drop the column `isVerified` on the `admin` table. All the data in the column will be lost.
  - You are about to drop the column `isVerified` on the `user` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `admin` DROP COLUMN `isVerified`;

-- AlterTable
ALTER TABLE `user` DROP COLUMN `isVerified`;
