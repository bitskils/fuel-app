import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import BillForm, { type BillData } from "@/components/BillForm";
import ReceiptPreview from "@/components/ReceiptPreview";
import { Printer, RotateCcw, Fuel } from "lucide-react";

const defaultBill: BillData = {
  stationName: "J.T. PETROLEUM",
  stationAddress: "RAJNAGAR EXT., GZB., U.P.",
  receiptNo: "E5367",
  localId: "00221175",
  fipNo: "01",
  nozzleNo: "03",
  product: "Petrol",
  density: "755.7",
  presetType: "Non Preset",
  rate: "94.73",
  volume: "7.36",
  amount: "697.21",
  vehicleNo: "",
  mobileNo: "",
  date: new Date().toISOString().split("T")[0],
  time: new Date().toTimeString().slice(0, 5),
  attendantId: "",
  companyLogo: "bharat",
};

const Index = () => {
  const [billData, setBillData] = useState<BillData>(defaultBill);
  const receiptRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleReset = () => {
    setBillData({
      ...defaultBill,
      date: new Date().toISOString().split("T")[0],
      time: new Date().toTimeString().slice(0, 5),
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="container max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
              <Fuel className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground">Fuel Bill Generator</h1>
              <p className="text-xs text-muted-foreground">Generate & print fuel receipts instantly</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleReset}>
              <RotateCcw className="h-4 w-4 mr-1" /> Reset
            </Button>
            <Button size="sm" onClick={handlePrint}>
              <Printer className="h-4 w-4 mr-1" /> Print
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Side */}
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <h2 className="text-base font-semibold text-foreground mb-4">Bill Details</h2>
            <BillForm data={billData} onChange={setBillData} />
          </div>

          {/* Preview Side */}
          <div>
            <div className="sticky top-24">
              <h2 className="text-base font-semibold text-foreground mb-4 text-center">Receipt Preview</h2>
              <div ref={receiptRef} className="flex justify-center">
                <ReceiptPreview data={billData} />
              </div>
              <div className="text-center mt-4">
                <Button onClick={handlePrint} className="w-full max-w-[300px]">
                  <Printer className="h-4 w-4 mr-2" /> Print / Download Receipt
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
