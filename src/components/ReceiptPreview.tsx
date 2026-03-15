import type { BillData } from "./BillForm";
import bharatLogo from "@/assets/Bharat_bw.png";
import hpLogo from "@/assets/HP_bw.png";
import indianOilLogo from "@/assets/indian_oil_bw.png";

interface ReceiptPreviewProps {
  data: BillData;
}

const companyLogos: Record<string, string> = {
  bharat: bharatLogo,
  indian: indianOilLogo,
  hp: hpLogo,
};

const padNum = (val: string, intLen: number, decLen: number) => {
  if (!val) return "";
  const num = parseFloat(val);
  if (isNaN(num)) return val;
  const formatted = num.toFixed(decLen);
  return formatted.padStart(intLen + decLen + 1, "0");
};

const formatDate = (dateStr: string) => {
  if (!dateStr) return "00/00/00";
  const d = new Date(dateStr);
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${String(d.getFullYear()).slice(2)}`;
};

const ReceiptPreview = ({ data }: ReceiptPreviewProps) => {
  const company = data.companyLogo || "bharat";
  const printDate = formatDate(data.date);
  const printTime = data.time ? data.time : "10:00";

  const rate = data.rate ? parseFloat(data.rate).toFixed(2) : "";
  const volume = data.volume ? padNum(data.volume, 4, 2) : "";
  const amount = data.amount ? parseFloat(data.amount).toFixed(3) : "";

  return (
    <div
      id="receipt-preview"
      className="bg-receipt text-receipt-text w-[300px] mx-auto p-5 shadow-lg border border-receipt-border"
      style={{
        fontFamily: "'Courier New', Courier, monospace",
        fontSize: "12.5px",
        lineHeight: "1.7",
        letterSpacing: "0.02em",
      }}
    >
      {/* Company Logo */}
      <div className="text-center mb-2">
        <img
          src={companyLogos[company]}
          alt={company}
          className="h-12 mx-auto"
          style={{ filter: "grayscale(100%) opacity(0.6)" }}
        />
      </div>

      {/* Station Name */}
      <div className="mb-2">
        <div>{data.stationName || "STATION NAME"},</div>
        <div>{data.stationAddress || "ADDRESS"}</div>
      </div>

      {/* Receipt fields */}
      <div className="space-y-0">
        <Row label="Receipt No." value={data.receiptNo || "0000000000"} />
        <Row label="Local ID" value={data.localId || "0000000000"} />
        <Row label="FIP No." value={data.fipNo || "1"} />
        <Row label="Nozzle No." value={data.nozzleNo || "1"} />
        <Row label="Product" value={data.product || "Petrol"} />
      </div>

      <div className="mt-1">
        <Row label="Preset Type" value={data.presetType || "Amount"} />
        <Row label="Rate(Rs/L)" value={rate} />
        <Row label="Volume(L)" value={volume} />
        <Row label="Amount(Rs)" value={amount} />
        <Row label="Atot" value="0000000000.000" />
        <Row label="Vtot" value="0000000000.000" />
      </div>

      <div className="mt-1">
        <Row label="Vehicle No" value={data.vehicleNo || "Not Entered"} />
        <Row label="Mobile No" value={data.mobileNo || "Not Entered"} />
      </div>

      <div className="mt-1">
        <Row label="Date" value={printDate} />
        <Row label="Time" value={printTime} />
      </div>

      <div className="mt-1">
        <Row label="CST No" value="" />
        <Row label="LST No" value="" />
        <Row label="VAT No" value="" />
        <Row label="ATTENDANT ID" value={data.attendantId || "Not Available"} />
        <Row label="FCC DATE" value="Not Available" />
        <Row label="FCC TIME" value="Not Available" />
      </div>

      {/* Footer */}
      <div className="text-center mt-3">
        Thanks You! Please Visit Again..
      </div>
    </div>
  );
};

const LABEL_WIDTH = 14;

const Row = ({ label, value }: { label: string; value: string }) => {
  const paddedLabel = label.padEnd(LABEL_WIDTH, " ");
  return (
    <div style={{ whiteSpace: "pre", fontFamily: "'Courier New', Courier, monospace" }}>
      {paddedLabel}: {value}
    </div>
  );
};

export default ReceiptPreview;
