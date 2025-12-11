-- CreateEnum
CREATE TYPE "SaleType" AS ENUM ('DIRECT_PURCHASE', 'COMMISSION');

-- CreateEnum
CREATE TYPE "SaleStatus" AS ENUM ('DRAFT', 'PENDING', 'COMPLETED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "PaymentMethod" AS ENUM ('CASH', 'BANK_TRANSFER', 'FINANCING', 'MIXED');

-- CreateTable
CREATE TABLE "sales" (
    "id" TEXT NOT NULL,
    "saleNumber" TEXT NOT NULL,
    "saleType" "SaleType" NOT NULL,
    "status" "SaleStatus" NOT NULL DEFAULT 'DRAFT',
    "vehicleBrand" TEXT NOT NULL,
    "vehicleModel" TEXT NOT NULL,
    "vehicleYear" INTEGER NOT NULL,
    "vehiclePlate" TEXT NOT NULL,
    "vehicleMileage" INTEGER NOT NULL,
    "vehicleVin" TEXT,
    "vehicleColor" TEXT,
    "sellerName" TEXT NOT NULL,
    "sellerDni" TEXT NOT NULL,
    "sellerPhone" TEXT NOT NULL,
    "sellerEmail" TEXT,
    "buyerName" TEXT NOT NULL,
    "buyerDni" TEXT NOT NULL,
    "buyerPhone" TEXT NOT NULL,
    "buyerEmail" TEXT,
    "buyerAddress" TEXT,
    "purchasePrice" DOUBLE PRECISION,
    "salePrice" DOUBLE PRECISION NOT NULL,
    "commissionAmount" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "commissionRate" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "reconditioningCost" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "otherCosts" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "profitMargin" DOUBLE PRECISION,
    "profitPercentage" DOUBLE PRECISION,
    "paymentMethod" "PaymentMethod" NOT NULL,
    "downPayment" DOUBLE PRECISION,
    "financingAmount" DOUBLE PRECISION,
    "financingEntity" TEXT,
    "purchaseDate" TIMESTAMP(3),
    "saleDate" TIMESTAMP(3),
    "deliveryDate" TIMESTAMP(3),
    "hasInvoice" BOOLEAN NOT NULL DEFAULT false,
    "hasPurchaseContract" BOOLEAN NOT NULL DEFAULT false,
    "hasSaleContract" BOOLEAN NOT NULL DEFAULT false,
    "hasTransferDocs" BOOLEAN NOT NULL DEFAULT false,
    "notes" TEXT,
    "internalNotes" TEXT,
    "createdBy" TEXT,
    "soldBy" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "sales_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "sales_saleNumber_key" ON "sales"("saleNumber");
