import React, { useState } from "react";
import { Typography, Card, Button } from "@material-tailwind/react";

const paymentHistory = [
  {
    date: "2025-01-15",
    lot: "A-101",
    amount: "₱5,000",
    method: "Cash",
    status: "Paid",
    ref: "12345001",
  },
  {
    date: "2025-02-10",
    lot: "B-202",
    amount: "₱7,500",
    method: "GCash",
    status: "Paid",
    ref: "12345002",
  },
];

const lots = ["A-101", "B-202"];
const paymentMethods = ["Cash", "GCash"];

export function MakePayment(props) {
  const [step, setStep] = useState(1);
  const [page, setPage] = useState(1);
  const [selectedLot, setSelectedLot] = useState(lots[0]);
  const [selectedMethod, setSelectedMethod] = useState(paymentMethods[1]);

  // No search or entries controls, just show all data for now
  const paginated = paymentHistory;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <div className="flex-1 flex flex-col items-center p-8">
        <Typography variant="h4" className="mb-6 w-full">PAYMENTS</Typography>
        <Card className="w-full p-6 shadow-none border-none bg-white">
          {step === 1 && (
            <>
              {/* Table */}
              <div className="overflow-x-auto mb-8 w-full">
                <table className="w-full border text-left text-base">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="py-3 px-6">Payment Date</th>
                      <th className="py-3 px-6">Lot No.</th>
                      <th className="py-3 px-6">Amount</th>
                      <th className="py-3 px-6">Method</th>
                      <th className="py-3 px-6">Status</th>
                      <th className="py-3 px-6">Ref. No.</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginated.map((p, i) => (
                      <tr key={i} className="border-b">
                        <td className="py-3 px-6">{p.date}</td>
                        <td className="py-3 px-6">{p.lot}</td>
                        <td className="py-3 px-6">{p.amount}</td>
                        <td className="py-3 px-6">{p.method}</td>
                        <td className="py-3 px-6">{p.status}</td>
                        <td className="py-3 px-6">{p.ref}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {/* Make Payment Button */}
              <div className="flex justify-center">
                <Button
                  color="red"
                  className="px-12 py-3 text-lg rounded-full"
                  onClick={() => setStep(2)}
                >
                  Make Payment
                </Button>
              </div>
            </>
          )}
          {step === 2 && (
            <div>
              <div className="flex flex-col md:flex-row gap-8 mb-8">
                <div className="flex-1">
                  <Typography variant="h6" className="mb-2">Select Lot</Typography>
                  <select value={selectedLot} onChange={e => setSelectedLot(e.target.value)} className="w-full border rounded p-2">
                    {lots.map(lot => (
                      <option key={lot} value={lot}>{lot}</option>
                    ))}
                  </select>
                </div>
                <div className="flex-1">
                  <Typography variant="h6" className="mb-2">Payment Method</Typography>
                  <select value={selectedMethod} onChange={e => setSelectedMethod(e.target.value)} className="w-full border rounded p-2">
                    {paymentMethods.map(method => (
                      <option key={method} value={method}>{method}</option>
                    ))}
                  </select>
                </div>
              </div>
              <Typography variant="h6" className="mb-2">Scan QR</Typography>
              <div className="flex flex-col md:flex-row gap-6">
                {/* QR Section */}
                <div className="flex-1 border rounded-lg p-4 min-w-[300px]">
                  <Typography variant="small" className="mb-2">Scan QR Code to Pay</Typography>
                  <div className="flex items-center justify-center mb-2">
                    <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=GCashPayment" alt="QR Code" className="w-32 h-32" />
                  </div>
                  <Typography variant="small" color="blue-gray">This QR code can be scanned once only</Typography>
                </div>
                {/* Order Summary */}
                <div className="flex-1 border rounded-lg p-4 min-w-[250px]">
                  <Typography variant="small" className="mb-2">Order Summary</Typography>
                  <div className="mb-2">Order Info</div>
                  <div className="mb-2">Order amount: <span className="font-bold">PHP 36.95</span></div>
                  <div className="mb-2">Transaction no.: <span className="font-bold">1117027652</span></div>
                  <div className="mb-2">Total to pay: <span className="font-bold">PHP 36.95</span></div>
                  <div className="text-red-500 text-xs mt-2">Payment page expires in <span className="font-bold">5m 5s</span></div>
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
} 