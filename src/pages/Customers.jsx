import { useState } from "react";
import { Search, UserPlus, MoreVertical, Eye, Edit, Trash2, X } from "lucide-react";

export default function CustomersPage() {
  const [customers, setCustomers] = useState([
    { id: 1, name: "John Doe", email: "john@example.com", status: "Active", balance: "$2,450" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", status: "Inactive", balance: "$1,120" },
    { id: 3, name: "Michael Johnson", email: "michael@example.com", status: "Active", balance: "$5,320" },
    { id: 4, name: "Sarah Williams", email: "sarah@example.com", status: "Active", balance: "$920" },
    { id: 5, name: "David Brown", email: "david@example.com", status: "Inactive", balance: "$3,110" },
  ]);

  const [openMenu, setOpenMenu] = useState(null);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [editCustomer, setEditCustomer] = useState(null);
  const [searchTerm, setSearchTerm] = useState(""); 
  const [showAddForm, setShowAddForm] = useState(false);

  // Delete customer
  const handleDelete = (id) => {
    setCustomers(customers.filter((cust) => cust.id !== id));
    setOpenMenu(null);
  };

  // Save edited customer
  const handleSaveEdit = () => {
    setCustomers(customers.map((c) => (c.id === editCustomer.id ? editCustomer : c)));
    setEditCustomer(null);
  };

  // Add customer
  const handleAddCustomer = (newCustomer) => {
    setCustomers([...customers, { ...newCustomer, id: Date.now() }]);
    setShowAddForm(false);
  };

  // Filtered search
  const filteredCustomers = customers.filter((cust) =>
    cust.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cust.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Customers</h1>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg shadow transition"
        >
          <UserPlus size={18} />
          Add Customer
        </button>
      </div>

      {/* Search Bar */}
      <div className="flex items-center gap-2 bg-white dark:bg-neutral-900 rounded-xl shadow px-4 py-2 w-full max-w-md">
        <Search size={18} className="text-gray-400" />
        <input
          type="text"
          placeholder="Search customers..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="bg-transparent focus:outline-none w-full text-gray-700 dark:text-gray-300"
        />
      </div>

      {/* Customers Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse rounded-xl overflow-hidden shadow">
          <thead>
            <tr className="bg-gray-100 dark:bg-neutral-800 text-left text-gray-600 dark:text-gray-300">
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Status</th>
              <th className="p-3">Balance</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.map((cust) => (
              <tr
                key={cust.id}
                className="border-b dark:border-neutral-700 hover:bg-gray-50 dark:hover:bg-neutral-800 transition"
              >
                <td className="p-3 font-medium text-gray-900 dark:text-white">{cust.name}</td>
                <td className="p-3 text-gray-600 dark:text-gray-400">{cust.email}</td>
                <td className="p-3">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      cust.status === "Active"
                        ? "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
                        : "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
                    }`}
                  >
                    {cust.status}
                  </span>
                </td>
                <td className="p-3 font-semibold text-gray-900 dark:text-white">{cust.balance}</td>
                <td className="p-3 text-right relative">
                  {/* Actions Button */}
                  <button
                    onClick={() => setOpenMenu(openMenu === cust.id ? null : cust.id)}
                    className="p-2 hover:bg-gray-200 dark:hover:bg-neutral-700 rounded-lg transition"
                  >
                    <MoreVertical size={18} />
                  </button>

                  {/* Dropdown Menu */}
                  {openMenu === cust.id && (
                    <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-neutral-900 border dark:border-neutral-700 rounded-lg shadow-lg z-10">
                      <button
                        onClick={() => {
                          setSelectedCustomer(cust);
                          setOpenMenu(null);
                        }}
                        className="flex items-center gap-2 w-full px-4 py-2 hover:bg-gray-100 dark:hover:bg-neutral-800 text-left"
                      >
                        <Eye size={16} /> View Details
                      </button>
                      <button
                        onClick={() => {
                          setEditCustomer(cust);
                          setOpenMenu(null);
                        }}
                        className="flex items-center gap-2 w-full px-4 py-2 hover:bg-gray-100 dark:hover:bg-neutral-800 text-left"
                      >
                        <Edit size={16} /> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(cust.id)}
                        className="flex items-center gap-2 w-full px-4 py-2 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/30 text-left"
                      >
                        <Trash2 size={16} /> Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* View Modal */}
      {selectedCustomer && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-20 overflow-auto">
    <div className="bg-white dark:bg-neutral-900 rounded-xl shadow-lg p-6 w-full max-w-md my-6 relative">
      <button
        onClick={() => setSelectedCustomer(null)}
        className="absolute top-3 right-3 p-1 rounded-full hover:bg-gray-200 dark:hover:bg-neutral-800"
      >
        <X size={18} />
      </button>
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
        Customer Details
      </h2>
      <p className="text-gray-700 dark:text-gray-300"><span className="font-semibold">Name:</span> {selectedCustomer.name}</p>
      <p className="text-gray-700 dark:text-gray-300"><span className="font-semibold">Email:</span> {selectedCustomer.email}</p>
      <p className="text-gray-700 dark:text-gray-300"><span className="font-semibold">Status:</span> {selectedCustomer.status}</p>
      <p className="text-gray-700 dark:text-gray-300"><span className="font-semibold">Balance:</span> {selectedCustomer.balance}</p>
    </div>
  </div>
)}


      {/* Edit Modal */}
      {editCustomer && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-20">
          <div className="bg-white dark:bg-neutral-900 rounded-xl shadow-lg p-6 w-full max-w-md relative">
            <button
              onClick={() => setEditCustomer(null)}
              className="absolute top-3 right-3 p-1 rounded-full hover:bg-gray-200 dark:hover:bg-neutral-800"
            >
              <X size={18} />
            </button>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Edit Customer</h2>
            <input
              type="text"
              value={editCustomer.name}
              onChange={(e) => setEditCustomer({ ...editCustomer, name: e.target.value })}
              className="w-full border rounded-lg px-3 py-2 mb-3 dark:bg-neutral-800 dark:text-white"
              placeholder="Name"
            />
            <input
              type="email"
              value={editCustomer.email}
              onChange={(e) => setEditCustomer({ ...editCustomer, email: e.target.value })}
              className="w-full border rounded-lg px-3 py-2 mb-3 dark:bg-neutral-800 dark:text-white"
              placeholder="Email"
            />
            <select
              value={editCustomer.status}
              onChange={(e) => setEditCustomer({ ...editCustomer, status: e.target.value })}
              className="w-full border rounded-lg px-3 py-2 mb-3 dark:bg-neutral-800 dark:text-white"
            >
              <option>Active</option>
              <option>Inactive</option>
            </select>
            <input
              type="text"
              value={editCustomer.balance}
              onChange={(e) => setEditCustomer({ ...editCustomer, balance: e.target.value })}
              className="w-full border rounded-lg px-3 py-2 mb-3 dark:bg-neutral-800 dark:text-white"
              placeholder="Balance"
            />
            <button
              onClick={handleSaveEdit}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
            >
              Save Changes
            </button>
          </div>
        </div>
      )}

      {/* Add Modal */}
      {showAddForm && (
        <AddCustomerModal onClose={() => setShowAddForm(false)} onAdd={handleAddCustomer} />
      )}
    </div>
  );
}

