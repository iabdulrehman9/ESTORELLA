import { Building2, Mail, Phone, MapPin, FileText, Globe } from "lucide-react";

export default function Profile() {
  return (
    <div className="p-6 space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Company Profile</h1>
        <p className="text-gray-500 text-sm">
          Manage your business information and settings
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left Card - Logo & Basic Info */}
        <div className="bg-white p-6 rounded-xl border shadow-sm">
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center">
              <Building2 className="text-blue-600" size={30} />
            </div>

            <h2 className="mt-4 text-lg font-semibold">Webloom Fuel Station</h2>
            <p className="text-sm text-gray-500">Premium Fuel & Energy Solutions</p>

            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">
              Upload Logo
            </button>
          </div>

          <div className="mt-6 space-y-3 text-sm">
            <div className="flex items-center gap-2 text-gray-600">
              <Globe size={16} /> www.webloom.com
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Mail size={16} /> info@webloom.com
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Phone size={16} /> +92 300 1234567
            </div>
          </div>
        </div>

        {/* Right Section - Form */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border shadow-sm space-y-6">

          {/* Company Details */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Business Details</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <div>
                <label className="text-sm text-gray-600">Company Name</label>
                <input
                  type="text"
                  placeholder="Enter company name"
                  className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="text-sm text-gray-600">Owner Name</label>
                <input
                  type="text"
                  placeholder="Owner name"
                  className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="text-sm text-gray-600">Email</label>
                <input
                  type="email"
                  placeholder="company@email.com"
                  className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="text-sm text-gray-600">Phone</label>
                <input
                  type="text"
                  placeholder="+92 xxx xxxxxxx"
                  className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

            </div>
          </div>

          {/* Address */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Address</h3>

            <div className="space-y-4">

              <div>
                <label className="text-sm text-gray-600">Street Address</label>
                <input
                  type="text"
                  placeholder="Enter address"
                  className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <input
                  type="text"
                  placeholder="City"
                  className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />

                <input
                  type="text"
                  placeholder="Province"
                  className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />

              </div>
            </div>
          </div>

          {/* Tax Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Tax Information</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <div>
                <label className="text-sm text-gray-600">NTN Number</label>
                <input
                  type="text"
                  placeholder="Enter NTN"
                  className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="text-sm text-gray-600">GST Number</label>
                <input
                  type="text"
                  placeholder="Enter GST"
                  className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
              Save Changes
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}