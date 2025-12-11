-- CreateTable
CREATE TABLE "quotation_params" (
    "id" TEXT NOT NULL,
    "brand" TEXT NOT NULL,
    "model" TEXT NOT NULL,
    "depreciationPerYear" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "depreciationPer100kKm" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "excellentConditionAdjustment" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "goodConditionAdjustment" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "fairConditionAdjustment" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "poorConditionAdjustment" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "directPurchaseMargin" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "commissionSaleRate" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "reconditioningCost" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "basePrice" DOUBLE PRECISION,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "createdBy" TEXT,

    CONSTRAINT "quotation_params_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "quotation_params_brand_model_key" ON "quotation_params"("brand", "model");