// Separate Add Customer Modal component
function AddCustomerModal({ onClose, onAdd }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    status: "Active",
    balance: "",
  });

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.balance) return;
    onAdd(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-20">
      <div className="bg-white dark:bg-neutral-900 rounded-xl shadow-lg p-6 w-full max-w-md relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-1 rounded-full hover:bg-gray-200 dark:hover:bg-neutral-800"
        >
          <X size={18} />
        </button>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Add New Customer</h2>
        <input
          type="text"
          placeholder="Name"
          className="w-full border rounded-lg px-3 py-2 mb-3 dark:bg-neutral-800 dark:text-white"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full border rounded-lg px-3 py-2 mb-3 dark:bg-neutral-800 dark:text-white"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        <select
          value={formData.status}
          onChange={(e) => setFormData({ ...formData, status: e.target.value })}
          className="w-full border rounded-lg px-3 py-2 mb-3 dark:bg-neutral-800 dark:text-white"
        >
          <option>Active</option>
          <option>Inactive</option>
        </select>
        <input
          type="text"
          placeholder="Balance"
          className="w-full border rounded-lg px-3 py-2 mb-3 dark:bg-neutral-800 dark:text-white"
          value={formData.balance}
          onChange={(e) => setFormData({ ...formData, balance: e.target.value })}
        />
        <button
          onClick={handleSubmit}
          className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
        >
          Add Customer
        </button>
      </div>
    </div>
  );
}
