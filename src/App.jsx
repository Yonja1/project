import React, { useState } from 'react';
import { Eye, Edit, Clock, Tag, Users, Shield, Trash2, Plus, Search, X, Filter, Calendar } from 'lucide-react';

export default function DashboardDesign() {
  const [activeTab, setActiveTab] = useState('waiting');
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFilter, setDateFilter] = useState({ start: '', end: '' });
  const [statusFilter, setStatusFilter] = useState('all');

  const [waitingData, setWaitingData] = useState([
    { no: 1, description: 'Project Alpha Documentation', values: 'High Priority', status: 'pending', date: '2024-12-10' },
    { no: 2, description: 'UI Design Review', values: 'Medium Priority', status: 'in-progress', date: '2024-12-12' },
    { no: 3, description: 'Backend API Integration', values: 'Low Priority', status: 'completed', date: '2024-12-08' },
    { no: 4, description: 'Database Schema Update', values: 'High Priority', status: 'pending', date: '2024-12-14' },
    { no: 5, description: 'Security Audit Report', values: 'Critical', status: 'in-progress', date: '2024-12-11' },
    { no: 6, description: 'Frontend Performance Optimization', values: 'Medium Priority', status: 'pending', date: '2024-12-15' },
    { no: 7, description: 'Mobile App Testing', values: 'High Priority', status: 'completed', date: '2024-12-09' },
    { no: 8, description: 'Customer Feedback Analysis', values: 'Low Priority', status: 'in-progress', date: '2024-12-13' },
  ]);

  const colorMap = {
    blue: {
      text: 'text-blue-600',
      bg: 'bg-blue-100',
    },
    green: {
      text: 'text-green-600',
      bg: 'bg-green-100',
    },
    gray: {
      text: 'text-gray-600',
      bg: 'bg-gray-100',
    },
    yellow: {
      text: 'text-yellow-600',
      bg: 'bg-yellow-100',
    },
  };
  

  const [tagsData, setTagsData] = useState([
    { no: 1, description: 'Frontend', values: '45 items', status: 'active', date: '2024-12-01' },
    { no: 2, description: 'Backend', values: '32 items', status: 'active', date: '2024-12-03' },
    { no: 3, description: 'Design', values: '28 items', status: 'inactive', date: '2024-11-28' },
    { no: 4, description: 'Testing', values: '19 items', status: 'active', date: '2024-12-05' },
    { no: 5, description: 'Documentation', values: '56 items', status: 'active', date: '2024-12-07' },
    { no: 6, description: 'DevOps', values: '23 items', status: 'active', date: '2024-12-10' },
    { no: 7, description: 'Security', values: '15 items', status: 'inactive', date: '2024-12-12' },
  ]);

  const [usersData, setUsersData] = useState([
    { no: 1, description: 'Ali Mammadov', values: 'ali@company.com', status: 'active', date: '2024-12-01' },
    { no: 2, description: 'Aysel Hasanova', values: 'aysel@company.com', status: 'active', date: '2024-12-02' },
    { no: 3, description: 'Rashad Aliyev', values: 'rashad@company.com', status: 'inactive', date: '2024-12-03' },
    { no: 4, description: 'Leyla Ismailova', values: 'leyla@company.com', status: 'active', date: '2024-12-05' },
    { no: 5, description: 'Elnur Guliyev', values: 'elnur@company.com', status: 'pending', date: '2024-12-06' },
    { no: 6, description: 'Gunel Mammadova', values: 'gunel@company.com', status: 'active', date: '2024-12-08' },
    { no: 7, description: 'Rauf Hasanov', values: 'rauf@company.com', status: 'active', date: '2024-12-09' },
    { no: 8, description: 'Sabina Gurbanova', values: 'sabina@company.com', status: 'inactive', date: '2024-12-10' },
    { no: 9, description: 'Tural Abdullayev', values: 'tural@company.com', status: 'active', date: '2024-12-11' },
    { no: 10, description: 'Nigar Ahmadova', values: 'nigar@company.com', status: 'pending', date: '2024-12-13' },
  ]);

  const [rolesData, setRolesData] = useState([
    { no: 1, description: 'Administrator', values: 'Full Access', status: 'active', date: '2024-12-01' },
    { no: 2, description: 'Manager', values: 'Limited Access', status: 'active', date: '2024-12-03' },
    { no: 3, description: 'Developer', values: 'Development Access', status: 'active', date: '2024-12-05' },
    { no: 4, description: 'Viewer', values: 'Read Only', status: 'inactive', date: '2024-12-07' },
    { no: 5, description: 'Guest', values: 'Minimal Access', status: 'active', date: '2024-12-10' },
  ]);

  const getCurrentData = () => {
    let data = [];
    switch (activeTab) {
      case 'waiting': data = [...waitingData]; break;
      case 'tags': data = [...tagsData]; break;
      case 'users': data = [...usersData]; break;
      case 'roles': data = [...rolesData]; break;
      default: data = [];
    }

    let filtered = data.filter(item =>
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.values.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (statusFilter !== 'all') {
      filtered = filtered.filter(item => item.status === statusFilter);
    }

    if (dateFilter.start && dateFilter.start !== '') {
      filtered = filtered.filter(item => {
        return item.date >= dateFilter.start;
      });
    }
    if (dateFilter.end && dateFilter.end !== '') {
      filtered = filtered.filter(item => {
        return item.date <= dateFilter.end;
      });
    }

    return filtered;
  };

  const setCurrentData = (newData) => {
    switch (activeTab) {
      case 'waiting': setWaitingData(newData); break;
      case 'tags': setTagsData(newData); break;
      case 'users': setUsersData(newData); break;
      case 'roles': setRolesData(newData); break;
    }
  };

  const getAllData = () => {
    switch (activeTab) {
      case 'waiting': return waitingData;
      case 'tags': return tagsData;
      case 'users': return usersData;
      case 'roles': return rolesData;
      default: return [];
    }
  };

  const getStats = () => {
    const data = getAllData();
    const total = data.length;
    const active = data.filter(item => item.status === 'active').length;
    const inactive = data.filter(item => item.status === 'inactive').length;
    const pending = data.filter(item => item.status === 'pending').length;
    const inProgress = data.filter(item => item.status === 'in-progress').length;

    return { total, active: active + inProgress, inactive, pending };
  };

  const stats = getStats();

  const getStatusColor = (status) => {
    const colors = {
      'pending': 'bg-yellow-100 text-yellow-800',
      'in-progress': 'bg-blue-100 text-blue-800',
      'completed': 'bg-green-100 text-green-800',
      'active': 'bg-green-100 text-green-800',
      'inactive': 'bg-gray-100 text-gray-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusText = (status) => {
    const texts = {
      'pending': 'Pending',
      'in-progress': 'In Progress',
      'completed': 'Completed',
      'active': 'Active',
      'inactive': 'Inactive'
    };
    return texts[status] || status;
  };

  const handleView = (item) => {
    setSelectedItem(item);
    setShowViewModal(true);
  };

  const handleEdit = (item) => {
    setSelectedItem({ ...item });
    setShowEditModal(true);
  };

  const handleSaveEdit = () => {
    const allData = getAllData();
    const updatedData = allData.map(item =>
      item.no === selectedItem.no ? selectedItem : item
    );
    setCurrentData(updatedData);
    setShowEditModal(false);
    alert('Changes saved successfully!');
  };

  const handleDelete = (item) => {
    const confirmed = window.confirm(`Are you sure you want to delete "${item.description}"?`);
    if (confirmed) {
      const allData = getAllData();
      const updatedData = allData.filter(i => i.no !== item.no);
      setCurrentData(updatedData);
      alert('Item deleted successfully!');
    }
  };

  const handleAddNew = (newItem) => {
    const allData = getAllData();
    const maxNo = Math.max(...allData.map(item => item.no), 0);
    const itemToAdd = { ...newItem, no: maxNo + 1 };
    setCurrentData([...allData, itemToAdd]);
    setShowAddModal(false);
    alert('New item added successfully!');
  };

  const clearFilters = () => {
    setSearchTerm('');
    setDateFilter({ start: '', end: '' });
    setStatusFilter('all');
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-xs text-gray-500 mt-1">Management System</p>
        </div>

        <nav className="flex-1 p-4">
          {[
            { id: 'waiting', icon: Clock, label: 'Waiting', count: waitingData.length },
            { id: 'tags', icon: Tag, label: 'Tags', count: tagsData.length },
            { id: 'users', icon: Users, label: 'Users', count: usersData.length },
            { id: 'roles', icon: Shield, label: 'Roles', count: rolesData.length }
          ].map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all ${activeTab === tab.id ? 'bg-blue-600 text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'}`}>
              <tab.icon size={20} />
              <span className="font-medium">{tab.label}</span>
              <span className={`ml-auto text-xs px-2 py-1 rounded-full ${activeTab === tab.id ? 'bg-blue-500' : 'bg-gray-200'}`}>{tab.count}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">A</div>
            <div>
              <p className="text-sm font-medium text-gray-800">Admin</p>
              <p className="text-xs text-gray-500">admin@system.com</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        <div className="bg-white border-b border-gray-200 px-8 py-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 capitalize">{activeTab}</h2>
              <p className="text-gray-500 mt-1">Manage your {activeTab} section</p>
            </div>
            <div className="flex gap-3">
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input type="date" value={dateFilter.start} onChange={(e) => setDateFilter({ ...dateFilter, start: e.target.value })} className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input type="date" value={dateFilter.end} onChange={(e) => setDateFilter({ ...dateFilter, end: e.target.value })} className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input type="text" placeholder="Search..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-64" />
              </div>
              <button onClick={() => setShowFilterModal(true)} className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                <Filter size={20} />
                Filter
              </button>
              <button onClick={() => setShowAddModal(true)} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
                <Plus size={20} />
                Add New
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-6 p-8">
          {[
            { label: 'Total Items', value: stats.total, color: 'blue', icon: Clock },
            { label: 'Active', value: stats.active, color: 'green', icon: Users },
            { label: 'Inactive', value: stats.inactive, color: 'gray', icon: Shield },
            { label: 'Pending', value: stats.pending, color: 'yellow', icon: Tag }
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">{stat.label}</p>
                  <p className={`text-2xl font-bold mt-1 ${colorMap[stat.color].text}`}>
                    {stat.value}
                  </p>
                </div>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorMap[stat.color].bg}`}>
                  <stat.icon className={colorMap[stat.color].text} size={24} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex-1 px-8 pb-8 overflow-auto">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  {['No', 'Description', 'Values', 'Date', 'Status', 'Actions'].map(header => (
                    <th key={header} className={`px-6 py-4 text-${header === 'Actions' ? 'center' : 'left'} text-xs font-semibold text-gray-600 uppercase`}>{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {getCurrentData().map((row) => (
                  <tr key={row.no} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{row.no}</td>
                    <td className="px-6 py-4 text-sm text-gray-700 font-medium">{row.description}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{row.values}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{formatDate(row.date)}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(row.status)}`}>
                        {getStatusText(row.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button onClick={() => handleView(row)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View">
                          <Eye size={18} />
                        </button>
                        <button onClick={() => handleEdit(row)} className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="Edit">
                          <Edit size={18} />
                        </button>
                        <button onClick={() => handleDelete(row)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {getCurrentData().length === 0 && (
              <div className="text-center py-12 text-gray-500">No results found</div>
            )}
          </div>
        </div>
      </div>

      {showFilterModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800">Filter Options</h3>
              <button onClick={() => setShowFilterModal(false)} className="p-1 hover:bg-gray-100 rounded"><X size={20} /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-gray-600">Status</label>
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="all">All</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button onClick={clearFilters} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors">Clear All</button>
              <button onClick={() => setShowFilterModal(false)} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">Apply</button>
            </div>
          </div>
        </div>
      )}

      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800">Add New Item</h3>
              <button onClick={() => setShowAddModal(false)} className="p-1 hover:bg-gray-100 rounded"><X size={20} /></button>
            </div>
            <form onSubmit={(e) => {
              e.preventDefault();
              const description = e.target.elements.description.value;
              const values = e.target.elements.values.value;
              const date = e.target.elements.date.value;
              const status = e.target.elements.status.value;
              handleAddNew({ description, values, status, date });
              e.target.reset();
            }}>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-semibold text-gray-600">Description:</label>
                  <input type="text" name="description" required className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-600">Values:</label>
                  <input type="text" name="values" required className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-600">Date:</label>
                  <input type="date" name="date" required className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-600">Status:</label>
                  <select name="status" className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div className="mt-6 flex justify-end gap-3">
                <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">Add Item</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showViewModal && selectedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800">View Details</h3>
              <button onClick={() => setShowViewModal(false)} className="p-1 hover:bg-gray-100 rounded"><X size={20} /></button>
            </div>
            <div className="space-y-4">
              <div><label className="text-sm font-semibold text-gray-600">No:</label><p className="text-gray-800 mt-1">{selectedItem.no}</p></div>
              <div><label className="text-sm font-semibold text-gray-600">Description:</label><p className="text-gray-800 mt-1">{selectedItem.description}</p></div>
              <div><label className="text-sm font-semibold text-gray-600">Values:</label><p className="text-gray-800 mt-1">{selectedItem.values}</p></div>
              <div><label className="text-sm font-semibold text-gray-600">Date:</label><p className="text-gray-800 mt-1">{formatDate(selectedItem.date)}</p></div>
              <div>
                <label className="text-sm font-semibold text-gray-600">Status:</label>
                <div className="mt-1">
                  <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(selectedItem.status)}`}>{getStatusText(selectedItem.status)}</span>
                </div>
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <button onClick={() => setShowViewModal(false)} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors">Close</button>
            </div>
          </div>
        </div>
      )}

      {showEditModal && selectedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800">Edit Item</h3>
              <button onClick={() => setShowEditModal(false)} className="p-1 hover:bg-gray-100 rounded"><X size={20} /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-gray-600">Description:</label>
                <input type="text" value={selectedItem.description} onChange={(e) => setSelectedItem({ ...selectedItem, description: e.target.value })} className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-600">Values:</label>
                <input type="text" value={selectedItem.values} onChange={(e) => setSelectedItem({ ...selectedItem, values: e.target.value })} className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-600">Date:</label>
                <input type="date" value={selectedItem.date} onChange={(e) => setSelectedItem({ ...selectedItem, date: e.target.value })} className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-600">Status:</label>
                <select value={selectedItem.status} onChange={(e) => setSelectedItem({ ...selectedItem, status: e.target.value })} className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button onClick={() => setShowEditModal(false)} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors">Cancel</button>
              <button onClick={handleSaveEdit} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">Save Changes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}