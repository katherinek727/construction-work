import React from 'react';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import { Edit, Trash2, Eye, CheckCircle, XCircle, MoreVertical } from 'lucide-react';
import Button from '../UI/Button';
import type { PaginatedResponse, WorkEntryWithType } from '../../types';

interface WorkEntryTableProps {
  data?: PaginatedResponse<WorkEntryWithType>;
  isLoading: boolean;
  error: Error | null;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onPageChange: (page: number) => void;
  currentPage: number;
}

const WorkEntryTable: React.FC<WorkEntryTableProps> = ({
  data,
  isLoading,
  error,
  onEdit,
  onDelete,
  onPageChange,
  currentPage,
}) => {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="text-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary-400 to-secondary-400 rounded-full blur-xl opacity-20"></div>
            <div className="relative animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          </div>
          <p className="mt-6 text-neutral-600 font-sans">Loading work entries...</p>
          <p className="text-sm text-neutral-500 mt-2">Please wait a moment</p>
        </div>
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="text-center py-16">
        <div className="relative inline-block mb-6">
          <div className="absolute -inset-4 bg-gradient-to-r from-danger-400 to-danger-300 rounded-full blur-xl opacity-20"></div>
          <XCircle className="relative h-16 w-16 text-danger-500 mx-auto" />
        </div>
        <h3 className="text-xl font-elegant font-semibold text-neutral-900 mb-3">Error Loading Data</h3>
        <p className="text-neutral-600 font-sans mb-6 max-w-md mx-auto">{error.message}</p>
        <Button variant="primary" onClick={() => window.location.reload()}>
          Retry
        </Button>
      </div>
    );
  }
  
  if (!data?.items.length) {
    return (
      <div className="text-center py-16">
        <div className="relative inline-block mb-6">
          <div className="absolute -inset-4 bg-gradient-to-r from-primary-400 to-secondary-400 rounded-full blur-xl opacity-20"></div>
          <Eye className="relative h-16 w-16 text-primary-500 mx-auto" />
        </div>
        <h3 className="text-xl font-elegant font-semibold text-neutral-900 mb-3">No Work Entries Found</h3>
        <p className="text-neutral-600 font-sans mb-6 max-w-md mx-auto">
          Start by adding your first work entry using the "New Entry" button above.
          Your work journal will begin to take shape beautifully.
        </p>
        <div className="text-sm text-neutral-500">
          Tip: Try adjusting your filters or create a new entry
        </div>
      </div>
    );
  }
  
  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'dd.MM.yyyy', { locale: ru });
    } catch {
      return '—';
    }
  };
  
  const formatDateTime = (dateString: string) => {
    try {
      return format(new Date(dateString), 'dd.MM.yyyy HH:mm', { locale: ru });
    } catch {
      return '—';
    }
  };
  
  return (
    <div className="space-y-6">
      <div className="overflow-x-auto rounded-xl border border-white/50 bg-white/80 backdrop-blur-sm">
        <table className="w-full min-w-[800px] border-collapse">
          <thead className="bg-white/90 border-b border-neutral-100">
            <tr>
              <th className="px-5 py-4 text-left text-sm font-semibold text-neutral-700 font-sans">Date</th>
              <th className="px-5 py-4 text-left text-sm font-semibold text-neutral-700 font-sans">Work Type</th>
              <th className="px-5 py-4 text-left text-sm font-semibold text-neutral-700 font-sans">Volume</th>
              <th className="px-5 py-4 text-left text-sm font-semibold text-neutral-700 font-sans">Worker</th>
              <th className="px-5 py-4 text-left text-sm font-semibold text-neutral-700 font-sans">Description</th>
              <th className="px-5 py-4 text-left text-sm font-semibold text-neutral-700 font-sans">Created</th>
              <th className="px-5 py-4 text-left text-sm font-semibold text-neutral-700 font-sans">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {data.items.map((entry) => (
              <tr key={entry.id} className="group hover:bg-neutral-50/50 transition-colors">
                <td className="px-5 py-4">
                  <div className="font-medium text-neutral-900 font-sans">
                    {formatDate(entry.workDate)}
                  </div>
                  <div className="text-xs text-neutral-500 mt-1">
                    {format(new Date(entry.workDate), 'EEEE', { locale: ru })}
                  </div>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center space-x-3">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800 border border-primary-200">
                      {entry.workType.name}
                    </span>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <div className="font-semibold text-primary-700 font-sans">
                    <div className="flex">
                      <span className="text-lg">
                        {(() => {
                          const volume = entry.volume;
                          
                          // Number formatting
                          if (typeof volume === 'number') {
                            return volume.toLocaleString('ru-RU', {
                              minimumFractionDigits: 0,
                              maximumFractionDigits: 2
                            });
                          }
                          return volume;
                        })()}
                      </span>
                      <span className="text-xs text-neutral-600 mt-2 ml-1" style={{ fontFamily: 'Arial, sans-serif' }}>
                        {(() => {
                          const unit = entry.unit;
                          // Unit conversion
                          if (unit === 'м³' || unit === 'm³') return 'm³';
                          if (unit === 'м²' || unit === 'm²') return 'm²';
                          if (unit === 'м' || unit === 'm') return 'm';
                          if (unit === 'кг' || unit === 'kg') return 'kg';
                          if (unit === 'т' || unit === 't') return 't';
                          if (unit === 'шт' || unit === 'pcs') return 'pcs';
                          return unit || '';
                        })()}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <div className="font-medium text-neutral-900 font-sans">
                    {entry.workerName}
                  </div>
                </td>
                <td className="px-5 py-4">
                  <div className="text-sm text-neutral-600 max-w-xs truncate font-sans">
                    {entry.description || (
                      <span className="text-neutral-400 italic">No description</span>
                    )}
                  </div>
                </td>
                <td className="px-5 py-4">
                  <div className="text-xs text-neutral-500 font-sans">
                    {formatDateTime(entry.createdAt)}
                  </div>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center space-x-2">
                    <div className="relative group/button">
                      <button
                        onClick={() => onEdit(entry.id)}
                        className="w-10 h-10 flex items-center justify-center bg-white/90 border border-neutral-200 rounded-lg cursor-pointer text-neutral-600 hover:bg-primary-50 hover:border-primary-300 hover:text-primary-700 transition-all duration-200"
                        title="Edit"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-black/80 text-white text-xs rounded opacity-0 group-hover/button:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
                        Edit
                      </div>
                    </div>
                    <div className="relative group/button">
                      <button
                        onClick={() => onDelete(entry.id)}
                        className="w-10 h-10 flex items-center justify-center bg-red-50/90 border border-red-200 rounded-lg cursor-pointer text-red-600 hover:bg-red-100 hover:border-red-300 hover:text-red-700 transition-all duration-200"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-black/80 text-white text-xs rounded opacity-0 group-hover/button:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
                        Delete
                      </div>
                    </div>
                    <div className="relative group/button">
                      <button
                        className="w-10 h-10 flex items-center justify-center bg-white/90 border border-neutral-200 rounded-lg cursor-pointer text-neutral-500 hover:bg-neutral-100 hover:border-neutral-300 hover:text-neutral-700 transition-all duration-200"
                        title="More"
                      >
                        <MoreVertical className="h-4 w-4" />
                      </button>
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-black/80 text-white text-xs rounded opacity-0 group-hover/button:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
                        More
                      </div>
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Pagination */}
      {data.totalPages > 1 && (
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 px-4 py-5 bg-white/50 backdrop-blur-sm rounded-2xl">
          <div className="text-sm text-neutral-600 font-sans">
            Showing <span className="font-semibold text-neutral-900">{(currentPage - 1) * data.limit + 1}</span> to{' '}
            <span className="font-semibold text-neutral-900">
              {Math.min(currentPage * data.limit, data.total)}
            </span>{' '}
            of <span className="font-semibold text-neutral-900">{data.total}</span> entries
          </div>
          
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </Button>
            
            <div className="flex items-center space-x-2">
              {Array.from({ length: Math.min(5, data.totalPages) }, (_, i) => {
                let pageNum: number;
                if (data.totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= data.totalPages - 2) {
                  pageNum = data.totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                
                return (
                  <Button
                    key={pageNum}
                    variant={currentPage === pageNum ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => onPageChange(pageNum)}
                    className={currentPage === pageNum ? 'shadow-elegant' : ''}
                  >
                    {pageNum}
                  </Button>
                );
              })}
              
              {data.totalPages > 5 && currentPage < data.totalPages - 2 && (
                <>
                  <span className="px-2 text-neutral-400">...</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onPageChange(data.totalPages)}
                  >
                    {data.totalPages}
                  </Button>
                </>
              )}
            </div>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === data.totalPages}
            >
              Next
            </Button>
          </div>
        </div>
      )}
      
      {/* Summary */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-sm text-neutral-600">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <CheckCircle className="h-4 w-4 text-success-500" />
            <span className="font-sans">Data loaded successfully</span>
          </div>
          <div className="hidden lg:flex items-center space-x-2">
            <div className="h-2 w-2 rounded-full bg-primary-400"></div>
            <span className="font-sans">
              Total volume: {data.items.reduce((sum, entry) => sum + entry.volume, 0).toFixed(2)}
            </span>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <span className="font-sans">Page {currentPage} of {data.totalPages}</span>
          <div className="h-1 w-1 rounded-full bg-neutral-300"></div>
          <span className="text-neutral-500 font-sans">
            {data.items.length} entries on this page
          </span>
        </div>
      </div>
    </div>
  );
};

export default WorkEntryTable;