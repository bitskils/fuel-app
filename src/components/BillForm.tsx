import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export interface BillData {
  stationName: string;
  stationAddress: string;
  receiptNo: string;
  localId: string;
  fipNo: string;
  nozzleNo: string;
  product: string;
  density: string;
  presetType: string;
  rate: string;
  volume: string;
  amount: string;
  vehicleNo: string;
  mobileNo: string;
  date: string;
  time: string;
  attendantId: string;
  companyLogo: string;
}

interface BillFormProps {
  data: BillData;
  onChange: (data: BillData) => void;
}

const BillForm = ({ data, onChange }: BillFormProps) => {
  const update = (field: keyof BillData, value: string) => {
    const newData = { ...data, [field]: value };

    // Auto-calculate amount when rate or volume changes
    if (field === "rate" || field === "volume") {
      const rate = parseFloat(field === "rate" ? value : newData.rate) || 0;
      const volume = parseFloat(field === "volume" ? value : newData.volume) || 0;
      newData.amount = (rate * volume).toFixed(2);
    }

    onChange(newData);
  };

  return (
    <div className="space-y-6">
      {/* Station Details */}
      <div>
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Station Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="sm:col-span-2">
            <Label htmlFor="stationName">Station Name</Label>
            <Input id="stationName" value={data.stationName} onChange={(e) => update("stationName", e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="stationAddress">Address</Label>
            <Input id="stationAddress" value={data.stationAddress} onChange={(e) => update("stationAddress", e.target.value)} />
          </div>
          <div>
            <Label>Company</Label>
            <Select value={data.companyLogo} onValueChange={(v) => update("companyLogo", v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="bharat">Bharat Petroleum</SelectItem>
                <SelectItem value="indian">Indian Oil</SelectItem>
                <SelectItem value="hp">HP Petroleum</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Receipt Details */}
      <div>
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Receipt Details</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div>
            <Label htmlFor="receiptNo">Receipt No.</Label>
            <Input id="receiptNo" value={data.receiptNo} onChange={(e) => update("receiptNo", e.target.value)} />
          </div>
          <div>
            <Label htmlFor="localId">Local ID</Label>
            <Input id="localId" value={data.localId} onChange={(e) => update("localId", e.target.value)} />
          </div>
          <div>
            <Label htmlFor="fipNo">FIP No.</Label>
            <Input id="fipNo" value={data.fipNo} onChange={(e) => update("fipNo", e.target.value)} />
          </div>
          <div>
            <Label htmlFor="nozzleNo">Nozzle No.</Label>
            <Input id="nozzleNo" value={data.nozzleNo} onChange={(e) => update("nozzleNo", e.target.value)} />
          </div>
          <div>
            <Label>Product</Label>
            <Select value={data.product} onValueChange={(v) => update("product", v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Petrol">Petrol</SelectItem>
                <SelectItem value="Diesel">Diesel</SelectItem>
                <SelectItem value="CNG">CNG</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="density">Density (Kg/Cu.mt)</Label>
            <Input id="density" value={data.density} onChange={(e) => update("density", e.target.value)} />
          </div>
          <div>
            <Label>Preset Type</Label>
            <Select value={data.presetType} onValueChange={(v) => update("presetType", v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Non Preset">Non Preset</SelectItem>
                <SelectItem value="Amount">Amount</SelectItem>
                <SelectItem value="Volume">Volume</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Fuel & Amount */}
      <div>
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Fuel & Amount</h3>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <Label htmlFor="rate">Rate (₹)</Label>
            <Input id="rate" type="number" step="0.01" value={data.rate} onChange={(e) => update("rate", e.target.value)} />
          </div>
          <div>
            <Label htmlFor="volume">Volume (L)</Label>
            <Input id="volume" type="number" step="0.01" value={data.volume} onChange={(e) => update("volume", e.target.value)} />
          </div>
          <div>
            <Label htmlFor="amount">Amount (₹)</Label>
            <Input id="amount" value={data.amount} readOnly className="bg-muted font-semibold" />
          </div>
        </div>
      </div>

      {/* Other Details */}
      <div>
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Other Details</h3>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label htmlFor="vehicleNo">Vehicle No.</Label>
            <Input id="vehicleNo" value={data.vehicleNo} onChange={(e) => update("vehicleNo", e.target.value)} />
          </div>
          <div>
            <Label htmlFor="mobileNo">Mobile No.</Label>
            <Input id="mobileNo" value={data.mobileNo} onChange={(e) => update("mobileNo", e.target.value)} />
          </div>
          <div>
            <Label htmlFor="date">Date</Label>
            <Input id="date" type="date" value={data.date} onChange={(e) => update("date", e.target.value)} />
          </div>
          <div>
            <Label htmlFor="time">Time</Label>
            <Input id="time" type="time" value={data.time} onChange={(e) => update("time", e.target.value)} />
          </div>
          <div>
            <Label htmlFor="attendantId">Attendant ID</Label>
            <Input id="attendantId" value={data.attendantId} onChange={(e) => update("attendantId", e.target.value)} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillForm;
