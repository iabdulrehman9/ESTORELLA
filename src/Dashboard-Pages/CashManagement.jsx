import { Wallet, Lock, FileText } from "lucide-react";
import { useState } from "react";

export default function CashManagement() {

  const [activeTab, setActiveTab] = useState("opening");
  const [closingCash, setClosingCash] = useState("");

  // Example values
  const opening = 10000;
  const sales = 25000;
  const expenses = 3000;

  const expected = opening + sales - expenses;
  const difference = closingCash
    ? closingCash - expected
    : 0;

  return (
    <div className="p-6 space-y-6">

      {/* Header */}

      <div>
        <h1 className="text-2xl font-semibold text-gray-800">
          Cash Management
        </h1>

        <p className="text-sm text-gray-500">
          Manage shift cash operations
        </p>
      </div>

      {/* SHIFT STATUS */}

      <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl">

        <p className="text-sm text-gray-700">

          <span className="font-semibold">
            Shift:
          </span> Morning |

          <span className="font-semibold ml-2">
            Operator:
          </span> Ali |

          <span className="font-semibold ml-2">
            Status:
          </span>

          <span className="text-green-600 font-semibold ml-1">
            Opened
          </span>

        </p>

      </div>

      {/* TABS */}

      <div className="flex gap-3 border-b">

        <TabButton
          label="Cash Opening"
          icon={<Wallet size={18} />}
          active={activeTab === "opening"}
          onClick={() => setActiveTab("opening")}
        />

        <TabButton
          label="Cash Closing"
          icon={<Lock size={18} />}
          active={activeTab === "closing"}
          onClick={() => setActiveTab("closing")}
        />

        <TabButton
          label="Cash Summary"
          icon={<FileText size={18} />}
          active={activeTab === "summary"}
          onClick={() => setActiveTab("summary")}
        />

      </div>

      {/* OPENING */}

      {activeTab === "opening" && (

        <div className="bg-white p-6 rounded-xl shadow max-w-xl">

          <h2 className="font-semibold mb-4">
            Cash Opening Entry
          </h2>

          <div className="space-y-4">

            <Input label="Operator Name" />

            <Input
              label="Opening Cash (PKR)"
              type="number"
            />

            <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">

              Save Opening

            </button>

          </div>

        </div>

      )}

      {/* CLOSING */}

      {activeTab === "closing" && (

        <div className="grid grid-cols-2 gap-6">

          {/* SUMMARY */}

          <div className="bg-white p-6 rounded-xl shadow">

            <h2 className="font-semibold mb-4">
              Shift Summary
            </h2>

            <div className="grid grid-cols-2 gap-4">

              <SummaryBox
                title="Opening"
                value={`₨ ${opening}`}
              />

              <SummaryBox
                title="Sales"
                value={`₨ ${sales}`}
              />

              <SummaryBox
                title="Expenses"
                value={`₨ ${expenses}`}
              />

              <SummaryBox
                title="Expected"
                value={`₨ ${expected}`}
                highlight
              />

            </div>

          </div>

          {/* CLOSING INPUT */}

          <div className="bg-white p-6 rounded-xl shadow">

            <h2 className="font-semibold mb-4">
              Close Shift
            </h2>

            <Input
              label="Closing Cash"
              type="number"
              value={closingCash}
              onChange={(e) =>
                setClosingCash(Number(e.target.value))
              }
            />

            {/* Difference */}

            <div className="mt-4 p-3 rounded-lg bg-gray-50">

              <p className="text-sm text-gray-600">
                Difference
              </p>

              <p
                className={`font-semibold ${
                  difference === 0
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >

                ₨ {difference}

              </p>

            </div>

            <button className="w-full mt-4 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">

              Close Shift

            </button>

          </div>

        </div>

      )}

      {/* SUMMARY */}

      {activeTab === "summary" && (

        <div className="bg-white p-6 rounded-xl shadow">

          <h2 className="font-semibold mb-4">
            Cash Summary
          </h2>

          {/* Filters */}

          <div className="flex gap-3 mb-4">

            <input
              type="date"
              className="border rounded-lg px-3 py-2"
            />

            <select className="border rounded-lg px-3 py-2">

              <option>All Shifts</option>
              <option>Morning</option>
              <option>Evening</option>
              <option>Night</option>

            </select>

          </div>

          {/* Table */}

          <table className="w-full text-sm">

            <thead>

              <tr className="border-b text-gray-500">

                <th>Date</th>
                <th>Shift</th>
                <th>Opening</th>
                <th>Closing</th>
                <th>Difference</th>
                <th>Status</th>

              </tr>

            </thead>

            <tbody>

              <tr className="border-b">

                <td>01/11/2021</td>
                <td>Morning</td>
                <td>₨ 10,000</td>
                <td>₨ 32,000</td>

                <td className="text-green-600">
                  ₨ 0
                </td>

                <td>

                  <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs">

                    Balanced

                  </span>

                </td>

              </tr>

            </tbody>

          </table>

        </div>

      )}

    </div>
  );
}

/* COMPONENTS */

function TabButton({
  label,
  icon,
  active,
  onClick
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 border-b-2 transition ${
        active
          ? "border-blue-600 text-blue-600"
          : "border-transparent text-gray-500 hover:text-blue-600"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

function Input({
  label,
  type = "text",
  value,
  onChange
}) {
  return (
    <div>

      <label className="text-sm text-gray-600">
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={onChange}
        className="w-full mt-1 border rounded-lg px-3 py-2"
      />

    </div>
  );
}

function SummaryBox({
  title,
  value,
  highlight
}) {
  return (
    <div
      className={`p-3 rounded-lg border ${
        highlight
          ? "bg-blue-50 border-blue-200"
          : "bg-gray-50"
      }`}
    >

      <p className="text-xs text-gray-500">
        {title}
      </p>

      <h3 className="font-semibold text-gray-800">
        {value}
      </h3>

    </div>
  );
}