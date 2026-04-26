-- CreateTable
CREATE TABLE "CalculatorSetting" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "key" TEXT NOT NULL,
    "value" REAL NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "CalculatorSetting_key_key" ON "CalculatorSetting"("key");
