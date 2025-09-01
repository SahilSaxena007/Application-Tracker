-- CreateTable
CREATE TABLE "Company" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "tier" INTEGER NOT NULL,
    "salaryRange" TEXT,
    "reputation" INTEGER,
    "techGrowth" TEXT,
    "difficulty" TEXT,
    "currentOffer" BOOLEAN NOT NULL DEFAULT false,
    "offerCompare" TEXT,
    "status" TEXT NOT NULL,
    "openingDate" TIMESTAMP(3),
    "closingDate" TIMESTAMP(3),
    "notes" TEXT,
    "link" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Company_pkey" PRIMARY KEY ("id")
);
