import React from "react";
import { Typography, Card, Button } from "@material-tailwind/react";
import { useNavigate } from "react-router-dom";

export function ViewLotStatus(props) {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-3xl p-6">
        <Card className="shadow-lg p-8">
          <Typography variant="h5" className="text-center mb-6 font-bold">My Lot Status</Typography>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <tbody>
                <tr>
                  <td className="py-2 font-medium w-1/3">Lot Number</td>
                  <td className="py-2">Lot C-14</td>
                </tr>
                <tr>
                  <td className="py-2 font-medium">Section</td>
                  <td className="py-2">Section C</td>
                </tr>
                <tr>
                  <td className="py-2 font-medium">Row</td>
                  <td className="py-2">Row 3</td>
                </tr>
                <tr>
                  <td className="py-2 font-medium">Status</td>
                  <td className="py-2">Sold (Active)</td>
                </tr>
                <tr>
                  <td className="py-2 font-medium">Owner Name</td>
                  <td className="py-2">Juan Dela Cruz</td>
                </tr>
                <tr>
                  <td className="py-2 font-medium">Contact Information</td>
                  <td className="py-2">
                    <a href="mailto:juandelacruz@email.com" className="text-blue-600 underline">juandelacruz@email.com</a><br />
                    09171234567
                  </td>
                </tr>
                <tr>
                  <td className="py-2 font-medium">Date Purchased</td>
                  <td className="py-2">April 10, 2024</td>
                </tr>
                <tr>
                  <td className="py-2 font-medium">Payment Status</td>
                  <td className="py-2">Fully Paid</td>
                </tr>
                <tr>
                  <td className="py-2 font-medium">Last Payment Date</td>
                  <td className="py-2">April 10, 2024</td>
                </tr>
                <tr>
                  <td className="py-2 font-medium">Transaction ID</td>
                  <td className="py-2">TXN-2024-0014</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="flex justify-center mt-8">
            <Button color="gray" className="px-10" onClick={() => navigate(-1)}>Close</Button>
          </div>
        </Card>
      </div>
    </div>
  );
} 