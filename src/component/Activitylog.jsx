import { useState } from "react";
import {
  Search,
  Eye,
  Filter,
  Clock,
  User,
  Activity,
  X,
  CalendarDays,
  ShieldCheck,
} from "lucide-react";

function Activitylog(){
    
    const [search, setSearch] = useState("");
  const [action, setAction] = useState("All");
  const [selected, setSelected] = useState(null);

  const logs = [
    { id: 1, user: "Admin", email: "admin@gmail.com", action: "Login", description: "Logged into the system", date: "2027-01-02", time: "08:30 AM" },
    { id: 2, user: "John", email: "john@gmail.com", action: "Create", description: "Created a new product", date: "2027-01-02", time: "09:15 AM" },
    { id: 3, user: "David", email: "david@gmail.com", action: "Update", description: "Updated product information", date: "2027-01-01", time: "10:20 AM" },
    { id: 4, user: "Admin", email: "admin@gmail.com", action: "Delete", description: "Deleted a category", date: "2027-01-01", time: "11:45 AM" },
    { id: 5, user: "Sarah", email: "sarah@gmail.com", action: "Login", description: "Logged into the dashboard", date: "2026-12-31", time: "02:10 PM" },
  ];

  const colors = {
    Login: "bg-blue-50 text-blue-600",
    Create: "bg-green-50 text-green-600",
    Update: "bg-orange-50 text-orange-600",
    Delete: "bg-red-50 text-red-600",
  };

  const filtered = logs.filter((log) =>
    (log.user.toLowerCase().includes(search.toLowerCase()) ||
      log.description.toLowerCase().includes(search.toLowerCase())) &&
    (action === "All" || log.action === action)
  );

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-7">

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 mb-7">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Activity Logs
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Track and monitor all user activities in your system.
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-slate-500">
          <ShieldCheck size={18} className="text-blue-600" />
          System Monitoring
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-7">

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-slate-500">Total Activities</p>
              <h2 className="text-3xl font-bold mt-2 text-slate-800">{logs.length}</h2>
            </div>
            <div className="bg-blue-50 text-blue-600 p-3 rounded-xl h-fit">
              <Activity size={23} />
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-4">Recorded system events</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-slate-500">Active Users</p>
              <h2 className="text-3xl font-bold mt-2 text-slate-800">
                {new Set(logs.map(l => l.user)).size}
              </h2>
            </div>
            <div className="bg-green-50 text-green-600 p-3 rounded-xl h-fit">
              <User size={23} />
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-4">Users with recorded activities</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-slate-500">Today's Activities</p>
              <h2 className="text-3xl font-bold mt-2 text-slate-800">
                {logs.filter(l => l.date === "2027-01-02").length}
              </h2>
            </div>
            <div className="bg-purple-50 text-purple-600 p-3 rounded-xl h-fit">
              <Clock size={23} />
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-4">Activities recorded today</p>
        </div>

      </div>

      {/* Activity Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">

        <div className="p-5 border-b border-slate-200">
          <h2 className="font-bold text-lg text-slate-800">
            Activity Log List
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            View user actions and system history.
          </p>

          <div className="flex flex-col md:flex-row gap-3 mt-5">

            <div className="relative flex-1">
              <Search size={18} className="absolute left-3 top-3 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search users or activities..."
                className="w-full border border-slate-200 rounded-lg pl-10 pr-3 py-2.5 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div className="relative">
              <Filter size={17} className="absolute left-3 top-3 text-slate-400" />
              <select
                value={action}
                onChange={(e) => setAction(e.target.value)}
                className="border border-slate-200 rounded-lg pl-10 pr-8 py-2.5 text-sm outline-none w-full"
              >
                <option value="All">All Actions</option>
                <option value="Login">Login</option>
                <option value="Create">Create</option>
                <option value="Update">Update</option>
                <option value="Delete">Delete</option>
              </select>
            </div>

          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
              <tr>
                <th className="px-5 py-4">User</th>
                <th className="px-5 py-4">Action</th>
                <th className="px-5 py-4">Description</th>
                <th className="px-5 py-4">Date & Time</th>
                <th className="px-5 py-4 text-center">Details</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((log) => (
                <tr key={log.id} className="border-t border-slate-100 hover:bg-slate-50">

                  <td className="px-5 py-4">
                    <p className="font-semibold text-sm text-slate-700">{log.user}</p>
                    <p className="text-xs text-slate-400 mt-1">{log.email}</p>
                  </td>

                  <td className="px-5 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${colors[log.action]}`}>
                      {log.action}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {log.description}
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm text-slate-700">{log.date}</p>
                    <p className="text-xs text-slate-400 mt-1">{log.time}</p>
                  </td>

                  <td className="px-5 py-4 text-center">
                    <button
                      onClick={() => setSelected(log)}
                      className="p-2 rounded-lg text-blue-600 hover:bg-blue-50"
                    >
                      <Eye size={18} />
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <p className="text-center text-slate-400 py-10">
              No activity found.
            </p>
          )}
        </div>

        <div className="p-4 border-t border-slate-100 text-sm text-slate-500">
          Showing {filtered.length} of {logs.length} activities
        </div>

      </div>

      {/* Details Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-slate-800">
                Activity Details
              </h2>
              <button onClick={() => setSelected(null)}>
                <X />
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <div>
                <p className="text-slate-400">User</p>
                <p className="font-semibold">{selected.user}</p>
              </div>

              <div>
                <p className="text-slate-400">Email</p>
                <p className="font-semibold">{selected.email}</p>
              </div>

              <div>
                <p className="text-slate-400">Action</p>
                <span className={`inline-block mt-1 px-3 py-1 rounded-full ${colors[selected.action]}`}>
                  {selected.action}
                </span>
              </div>

              <div>
                <p className="text-slate-400">Description</p>
                <p className="font-medium">{selected.description}</p>
              </div>

              <div>
                <p className="text-slate-400">Date & Time</p>
                <p className="font-semibold">{selected.date} - {selected.time}</p>
              </div>
            </div>

            <button
              onClick={() => setSelected(null)}
              className="w-full mt-7 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg"
            >
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );

}

export default Activitylog