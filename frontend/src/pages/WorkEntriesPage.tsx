import React, { useState } from 'react';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import { 
  Plus, 
  Filter, 
  Calendar, 
  User, 
  HardHat,
  Download,
  RefreshCw,
  Sparkles,
  BarChart3,
  TrendingUp,
  UsersRound
} from 'lucide-react';
import { useWorkEntries, useWorkTypes, useDeleteWorkEntry } from '../hooks/useWorkEntries';
import Button from '../components/UI/Button';
import Input from '../components/UI/Input';
import Select from '../components/UI/Select';
import WorkEntryForm from '../components/WorkEntry/WorkEntryForm';
import WorkEntryTable from '../components/WorkEntry/WorkEntryTable';
import type { FilterOptions } from '../types';

const WorkEntriesPage: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [filters, setFilters] = useState<FilterOptions>({
    page: 1,
    limit: 5,
    sortBy: 'workDate',
    sortOrder: 'desc',
  });
  
  const { data, isLoading, error, refetch } = useWorkEntries(filters);
  const { data: workTypes } = useWorkTypes();
  const deleteMutation = useDeleteWorkEntry();
  
  const handleFilterChange = (key: keyof FilterOptions, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value, page: 1 }));
  };
  
  const handlePageChange = (page: number) => {
    setFilters(prev => ({ ...prev, page }));
  };
  
  const handleEdit = (id: string) => {
    setEditingId(id);
    setShowForm(true);
  };
  
  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this work entry?')) {
      await deleteMutation.mutateAsync(id);
    }
  };
  
  const handleFormClose = () => {
    setShowForm(false);
    setEditingId(null);
  };
  
  const handleFormSuccess = () => {
    handleFormClose();
    refetch();
  };
  
  const workTypeOptions = workTypes?.map(type => ({
    value: type.id,
    label: type.name,
  })) || [];
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-secondary-50 to-accent-50">
      <div className="container mx-auto px-6 py-10">
        {/* Header with decorative elements */}
        <div className="mb-10 relative">
          <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary-200/20 rounded-full blur-2xl"></div>
          <div className="absolute -top-10 right-10 w-32 h-32 bg-secondary-200/20 rounded-full blur-2xl"></div>
          
          <div className="relative">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-gradient-to-r from-primary-100 to-secondary-100 rounded-lg">
                    <Sparkles className="h-6 w-6 text-primary-600" />
                  </div>
                  <h1 className="text-4xl lg:text-5xl font-elegant font-bold text-neutral-900">Work Journal</h1>
                </div>
                <p className="text-lg text-neutral-600 font-sans leading-relaxed max-w-2xl">
                  Track construction work with elegance and precision. 
                  Transform daily activities into beautifully organized records.
                </p>
              </div>
              
              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  icon={Download}
                  onClick={() => alert('Export feature coming soon!')}
                >
                  Export
                </Button>
                
                <Button
                  icon={RefreshCw}
                  variant="secondary"
                  onClick={() => refetch()}
                  loading={isLoading}
                >
                  Refresh
                </Button>
                
                <Button
                  icon={Plus}
                  onClick={() => setShowForm(true)}
                >
                  New Entry
                </Button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Stats Cards - Elegant Design */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-soft hover:shadow-medium transition-shadow duration-300 border border-white/50 group">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-neutral-600 font-sans">Total Entries</p>
                <p className="text-3xl font-bold text-neutral-900 mt-2">
                  {data?.total || 0}
                </p>
              </div>
              <div className="p-3 bg-gradient-to-br from-primary-100 to-primary-50 rounded-xl group-hover:from-primary-200 group-hover:to-primary-100 transition-colors">
                <BarChart3 className="h-6 w-6 text-primary-600" />
              </div>
            </div>
            <div className="text-xs text-neutral-500 font-sans">
              All recorded work activities
            </div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-soft hover:shadow-medium transition-shadow duration-300 border border-white/50 group">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-neutral-600 font-sans">This Month</p>
                <p className="text-3xl font-bold text-neutral-900 mt-2">
                  {data?.items.filter(item => {
                    const date = new Date(item.workDate);
                    const now = new Date();
                    return date.getMonth() === now.getMonth() && 
                           date.getFullYear() === now.getFullYear();
                  }).length || 0}
                </p>
              </div>
              <div className="p-3 bg-gradient-to-br from-secondary-100 to-secondary-50 rounded-xl group-hover:from-secondary-200 group-hover:to-secondary-100 transition-colors">
                <TrendingUp className="h-6 w-6 text-secondary-600" />
              </div>
            </div>
            <div className="text-xs text-neutral-500 font-sans">
              Current month activities
            </div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-soft hover:shadow-medium transition-shadow duration-300 border border-white/50 group">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-neutral-600 font-sans">Active Team</p>
                <p className="text-3xl font-bold text-neutral-900 mt-2">
                  {new Set(data?.items.map(item => item.workerName) || []).size}
                </p>
              </div>
              <div className="p-3 bg-gradient-to-br from-accent-100 to-accent-50 rounded-xl group-hover:from-accent-200 group-hover:to-accent-100 transition-colors">
                <UsersRound className="h-6 w-6 text-accent-600" />
              </div>
            </div>
            <div className="text-xs text-neutral-500 font-sans">
              Unique workers this month
            </div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-soft hover:shadow-medium transition-shadow duration-300 border border-white/50 group">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-neutral-600 font-sans">Work Types</p>
                <p className="text-3xl font-bold text-neutral-900 mt-2">
                  {workTypes?.length || 0}
                </p>
              </div>
              <div className="p-3 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-xl group-hover:from-primary-200 group-hover:to-secondary-200 transition-colors">
                <HardHat className="h-6 w-6 text-primary-600" />
              </div>
            </div>
            <div className="text-xs text-neutral-500 font-sans">
              Available work categories
            </div>
          </div>
        </div>
        
        {/* Filters - Elegant Card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-soft border border-white/50 mb-10">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-elegant font-bold text-neutral-900">Filters & Search</h2>
              <p className="text-neutral-600 font-sans mt-2">
                Refine your work entries with precision
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-primary-500" />
              <span className="text-sm text-neutral-600 font-sans">Advanced</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
            <Input
              label="Worker Name"
              icon={User}
              placeholder="Search by worker..."
              value={filters.workerName || ''}
              onChange={(e) => handleFilterChange('workerName', e.target.value)}
            />
            
            <Select
              label="Work Type"
              icon={HardHat}
              options={workTypeOptions}
              value={filters.workTypeId || ''}
              onChange={(e) => handleFilterChange('workTypeId', e.target.value || undefined)}
            />
            
            <Input
              label="Start Date"
              type="date"
              icon={Calendar}
              value={filters.startDate || ''}
              onChange={(e) => handleFilterChange('startDate', e.target.value || undefined)}
            />
            
            <Input
              label="End Date"
              type="date"
              icon={Calendar}
              value={filters.endDate || ''}
              onChange={(e) => handleFilterChange('endDate', e.target.value || undefined)}
            />
          </div>
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-6 border-t border-white/30">
            <div className="flex flex-col lg:flex-row lg:items-center gap-4">
              <Select
                label="Sort By"
                options={[
                  { value: 'workDate', label: 'Work Date' },
                  { value: 'createdAt', label: 'Created Date' },
                  { value: 'workerName', label: 'Worker Name' },
                ]}
                value={filters.sortBy}
                onChange={(e) => handleFilterChange('sortBy', e.target.value as any)}
              />
              
              <Select
                label="Order"
                options={[
                  { value: 'desc', label: 'Descending' },
                  { value: 'asc', label: 'Ascending' },
                ]}
                value={filters.sortOrder}
                onChange={(e) => handleFilterChange('sortOrder', e.target.value as any)}
              />
              
              <Select
                label="Items per page"
                options={[
                  { value: '10', label: '10' },
                  { value: '20', label: '20' },
                  { value: '50', label: '50' },
                  { value: '100', label: '100' },
                ]}
                value={filters.limit?.toString()}
                onChange={(e) => handleFilterChange('limit', parseInt(e.target.value))}
              />
            </div>
            
            <Button
              variant="primary"
              icon={RefreshCw}
              onClick={() => {
                // Reset all filters to default values
                setFilters({
                  page: 1,
                  limit: 5,
                  sortBy: 'workDate',
                  sortOrder: 'desc',
                });
              }}
              loading={isLoading}
            >
              Reset Filter
            </Button>
          </div>
        </div>
        
        {/* Work Entries Table */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-soft border border-white/50 p-6 mb-10">
          <WorkEntryTable
            data={data}
            isLoading={isLoading}
            error={error}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onPageChange={handlePageChange}
            currentPage={filters.page || 1}
          />
        </div>
        
        {/* Work Entry Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-hard max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <WorkEntryForm
                key={editingId || 'new-entry'} // Add key to force remounting form each time it opens
                entryId={editingId}
                onClose={handleFormClose}
                onSuccess={handleFormSuccess}
              />
            </div>
          </div>
        )}
        
        {/* Current Date Display - Elegant */}
        <div className="text-center">
          <div className="inline-flex items-center space-x-3 px-5 py-3 bg-white/80 backdrop-blur-sm rounded-full shadow-soft">
            <Calendar className="h-4 w-4 text-primary-500" />
            <span className="text-sm text-neutral-700 font-sans">
              Today: {format(new Date(), 'PPPP', { locale: ru })}
            </span>
            <div className="h-1 w-1 rounded-full bg-primary-300"></div>
            <span className="text-xs text-neutral-500">
              {format(new Date(), 'HH:mm')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkEntriesPage;