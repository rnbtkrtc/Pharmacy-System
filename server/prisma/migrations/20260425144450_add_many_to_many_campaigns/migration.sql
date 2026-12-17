/*
  Warnings:

  - You are about to drop the column `medicineId` on the `Campaign` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "Campaign" DROP CONSTRAINT "Campaign_medicineId_fkey";

-- AlterTable
ALTER TABLE "Campaign" DROP COLUMN "medicineId";

-- CreateTable
CREATE TABLE "CampaignMedicine" (
    "campaignId" INTEGER NOT NULL,
    "medicineId" INTEGER NOT NULL,

    CONSTRAINT "CampaignMedicine_pkey" PRIMARY KEY ("campaignId","medicineId")
);

-- AddForeignKey
ALTER TABLE "CampaignMedicine" ADD CONSTRAINT "CampaignMedicine_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "Campaign"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CampaignMedicine" ADD CONSTRAINT "CampaignMedicine_medicineId_fkey" FOREIGN KEY ("medicineId") REFERENCES "Medicine"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
